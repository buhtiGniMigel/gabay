// GABAY AI layer: features #1 (case evidence summary) and #2 (support recommendations) in one call.
//
//   new x_2252533_gabay.GabayAI().run('case_summary', caseSysId)                 // respects the rate budget
//   new x_2252533_gabay.GabayAI().run('case_summary', caseSysId, { force: true }) // regenerate even if done
//   new x_2252533_gabay.GabayAI().processQueue()                                 // worker: drain pending cases
//
// Guardrails (docs/plan.md): pseudonymized payload (case token + indicators + last 4 snapshots, no names,
// IDs or notes), services grounded in the active Support Service list, rule-based fallback on error,
// ai_consent = false, or after 3 busy/timed-out attempts in a row, and an AI Log row for every attempt.
// Phase 8: a per-case lock (ai_status = processing) so two processes never summarize the same case at once.
// The API key is read from an encrypted system property and is never logged or returned.
var GabayAI = Class.create();

GabayAI.prototype = {
    P: 'x_2252533_gabay_',
    PROP: 'x_2252533_gabay.gemini.',

    MAX_CALLS_PER_MINUTE: 8, // application ceiling, independent of the provider quota
    MAX_ATTEMPTS: 3, // busy (429/503) or timed-out attempts before falling back
    TIMEOUT_MS_DEFAULT: 60000, // free-tier calls measured at ~27 s; override with the gemini.timeout_ms property
    WORKER_TIME_BUDGET_MS: 45000, // stop starting new calls after 45 s so runs don't pile up
    WORKER_MIN_AGE_SECONDS: 120, // the worker leaves brand-new cases to the async rule
    LOCK_STALE_SECONDS: 300, // a 'processing' lock older than 5 minutes counts as abandoned
    SIM_MAX_DELAY_MS: 30000,

    initialize: function () {
        this._sim = null; // test switch, see _simulation(); always off unless a script passes options.simulate
    },

    // ------------------------------------------------------------------ public

    run: function (featureKey, caseId, options) {
        if (featureKey === 'referral_note') return this.generateReferralNote(caseId, options || {});
        if (featureKey !== 'case_summary') return { status: 'unsupported', message: 'Unknown feature ' + featureKey };
        return this.generateCaseSummary(caseId, options || {});
    },

    // Returns { status: generated | fallback | queued | retry | skipped | missing, message }
    //
    // Lock: before anything else the case is claimed (ai_status = processing, a random token and a timestamp)
    // with one conditional database update. Every caller (queue worker, case-create rule, Generate button,
    // ai-batch.mjs) goes through here, so a second copy sees 'processing' and skips the case. The lock is
    // released in a finally block; a lock older than LOCK_STALE_SECONDS is treated as abandoned.
    generateCaseSummary: function (caseId, options) {
        var c = new GlideRecord(this.P + 'at_risk_case');
        if (!c.get(caseId)) return { status: 'missing', message: 'Case not found' };
        var locked = c.getValue('ai_status') === 'processing' && !this._lockIsStale(c);
        if (locked) return { status: 'skipped', message: 'Another GABAY process is generating this case (locked since ' + c.getValue('ai_locked_on') + ' UTC).' };
        if (!options.force && c.getValue('ai_status') !== 'pending' && c.getValue('ai_status') !== 'processing') {
            return { status: 'skipped', message: 'ai_status is ' + c.getValue('ai_status') };
        }
        var token = this._claim(caseId, !!options.force);
        if (!token) return { status: 'skipped', message: 'Another GABAY process claimed this case first.' };
        this._sim = this._simulation(options);
        this._token = token;
        try {
            return this._caseSummaryLocked(caseId, options);
        } finally {
            this._token = null;
            this._release(caseId, token);
            this._sim = null;
        }
    },

    // Runs while this process holds the lock (this._token). Every case write goes through _saveCase(c).
    _caseSummaryLocked: function (caseId, options) {
        var c = new GlideRecord(this.P + 'at_risk_case');
        if (!c.get(caseId)) return { status: 'missing', message: 'Case not found' };

        var ctx = this._buildContext(c);
        var prompt = this._activePrompt('case_summary');
        var promptVersion = prompt ? prompt.version : null;

        // No AI call at all: consent off, no prompt, or no key. Template only.
        if (!ctx.consent) return this._fallback(c, ctx, promptVersion, 'Student has not given AI consent.');
        if (ctx.payload.current && ['insufficient', 'stale'].indexOf(ctx.payload.current.risk_level) >= 0) {
            return this._fallback(c, ctx, promptVersion, 'There is not enough academic evidence to score this student.');
        }
        if (!prompt) return this._fallback(c, ctx, null, 'No active AI Prompt for case_summary.');
        var key = gs.getProperty(this.PROP + 'api_key', '');
        if (!key) return this._fallback(c, ctx, promptVersion, 'Gemini API key property is empty.');

        var call = this._sim ? this._simulatedCall(ctx) : this._callGemini(key, prompt, ctx);
        key = null;
        if (call.deferred) return { status: 'queued', message: 'Gemini capacity is reserved or cooling down. The case stays queued.' };

        // Busy (429 rate limited / 503 overloaded) or timed out: transient. The case stays pending and only
        // falls back to the template after MAX_ATTEMPTS such attempts in a row.
        if (call.httpStatus === 429 || call.httpStatus === 503 || call.timedOut) {
            var what = call.timedOut ? 'Gemini timed out (' + call.model + ' after ' + call.latency + ' ms)' : 'Gemini busy (HTTP ' + call.httpStatus + ')';
            this._log(c, promptVersion, ctx, (call.timedOut ? 'Timed out: ' : 'All models busy: ') + call.route.join(', ') + '\n' + (call.raw || call.error), call.latency, 'error', call.route.join(' | '));
            var attempts = (parseInt(c.getValue('ai_busy_attempts'), 10) || 0) + 1;
            c.setValue('ai_busy_attempts', attempts);
            if (attempts >= this.MAX_ATTEMPTS) {
                return this._fallback(c, ctx, promptVersion, 'Gemini busy or timed out ' + attempts + ' times in a row (last: ' + what + ').');
            }
            c.setValue('ai_status', 'pending');
            var saved = this._saveCase(c);
            if (saved === 'lost') return this._lostResult();
            return { status: 'retry', message: what + '; attempt ' + attempts + ' of ' + this.MAX_ATTEMPTS + ', will retry.' };
        }
        if (call.error) {
            this._log(c, promptVersion, ctx, call.error + (call.raw ? '\n' + call.raw : ''), call.latency, 'error', call.model);
            return this._fallback(c, ctx, promptVersion, call.error);
        }

        var parsed = this._validate(call.text, ctx);
        if (parsed.error) {
            this._log(c, promptVersion, ctx, parsed.error + '\n' + call.text, call.latency, 'error', call.model);
            return this._fallback(c, ctx, promptVersion, parsed.error);
        }

        var logId = this._log(c, promptVersion, ctx, call.text, call.latency, 'success', call.model);
        this._markSummaryBasis(c, ctx, logId);
        c.setValue('ai_summary', this._evidenceSummary(ctx, parsed.summary));
        c.setValue('ai_recommendations', this._formatRecs(parsed.recommendations) +
            (parsed.dropped.length ? '\n\n(Removed, not an active service: ' + parsed.dropped.join(', ') + ')' : ''));
        c.setValue('ai_status', 'generated');
        c.work_notes = 'AI summary generated (' + call.model + (call.route.length > 1 ? ' after ' + call.route.slice(0, -1).join(', ') : '') + ', prompt v' + promptVersion +
            '). AI-generated: review before use.';
        var ok = this._saveCase(c);
        if (ok === 'lost') return this._lostResult();
        if (!ok) return { status: 'error', message: 'AI output received but the case update failed.' };
        return { status: 'generated', message: 'OK in ' + call.latency + ' ms' };
    },

    // Alternate the first queue each minute and give each queue a turn while there is time.
    processQueue: function () {
        var started = new Date();
        var caseIds = this._queuedIds('at_risk_case');
        var referralIds = this._queuedIds('referral');
        var queues = [caseIds, referralIds], offsets = [0, 0], paused = [false, false];
        var side = started.getUTCMinutes() % 2;
        var done = [];
        while (new Date().getTime() - started.getTime() <= this.WORKER_TIME_BUDGET_MS) {
            if (paused[side] || offsets[side] >= queues[side].length) {
                if (paused[1 - side] || offsets[1 - side] >= queues[1 - side].length) break;
                side = 1 - side;
            }
            var id = queues[side][offsets[side]++];
            var result = side === 0 ? this.generateCaseSummary(id, {}) : this.generateReferralNote(id, {});
            done.push((side === 0 ? 'case:' : 'referral:') + result.status);
            if (result.status === 'queued' || result.status === 'retry') paused[side] = true;
            side = 1 - side;
        }
        if (done.length) gs.info('GABAY AI worker: ' + done.join(', '));
        return { processed: done.length, results: done };
    },

    _queuedIds: function (table) {
        var q = new GlideRecord(this.P + table);
        q.addQuery('active', true);
        var cutoff = new GlideDateTime();
        cutoff.addSeconds(-this.WORKER_MIN_AGE_SECONDS);
        q.addQuery('sys_created_on', '<=', cutoff.getValue());
        var cases = table === 'at_risk_case';
        if (cases) q.addQuery('ai_status', 'IN', 'pending,processing');
        else {
            q.addQuery('ai_status', 'pending');
            q.addNullQuery('sent_on');
        }
        q.orderBy('ai_queued_on');
        q.orderBy('sys_created_on');
        q.setLimit(100);
        q.query();
        var all = [], urgent = [];
        while (q.next()) {
            if (cases && q.getValue('ai_status') === 'processing' && !this._lockIsStale(q)) continue;
            (cases && q.getValue('risk_level') === 'high' ? urgent : all).push(q.getUniqueValue());
        }
        return urgent.concat(all);
    },

    // ------------------------------------------------------------------ feature #3: referral note

    // Drafts the adviser-to-counselor handoff note into ai_draft_note, and pre-fills final_note
    // when the adviser has not written one yet. Returns the same statuses as generateCaseSummary.
    generateReferralNote: function (refId, options) {
        var r = new GlideRecord(this.P + 'referral');
        if (!r.get(refId)) return { status: 'missing', message: 'Referral not found' };
        if (r.getValue('sent_on')) return { status: 'skipped', message: 'Referral was already sent.' };
        if (!options.force && r.getValue('ai_status') !== 'pending') {
            return { status: 'skipped', message: 'ai_status is ' + r.getValue('ai_status') };
        }
        var c = r.at_risk_case.getRefRecord();
        if (!c.isValidRecord()) return { status: 'missing', message: 'Referral has no case' };

        var caseCtx = this._buildContext(c);
        var svc = r.service.getRefRecord();
        var service = svc.isValidRecord() ? { name: svc.getValue('name'), description: svc.getValue('description') || '',
            eligibility: svc.getValue('eligibility') || '' } : { name: '', description: '', eligibility: '' };
        var ctx = {
            feature: 'referral_note', caseId: c.getUniqueValue(), referralId: refId, consent: caseCtx.consent, models: caseCtx.models,
            services: [], rules: caseCtx.rules,
            payload: {
                referral_token: 'R-' + new GlideDigest().getSHA256Hex(r.getUniqueValue()).substring(0, 8).toLowerCase(),
                service: service,
                as_of: caseCtx.payload.as_of,
                current: caseCtx.payload.current,
            },
        };
        var prompt = this._activePrompt('referral_note');
        var pv = prompt ? prompt.version : null;

        if (!ctx.consent) return this._fallbackNote(r, ctx, pv, 'Student has not given AI consent.');
        if (!prompt) return this._fallbackNote(r, ctx, null, 'No active AI Prompt for referral_note.');
        var key = gs.getProperty(this.PROP + 'api_key', '');
        if (!key) return this._fallbackNote(r, ctx, pv, 'Gemini API key property is empty.');
        var call = this._callGemini(key, prompt, ctx);
        key = null;
        if (call.deferred) return { status: 'queued', message: 'Gemini capacity is reserved or cooling down. The referral stays queued.' };
        if (call.httpStatus === 429 || call.httpStatus === 503 || call.timedOut) { // busy or timed out: transient
            this._log(r, pv, ctx, 'All models busy: ' + call.route.join(', ') + '\n' + (call.raw || call.error), call.latency, 'error', call.route.join(' | '));
            if (this._referralErrorCount(refId) >= this.MAX_ATTEMPTS) {
                return this._fallbackNote(r, ctx, pv, 'Gemini busy or timed out ' + this.MAX_ATTEMPTS + ' times.');
            }
            return { status: 'retry', message: 'Gemini busy (HTTP ' + call.httpStatus + '); will retry.' };
        }
        if (call.error) {
            this._log(r, pv, ctx, call.error + (call.raw ? '\n' + call.raw : ''), call.latency, 'error', call.model);
            return this._fallbackNote(r, ctx, pv, call.error);
        }
        var note = null;
        try { note = JSON.parse(call.text).note; } catch (e) { note = null; }
        if (typeof note !== 'string' || note.length > 3600 || note.replace(/\s/g, '').length < 40 || !this._groundedNumbers(note, ctx.payload)) {
            this._log(r, pv, ctx, 'Model output has no usable note grounded in the supplied figures.\n' + call.text, call.latency, 'error', call.model);
            return this._fallbackNote(r, ctx, pv, 'The AI draft could not be validated against the referral evidence.');
        }
        var logId = this._log(r, pv, ctx, call.text, call.latency, 'success', call.model);
        return this._saveNote(r, note.trim(), 'generated', logId, 'AI referral note drafted (' + call.model + ', prompt v' + pv +
            '). AI-generated: review and edit the final note before sending.');
    },

    onReferralCreated: function (refId) {
        var since = new GlideDateTime();
        since.addSeconds(-this.WORKER_MIN_AGE_SECONDS);
        var ga = new GlideAggregate(this.P + 'referral');
        ga.addQuery('ai_status', 'pending');
        ga.addQuery('sys_created_on', '>=', since.getValue());
        ga.addAggregate('COUNT');
        ga.query();
        var recent = ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
        if (recent > 1) return { status: 'queued', message: recent + ' new pending referrals; left to the worker.' };
        return this.generateReferralNote(refId, {});
    },

    _fallbackNote: function (r, ctx, pv, reason) {
        var p = ctx.payload, cur = p.current;
        var note = 'Good day. I am referring a student to ' + (p.service.name || 'your service') + '.' +
            (cur && ['insufficient', 'stale'].indexOf(cur.risk_level) < 0 ? ' As of the latest risk scan, attendance is ' + this._pct(cur.attendance_rate_pct) + ', the average score is ' +
                this._pct(cur.avg_score_pct) + ', with ' + cur.missed_submissions + ' missed submission(s) and a ' + cur.trend + ' trend.' : '') +
            ' Could you please schedule an initial session and update this referral with the outcome? Thank you.';
        var logId = this._log(r, pv, ctx, 'Fallback: ' + reason + '\n\n' + note, 0, 'fallback');
        return this._saveNote(r, note, 'fallback', logId, 'Template referral note used (no AI): ' + reason);
    },

    _saveNote: function (r, note, status, logId, workNote) {
        var update = new GlideRecord(this.P + 'referral');
        update.addQuery('sys_id', r.getUniqueValue());
        update.addNullQuery('sent_on');
        update.addQuery('ai_status', r.getValue('ai_status'));
        if (r.getValue('ai_draft_log')) update.addQuery('ai_draft_log', r.getValue('ai_draft_log'));
        else update.addNullQuery('ai_draft_log');
        update.setValue('ai_draft_note', note);
        update.setValue('ai_draft_log', logId || '');
        update.setValue('ai_status', status);
        update.setValue('ai_queued_on', '');
        update.updateMultiple();
        var fill = new GlideRecord(this.P + 'referral');
        fill.addQuery('sys_id', r.getUniqueValue());
        fill.addQuery('ai_draft_log', logId || '');
        fill.addNullQuery('sent_on');
        fill.addNullQuery('final_note');
        fill.setValue('final_note', this._sign(note, r));
        fill.updateMultiple();
        if (!r.get(r.getUniqueValue()) || r.getValue('sent_on')) return { status: 'skipped', message: 'Referral is already sent or no longer available.' };
        if (r.getValue('ai_status') !== status) return { status: 'error', message: 'Note built but the referral update failed.' };
        return { status: status, message: workNote };
    },

    // Phase 7d: the referral note signed with the real adviser name, added locally. Drops a sign-off the
    // model may have written ("Sincerely,", "[Adviser name]") so the note is not signed twice.
    _sign: function (note, r) {
        var lines = String(note || '').split('\n');
        var closing = /^(sincerely|regards|best regards|kind regards|warm regards|warmly|respectfully|yours truly|best)\s*,?$/i;
        var placeholder = /\[[^\]]*\]/;
        while (lines.length) {
            var last = lines[lines.length - 1].trim();
            if (!last || closing.test(last) || (placeholder.test(last) && last.length < 60)) lines.pop();
            else break;
        }
        var body = lines.join('\n');
        var adviser = r.at_risk_case.assigned_to.getRefRecord();
        if (!adviser.isValidRecord() || !adviser.getValue('name')) return body;
        return body + '\n\n' + adviser.getValue('name') + '\n' + (adviser.getValue('title') || 'Academic adviser');
    },

    // Async business rule entry point: only handles a lone new case. Bulk creation (the nightly scan)
    // is left to the throttled worker so parallel async jobs can't burst past the rate limit.
    onCaseCreated: function (caseId) {
        var since = new GlideDateTime();
        since.addSeconds(-this.WORKER_MIN_AGE_SECONDS);
        var ga = new GlideAggregate(this.P + 'at_risk_case');
        ga.addQuery('ai_status', 'pending');
        ga.addQuery('sys_created_on', '>=', since.getValue());
        ga.addAggregate('COUNT');
        ga.query();
        var recent = ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
        if (recent > 1) return { status: 'queued', message: recent + ' new pending cases; left to the worker.' };
        return this.generateCaseSummary(caseId, {});
    },

    // Comma-separated x_2252533_gabay.gemini.model, tried in order.
    modelList: function () {
        var raw = gs.getProperty(this.PROP + 'model', 'gemini-3.6-flash').split(',');
        var out = [];
        for (var i = 0; i < raw.length; i++) { var m = raw[i].trim(); if (m && out.indexOf(m) < 0) out.push(m); }
        return out.length ? out : ['gemini-3.6-flash'];
    },

    callsInLastMinute: function () {
        var since = new GlideDateTime();
        since.addSeconds(-60);
        var ga = new GlideAggregate(this.P + 'ai_request');
        ga.addQuery('sys_created_on', '>=', since.getValue());
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    },

    _reserveRequest: function (model) {
        var now = new GlideDateTime();
        var limit = parseInt(gs.getProperty(this.PROP + 'rpm.' + model, String(this.MAX_CALLS_PER_MINUTE)), 10);
        if (!(limit > 0)) return '';
        limit = Math.min(limit, this.MAX_CALLS_PER_MINUTE);
        var seconds = limit === 1 ? 120 : Math.ceil(60 / (limit - 1));
        var slot = String(Math.floor(new Date().getTime() / (seconds * 1000)));
        var existing = new GlideRecord(this.P + 'ai_request');
        existing.addQuery('model', model);
        existing.addQuery('slot', slot).addOrCondition('pause_until', '>', now.getValue());
        existing.setLimit(1);
        existing.query();
        if (existing.hasNext()) return '';
        var reservation = new GlideRecord(this.P + 'ai_request');
        reservation.initialize();
        reservation.setValue('model', model);
        reservation.setValue('slot', slot);
        return reservation.insert() || ''; // unique model/slot index serializes concurrent workers
    },

    _pauseModel: function (reservationId, seconds) {
        var r = new GlideRecord(this.P + 'ai_request');
        if (!r.get(reservationId)) return;
        var until = new GlideDateTime();
        until.addSeconds(seconds);
        r.setValue('pause_until', until.getValue());
        r.update();
    },

    // ------------------------------------------------------------------ payload

    _buildContext: function (c) {
        var student = c.student.getRefRecord();
        var engine = new RiskScoringEngine();
        var snap = c.latest_snapshot.getRefRecord();

        var history = [];
        var h = new GlideRecord(this.P + 'risk_snapshot');
        h.addQuery('student', c.getValue('student'));
        h.addQuery('term', snap.isValidRecord() ? snap.getValue('term') : engine.term);
        h.orderByDesc('computed_on');
        h.setLimit(4);
        h.query();
        while (h.next()) {
            history.unshift({
                week_ending: engine.localDay(h.getValue('computed_on')),
                attendance_rate_pct: this._num(h.getValue('attendance_rate')),
                avg_score_pct: this._num(h.getValue('avg_score_pct')),
                missed_submissions: this._num(h.getValue('missed_submissions')),
                trend: h.getValue('trend'),
                risk_score: this._num(h.getValue('risk_score')),
            });
        }

        var rules = [];
        var text = snap.isValidRecord() ? (snap.getValue('triggered_rules') || '') : '';
        var lines = text.split('\n');
        for (var i = 0; i < lines.length; i++) {
            var m = /^\+\d+\s+(.*)$/.exec(lines[i]);
            if (m) rules.push(m[1]);
        }

        var services = [];
        var s = new GlideRecord(this.P + 'support_svc');
        s.addQuery('active', true);
        s.orderBy('name');
        s.query();
        while (s.next()) {
            services.push({ name: s.getValue('name'), description: s.getValue('description') || '',
                eligibility: s.getValue('eligibility') || '' });
        }

        var payload = {
            case_token: 'C-' + new GlideDigest().getSHA256Hex(c.getUniqueValue()).substring(0, 8).toLowerCase(),
            term: snap.isValidRecord() ? snap.getValue('term') : engine.term,
            as_of: snap.isValidRecord() ? engine.localDay(snap.getValue('computed_on')) : engine.today(),
            current: snap.isValidRecord() ? {
                attendance_rate_pct: this._num(snap.getValue('attendance_rate')),
                avg_score_pct: this._num(snap.getValue('avg_score_pct')),
                missed_submissions: this._num(snap.getValue('missed_submissions')),
                trend: snap.getValue('trend'),
                risk_score: this._num(snap.getValue('risk_score')),
                risk_level: snap.getValue('risk_level'),
                triggered_rules: rules,
            } : null,
            history: history,
            support_services: services,
        };
        var consent = student.isValidRecord() && (student.getValue('ai_consent') === '1' || student.getValue('ai_consent') === 'true');
        return {
            payload: payload, services: services, rules: rules, consent: consent,
            evidenceOn: snap.isValidRecord() ? snap.getValue('computed_on') : '',
            models: this.modelList(),
        };
    },

    _activePrompt: function (feature) {
        var p = new GlideRecord(this.P + 'ai_prompt');
        p.addQuery('feature', feature);
        p.addQuery('active', true);
        p.orderByDesc('version');
        p.setLimit(1);
        p.query();
        if (!p.next()) return null;
        return { version: parseInt(p.getValue('version'), 10), system: p.getValue('system_prompt'),
            schema: p.getValue('output_schema') };
    },

    // ------------------------------------------------------------------ Gemini call

    _callGemini: function (key, prompt, ctx) {
        var schema;
        try { schema = JSON.parse(prompt.schema); } catch (e) { return { error: 'Prompt output_schema is not valid JSON.' }; }
        // Ground the service names: the model may only pick from the active list.
        try {
            var names = [];
            for (var i = 0; i < ctx.services.length; i++) names.push(ctx.services[i].name);
            schema.properties.recommendations.items.properties.service['enum'] = names;
        } catch (e2) { /* schema without that path: validation still filters names */ }

        var body = {
            model: '',
            system_instruction: prompt.system,
            input: JSON.stringify(ctx.payload),
            response_format: { type: 'text', mime_type: 'application/json', schema: schema },
            generation_config: {
                thinking_level: gs.getProperty(this.PROP + 'thinking_level', 'low'),
                max_output_tokens: parseInt(gs.getProperty(this.PROP + 'max_output_tokens', '2048'), 10),
            },
            store: false,
        };

        // Model fallback list: on 429 (rate limited) or 503 (overloaded) try the next model before
        // counting the attempt as failed. Each model has its own free-tier quota.
        var route = [], totalLatency = 0, last = null;
        for (var m = 0; m < ctx.models.length; m++) {
            body.model = ctx.models[m];
            var reservation = this._reserveRequest(body.model);
            if (!reservation) continue;
            last = this._callOnce(key, body);
            totalLatency += last.latency || 0;
            route.push(ctx.models[m] + ' -> ' + (last.httpStatus || (last.timedOut ? 'timeout' : last.error ? 'error' : '?')));
            last.model = ctx.models[m];
            if (last.httpStatus === 429 || last.httpStatus === 503) this._pauseModel(reservation, last.retryAfter || 60);
            if (last.httpStatus !== 429 && last.httpStatus !== 503) break;
        }
        if (!last) return { deferred: true };
        last.route = route;
        last.latency = totalLatency;
        return last;
    },

    // One HTTP call to one model.
    _callOnce: function (key, body) {
        var started = new Date().getTime();
        try {
            var rm = new sn_ws.RESTMessageV2();
            rm.setEndpoint(gs.getProperty(this.PROP + 'endpoint',
                'https://generativelanguage.googleapis.com/v1beta/interactions'));
            rm.setHttpMethod('post');
            rm.setRequestHeader('Content-Type', 'application/json');
            rm.setRequestHeader('x-goog-api-key', key);
            var rev = gs.getProperty(this.PROP + 'api_revision', '');
            if (rev) rm.setRequestHeader('Api-Revision', rev);
            rm.setHttpTimeout(parseInt(gs.getProperty(this.PROP + 'timeout_ms', String(this.TIMEOUT_MS_DEFAULT)), 10));
            rm.setRequestBody(JSON.stringify(body));
            var resp = rm.execute();
            var latency = new Date().getTime() - started;
            var code = resp.getStatusCode();
            var raw = resp.getBody() || '';
            if (resp.haveError() && !code) {
                var msg = String(resp.getErrorMessage() || '');
                // e.g. "Socket timeout": counted as busy (retry later), not as a hard error.
                return { error: 'HTTP error: ' + msg, latency: latency, timedOut: /time(d)?\s*-?out/i.test(msg) };
            }
            if (code === 429 || code === 503) {
                var retryAfter = parseInt(resp.getHeader('Retry-After'), 10);
                return { httpStatus: code, retryAfter: Math.max(60, retryAfter || 0), latency: latency, error: 'HTTP ' + code };
            }
            if (code < 200 || code >= 300) {
                return { httpStatus: code, error: 'HTTP ' + code, raw: this._clip(raw, 2000), latency: latency };
            }
            var obj = JSON.parse(raw);
            if (obj.status && obj.status !== 'completed') {
                return { httpStatus: code, error: 'Interaction status ' + obj.status, raw: this._clip(raw, 2000), latency: latency };
            }
            var text = this._extractText(obj);
            if (!text) return { httpStatus: code, error: 'No text in response', raw: this._clip(raw, 2000), latency: latency };
            return { httpStatus: code, text: text, latency: latency };
        } catch (ex) {
            return { error: 'Call failed: ' + ex, latency: new Date().getTime() - started, timedOut: /time(d)?\s*-?out/i.test(String(ex)) };
        }
    },
    // Interactions API: steps[type=model_output].content[type=text].text
    // (also accepts the older generateContent shape, in case the endpoint property is switched)
    _extractText: function (obj) {
        var out = '';
        var steps = obj.steps || obj.outputs || [];
        for (var i = 0; i < steps.length; i++) {
            var st = steps[i];
            if (st.type && st.type !== 'model_output' && st.type !== 'text') continue;
            if (typeof st.text === 'string') out += st.text;
            var content = st.content || [];
            for (var j = 0; j < content.length; j++) if (content[j].type === 'text' && content[j].text) out += content[j].text;
        }
        if (!out && obj.candidates && obj.candidates[0] && obj.candidates[0].content) {
            var parts = obj.candidates[0].content.parts || [];
            for (var k = 0; k < parts.length; k++) if (parts[k].text) out += parts[k].text;
        }
        return out;
    },

    _validate: function (text, ctx) {
        var obj;
        try { obj = JSON.parse(text); } catch (e) { return { error: 'Model output is not valid JSON.' }; }
        if (!obj || typeof obj.summary !== 'string' || obj.summary.replace(/\s/g, '').length < 20) {
            return { error: 'Model output has no usable summary.' };
        }
        if (!this._groundedNumbers(obj.summary, ctx.payload)) return { error: 'Summary contained numbers that do not match the case evidence.' };
        var active = {};
        for (var i = 0; i < ctx.services.length; i++) active[ctx.services[i].name.toLowerCase()] = ctx.services[i].name;
        var recs = [], dropped = [], seen = {};
        var list = obj.recommendations instanceof Array ? obj.recommendations : [];
        for (var j = 0; j < list.length; j++) {
            var name = list[j] && list[j].service ? String(list[j].service).trim() : '';
            var real = active[name.toLowerCase()];
            if (!real) { if (name) dropped.push(name); continue; }
            if (seen[real]) continue;
            seen[real] = true;
            var reason = String(list[j].reason || '').trim();
            if (reason && this._groundedNumbers(reason, ctx.payload)) recs.push({ service: real, reason: reason });
            if (recs.length === 3) break;
        }
        if (!recs.length) recs = this._ruleRecs(ctx); // nothing valid left: use the rule mapping
        return { summary: obj.summary.trim(), recommendations: recs, dropped: dropped };
    },

    _groundedNumbers: function (text, payload) {
        var allowed = {}, dates = {};
        if (!payload) return false;
        var rows = [payload.current || {}].concat(payload.history || []);
        dates[payload.as_of] = true;
        for (var i = 0; i < rows.length; i++) {
            dates[rows[i].week_ending] = true;
            var fields = ['attendance_rate_pct', 'avg_score_pct', 'missed_submissions', 'risk_score'];
            for (var j = 0; j < fields.length; j++) {
                var n = rows[i][fields[j]];
                if (typeof n === 'number' && isFinite(n)) allowed[n] = true;
            }
        }
        var valid = true;
        var prose = text.replace(/\b\d{4}-\d{2}-\d{2}\b/g, function (date) {
            if (!dates[date]) valid = false;
            return '';
        });
        var numbers = prose.match(/\b\d+(?:\.\d+)?\b/g) || [];
        return valid && numbers.every(function (number) { return allowed[Number(number)] === true; });
    },

    // ------------------------------------------------------------------ fallback

    // The template has its own audit row, even when it follows a failed model call.
    _fallback: function (c, ctx, promptVersion, reason) {
        var p = ctx.payload, cur = p.current, first = p.history.length ? p.history[0] : null;
        var summary;
        if (!cur) {
            summary = 'No risk snapshot is linked to this case yet, so no indicators are available.';
        } else if (['insufficient', 'stale'].indexOf(cur.risk_level) >= 0) {
            summary = 'Academic evidence is ' + cur.risk_level + ' as of ' + p.as_of + '. Review the source records before interpreting risk.';
        } else {
            summary = 'As of ' + p.as_of + ' the student\'s attendance is ' + this._pct(cur.attendance_rate_pct) +
                (first && first.week_ending !== p.as_of ? ' (' + this._pct(first.attendance_rate_pct) + ' on ' + first.week_ending + ')' : '') +
                ', the average score is ' + this._pct(cur.avg_score_pct) +
                (first && first.week_ending !== p.as_of ? ' (was ' + this._pct(first.avg_score_pct) + ')' : '') +
                ', with ' + cur.missed_submissions + ' missed submission(s) and a ' + cur.trend + ' trend. ' +
                'Risk score ' + cur.risk_score + ' (' + cur.risk_level + ').' +
                (ctx.rules.length ? ' Rules triggered: ' + this._ruleNames(ctx.rules).join(', ') + '.' : '');
        }
        var recs = this._ruleRecs(ctx);
        var logId = this._log(c, promptVersion, ctx, 'Fallback: ' + reason + '\n\n' + summary, 0, 'fallback');
        this._markSummaryBasis(c, ctx, logId);
        c.setValue('ai_summary', summary);
        c.setValue('ai_recommendations', this._formatRecs(recs));
        c.setValue('ai_status', 'fallback');
        if (!this._sim) c.work_notes = 'Rule-based summary used (no AI): ' + reason; // test switch: no work note
        var ok = this._saveCase(c);
        if (ok === 'lost') return this._lostResult();
        if (!ok) return { status: 'error', message: 'Fallback built but the case update failed (' + reason + ').' };
        return { status: 'fallback', message: reason };
    },

    _markSummaryBasis: function (c, ctx, logId) {
        c.setValue('ai_summary_evidence_on', ctx.evidenceOn || '');
        c.setValue('ai_summary_log', logId || '');
        c.setValue('summary_feedback', '');
    },

    // Gemini can prioritize the signals it found relevant. The text is rendered from the snapshot.
    _evidenceSummary: function (ctx, modelSummary) {
        var data = ctx.payload;
        var cur = data.current;
        if (!cur) return 'No risk snapshot is linked to this case yet. Review the original intake for context.';
        var lines = [
            { key: 'attendance', sentence: 'Attendance was ' + this._pct(cur.attendance_rate_pct) + '.' },
            { key: 'score', sentence: 'The average assessment score was ' + this._pct(cur.avg_score_pct) + '.' },
            { key: 'missed', sentence: 'The student had ' + cur.missed_submissions + ' missed submission(s).' },
        ];
        var emphasis = modelSummary.toLowerCase();
        lines.forEach(function (line, position) {
            var index = emphasis.indexOf(line.key);
            line.order = index < 0 ? emphasis.length + position : index;
        });
        lines.sort(function (a, b) { return a.order - b.order; });
        return 'Evidence as of ' + data.as_of + '. ' + lines.map(function (line) { return line.sentence; }).join(' ') +
            (cur.trend && cur.trend !== 'unknown' ? ' The recorded trend was ' + cur.trend + '.' : ' There is not enough history to determine a trend.');
    },

    // Triggered rule -> service, limited to active services.
    _ruleRecs: function (ctx) {
        var MAP = [
            ['average score', 'Peer Tutoring', 'Average score is below the threshold; targeted tutoring can help recover marks.'],
            ['missed submissions', 'Study Skills Workshop', 'Several submissions were missed; time-management support can help.'],
            ['attendance rate', 'Academic Advising', 'Attendance is below the threshold; review study load and class schedule.'],
            ['trend', 'Guidance and Counseling', 'Indicators are declining; a supportive check-in can surface what changed.'],
        ];
        var active = {};
        for (var i = 0; i < ctx.services.length; i++) active[ctx.services[i].name] = true;
        var recs = [];
        for (var j = 0; j < MAP.length && recs.length < 3; j++) {
            var hit = false;
            for (var k = 0; k < ctx.rules.length; k++) if (ctx.rules[k].indexOf(': ' + MAP[j][0] + ' is') > -1) hit = true;
            if (hit && active[MAP[j][1]]) recs.push({ service: MAP[j][1], reason: MAP[j][2] });
        }
        return recs;
    },

    _ruleNames: function (rules) {
        var out = [];
        for (var i = 0; i < rules.length; i++) out.push(rules[i].split(':')[0]);
        return out;
    },

    // ------------------------------------------------------------------ log and helpers

    // model: the model that actually answered (or, when all were busy, the route that was tried).
    _log: function (c, promptVersion, ctx, output, latency, status, model) {
        if (this._sim) { // test switch on: no AI Log rows, only the system log
            gs.info('GabayAI SIMULATION (no AI Log row): case ' + c.getValue('number') + ' status ' + status + ' model ' + model);
            return;
        }
        var l = new GlideRecord(this.P + 'ai_log');
        l.initialize();
        l.setValue('at_risk_case', ctx.caseId || c.getUniqueValue());
        l.setValue('feature', ctx.feature || 'case_summary');
        if (ctx.referralId) l.setValue('referral', ctx.referralId);
        if (promptVersion) l.setValue('prompt_version', promptVersion);
        l.setValue('redacted_input', this._clip(JSON.stringify(ctx.payload), 8000));
        l.setValue('output', this._clip(String(output || ''), 8000));
        l.setValue('model', status === 'fallback' ? 'rule-based template' : this._clip(String(model || ''), 100));
        l.setValue('latency_ms', latency || 0);
        l.setValue('status', status);
        var id = l.insert();
        if (!id) gs.error('GabayAI: AI Log insert failed for case ' + c.getValue('number') + ': ' + l.getLastErrorMessage());
        return id;
    },

    // update() returns the sys_id on success and null when blocked; never report success without it.
    _save: function (c) {
        if (c.update()) return true;
        gs.error('GabayAI: update failed for case ' + c.getValue('number') + ': ' + c.getLastErrorMessage());
        return false;
    },

    // ------------------------------------------------------------------ AI lock (case summaries)

    _staleCutoff: function () {
        var t = new GlideDateTime();
        t.addSeconds(-this.LOCK_STALE_SECONDS);
        return t;
    },

    _lockIsStale: function (rec) {
        var on = rec.getValue('ai_locked_on');
        if (!on) return true;
        return new GlideDateTime(on).compareTo(this._staleCutoff()) < 0;
    },

    // One conditional UPDATE: only matches the case if it is not locked (or the lock is abandoned), so two
    // processes cannot both get it. Re-reading the token tells this process whether it won.
    // Returns the token, or null when another process holds the case.
    _claim: function (caseId, force) {
        var token = gs.generateGUID();
        var u = new GlideRecord(this.P + 'at_risk_case');
        u.addQuery('sys_id', caseId);
        u.addEncodedQuery('ai_status!=processing^ORai_locked_onISEMPTY^ORai_locked_on<' + this._staleCutoff().getValue());
        if (!force) u.addQuery('ai_status', 'IN', 'pending,processing');
        u.setValue('ai_status', 'processing');
        u.setValue('ai_lock_token', token);
        u.setValue('ai_locked_on', new GlideDateTime().getValue());
        if (force) {
            u.setValue('ai_busy_attempts', 0);
            u.setValue('ai_queued_on', new GlideDateTime().getValue());
        }
        u.setWorkflow(false); // no business rules, notifications or audit for the lock itself
        u.updateMultiple();
        var v = new GlideRecord(this.P + 'at_risk_case');
        return v.get(caseId) && v.getValue('ai_lock_token') === token ? token : null;
    },

    // Always runs (finally). If this process still holds the lock and wrote no result, the case goes back
    // to pending; otherwise (result already saved, or the lock was taken over) nothing is touched.
    _release: function (caseId, token) {
        var r = new GlideRecord(this.P + 'at_risk_case');
        if (!r.get(caseId) || r.getValue('ai_lock_token') !== token) return;
        if (r.getValue('ai_status') === 'processing') r.setValue('ai_status', 'pending');
        r.setValue('ai_lock_token', '');
        r.setValue('ai_locked_on', '');
        r.setWorkflow(false);
        r.update();
    },

    // Saves the case result and clears the lock in the same update, but only if this process still holds
    // the lock. Returns true, false (update failed) or 'lost' (another process took over; result discarded).
    _saveCase: function (c) {
        if (this._token) {
            var chk = new GlideRecord(this.P + 'at_risk_case');
            if (!chk.get(c.getUniqueValue()) || chk.getValue('ai_lock_token') !== this._token ||
                chk.getValue('risk_evidence') !== c.getValue('risk_evidence')) {
                gs.warn('GabayAI: lock or evidence on case ' + c.getValue('number') + ' changed; result discarded.');
                return 'lost';
            }
        }
        c.setValue('ai_lock_token', '');
        c.setValue('ai_locked_on', '');
        var st = c.getValue('ai_status');
        if (st === 'generated' || st === 'fallback') {
            c.setValue('ai_busy_attempts', 0);
            c.setValue('ai_queued_on', '');
        }
        if (this._sim) c.setWorkflow(false); // test switch on: no business rules or notifications
        return this._save(c);
    },

    _lostResult: function () {
        return { status: 'skipped', message: 'The scan evidence or processing lock changed. The outdated result was discarded.' };
    },

    // ------------------------------------------------------------------ test switch (simulated Gemini answers)
    //
    // OFF unless a server script passes options.simulate = { result: 'busy' | 'timeout', delayMs: n } to
    // run('case_summary', ...). There is no property, field or UI control for it: the Generate button, the
    // queue worker and the case-create rule never pass it. It only works for a user with the admin role.
    // While on: Gemini is never called, no AI Log rows or work notes are written, and case updates skip
    // business rules and notifications.
    _simulation: function (options) {
        var s = options && options.simulate;
        if (!s) return null;
        if (!gs.hasRole('admin')) { gs.warn('GabayAI: simulate option ignored (admin role required).'); return null; }
        if (s.result !== 'busy' && s.result !== 'timeout') return null;
        var d = Math.min(Math.max(parseInt(s.delayMs, 10) || 0, 0), this.SIM_MAX_DELAY_MS);
        return { result: s.result, delayMs: d };
    },

    _simulatedCall: function () {
        var started = new Date().getTime();
        while (new Date().getTime() - started < this._sim.delayMs) { /* hold the lock, like a slow call */ }
        var latency = new Date().getTime() - started;
        if (this._sim.result === 'timeout') {
            return { error: 'HTTP error: Socket timeout (SIMULATED)', timedOut: true, latency: latency,
                model: 'SIMULATED', route: ['SIMULATED -> timeout'] };
        }
        return { httpStatus: 503, error: 'HTTP 503', raw: 'SIMULATED 503 (test switch)', latency: latency,
            model: 'SIMULATED', route: ['SIMULATED -> 503'] };
    },

    _referralErrorCount: function (referralId) {
        var ga = new GlideAggregate(this.P + 'ai_log');
        ga.addQuery('referral', referralId);
        ga.addQuery('status', 'error');
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    },

    _formatRecs: function (recs) {
        var out = [];
        for (var i = 0; i < recs.length; i++) out.push((i + 1) + '. ' + recs[i].service + ': ' + recs[i].reason);
        return out.length ? out.join('\n') : 'No matching active support service.';
    },
    _num: function (v) { return v === null || v === '' ? null : parseFloat(v); },
    _pct: function (v) { return v === null || v === undefined ? 'n/a' : v + '%'; },
    _clip: function (s, n) { return s.length > n ? s.substring(0, n - 3) + '...' : s; },

    type: 'GabayAI',
};
