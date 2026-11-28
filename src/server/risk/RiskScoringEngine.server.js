// GABAY risk scoring engine.
// Computes four indicators per active student for one term, scores them against the active
// Config: Risk Rules, saves one Risk Snapshot per student per day, and opens or updates
// At-Risk Cases for medium/high students.
//
//   new x_2252533_gabay.RiskScoringEngine().runScan({ createCases: true })  // nightly job / UI action
//   new x_2252533_gabay.RiskScoringEngine().runScan({ dryRun: true })       // compute only, writes nothing
//   new x_2252533_gabay.RiskScoringEngine().backfill(7)                     // weekly snapshots, no cases
//
// "Today" and snapshot dates are Asia/Manila calendar days (UTC+8, no daylight saving).
// computed_on is stored in UTC like every date-time, so a Manila day D covers
// UTC (D-1) 16:00:00 to D 15:59:59. class_date and due_date are plain dates and compare directly.
var RiskScoringEngine = Class.create();

RiskScoringEngine.DEFAULT_TERM = '1st Sem AY 2026-2027';

RiskScoringEngine.prototype = {
    P: 'x_2252533_gabay_',

    // Risk levels: low < 30, medium 30-59, high 60+
    MEDIUM_AT: 30,
    HIGH_AT: 60,

    // Trend = the last 14 days compared with everything earlier in the term.
    TREND_WINDOW_DAYS: 14,
    DECLINE_ATTENDANCE_PTS: -15, // attendance rate dropped by 15 points or more
    DECLINE_SCORE_PTS: -10, // average score dropped by 10 points or more
    IMPROVE_PTS: 10, // either one rose by 10 points or more (and neither declined)

    TZ_OFFSET_HOURS: 8, // Asia/Manila

    initialize: function (term) {
        this.term = term || RiskScoringEngine.DEFAULT_TERM;
        this.rules = this._loadRules();
        this.data = null;
    },

    // ------------------------------------------------------------------ public

    // options: asOf (yyyy-MM-dd, default today), dryRun (write nothing), createCases (default false)
    runScan: function (options) {
        options = options || {};
        var asOf = options.asOf || this._today();
        var dryRun = !!options.dryRun;
        var createCases = !!options.createCases && !dryRun;
        if (!this.data) this.data = this._loadData();

        var summary = {
            asOf: asOf, term: this.term, dryRun: dryRun, students: 0,
            low: 0, medium: 0, high: 0,
            snapshotsCreated: 0, snapshotsUpdated: 0,
            casesCreated: 0, casesUpdated: 0, failures: 0, results: [],
        };

        for (var id in this.data.students) {
            var s = this.data.students[id];
            var ind = this._indicators(s, asOf);
            var res = this._score(ind);
            summary.students++;
            summary[res.level]++;
            summary.results.push({
                student_id: s.student_id, name: s.name, level: res.level, score: res.score,
                attendance_rate: ind.attendance_rate, avg_score_pct: ind.avg_score_pct,
                missed_submissions: ind.missed_submissions, trend: ind.trend,
            });
            if (dryRun) continue;

            var snap = this._saveSnapshot(s, asOf, ind, res);
            if (!snap.id) {
                summary.failures++;
                gs.error('GABAY risk scan: snapshot write failed for ' + s.student_id);
                continue; // never open a case without its snapshot
            }
            summary[snap.created ? 'snapshotsCreated' : 'snapshotsUpdated']++;
            this.markLatestSnapshot(s.id, snap.id);
            if (createCases) {
                var c = this._syncCase(s, snap.id, asOf, ind, res);
                if (c === 'created') summary.casesCreated++;
                if (c === 'updated') summary.casesUpdated++;
                if (c === 'failed') {
                    summary.failures++;
                    gs.error('GABAY risk scan: case write failed for ' + s.student_id);
                }
            }
        }
        if (!dryRun) {
            gs.info('GABAY risk scan ' + asOf + ': ' + summary.students + ' students, high ' + summary.high +
                ', medium ' + summary.medium + ', low ' + summary.low + '; cases created ' + summary.casesCreated +
                ', updated ' + summary.casesUpdated + (summary.failures ? '; WRITE FAILURES ' + summary.failures : ''));
        }
        return summary;
    },

    // Weekly snapshots for the past N weeks (today minus 7, 14, ... days). Never creates cases.
    backfill: function (weeks) {
        var out = [];
        var today = this._today();
        for (var k = weeks; k >= 1; k--) {
            var r = this.runScan({ asOf: this._addDays(today, -7 * k), createCases: false });
            out.push(r.asOf + ': high ' + r.high + ', medium ' + r.medium + ', low ' + r.low);
        }
        return out;
    },

    // ------------------------------------------------------------------ data

    _loadRules: function () {
        var rules = [];
        var gr = new GlideRecord(this.P + 'risk_rule');
        gr.addQuery('active', true);
        gr.orderByDesc('weight');
        gr.query();
        while (gr.next()) {
            rules.push({
                name: gr.getValue('name'), indicator: gr.getValue('indicator'),
                operator: gr.getValue('operator'), threshold: gr.getValue('threshold'),
                weight: parseInt(gr.getValue('weight'), 10) || 0,
            });
        }
        return rules;
    },

    // Loads every active student's attendance and assessments for the term once, in memory.
    _loadData: function () {
        var students = {};
        var st = new GlideRecord(this.P + 'student');
        st.addQuery('active', true);
        st.query();
        while (st.next()) {
            students[st.getUniqueValue()] = {
                id: st.getUniqueValue(), student_id: st.getValue('student_id'),
                name: st.user.getDisplayValue() || st.getValue('student_id'),
                adviser: st.getValue('adviser'), att: [], asm: [],
            };
        }

        var enrollToStudent = {};
        var en = new GlideRecord(this.P + 'enrollment');
        en.addQuery('term', this.term);
        en.query();
        while (en.next()) {
            if (students[en.getValue('student')]) enrollToStudent[en.getUniqueValue()] = en.getValue('student');
        }

        var at = new GlideRecord(this.P + 'attendance');
        at.addQuery('enrollment.term', this.term);
        at.query();
        while (at.next()) {
            var sa = enrollToStudent[at.getValue('enrollment')];
            if (sa) students[sa].att.push({ date: at.getValue('class_date'), status: at.getValue('status') });
        }

        var as = new GlideRecord(this.P + 'assessment');
        as.addQuery('enrollment.term', this.term);
        as.query();
        while (as.next()) {
            var sb = enrollToStudent[as.getValue('enrollment')];
            if (!sb) continue;
            var sub = as.getValue('submitted');
            students[sb].asm.push({
                due: as.getValue('due_date'),
                submitted: sub === '1' || sub === 'true',
                score: parseFloat(as.getValue('score')),
                max: parseFloat(as.getValue('max_score')),
            });
        }
        return { students: students };
    },

    // ------------------------------------------------------------------ indicators and score

    _indicators: function (s, asOf) {
        var recentFrom = this._addDays(asOf, -(this.TREND_WINDOW_DAYS - 1));
        var all = { n: 0, ok: 0 }, recent = { n: 0, ok: 0 }, earlier = { n: 0, ok: 0 };
        for (var i = 0; i < s.att.length; i++) {
            var a = s.att[i];
            if (!a.date || a.date > asOf || a.status === 'excused') continue;
            var ok = (a.status === 'present' || a.status === 'late') ? 1 : 0;
            var bucket = a.date >= recentFrom ? recent : earlier;
            all.n++; all.ok += ok; bucket.n++; bucket.ok += ok;
        }

        var pctAll = [], pctRecent = [], pctEarlier = [], missed = 0;
        for (var j = 0; j < s.asm.length; j++) {
            var x = s.asm[j];
            if (!x.due || x.due > asOf) continue;
            if (!x.submitted) { missed++; continue; }
            if (!(x.max > 0) || isNaN(x.score)) continue;
            var pct = 100 * x.score / x.max;
            pctAll.push(pct);
            (x.due >= recentFrom ? pctRecent : pctEarlier).push(pct);
        }

        var attAll = this._rate(all), attRecent = this._rate(recent), attEarlier = this._rate(earlier);
        var scAll = this._avg(pctAll), scRecent = this._avg(pctRecent), scEarlier = this._avg(pctEarlier);

        var dAtt = (attRecent !== null && attEarlier !== null) ? attRecent - attEarlier : null;
        var dScore = (scRecent !== null && scEarlier !== null) ? scRecent - scEarlier : null;
        var trend = 'stable';
        if ((dAtt !== null && dAtt <= this.DECLINE_ATTENDANCE_PTS) || (dScore !== null && dScore <= this.DECLINE_SCORE_PTS)) {
            trend = 'declining';
        } else if ((dAtt !== null && dAtt >= this.IMPROVE_PTS) || (dScore !== null && dScore >= this.IMPROVE_PTS)) {
            trend = 'improving';
        }

        return {
            attendance_rate: this._round1(attAll),
            avg_score_pct: this._round1(scAll),
            missed_submissions: missed,
            trend: trend,
            detail: {
                attRecent: this._round1(attRecent), attEarlier: this._round1(attEarlier),
                scoreRecent: this._round1(scRecent), scoreEarlier: this._round1(scEarlier),
            },
        };
    },

    _score: function (ind) {
        var total = 0, lines = [];
        for (var i = 0; i < this.rules.length; i++) {
            var r = this.rules[i];
            var actual = ind[r.indicator];
            if (actual === null || actual === undefined) continue;
            if (!this._matches(actual, r.operator, r.threshold, r.indicator === 'trend')) continue;
            total += r.weight;
            lines.push('+' + r.weight + '  ' + r.name + ': ' + this._label(r.indicator) + ' is ' +
                this._fmt(r.indicator, actual) + ' (rule: ' + this._opText(r.operator) + ' ' + r.threshold + ')');
        }
        total = Math.min(100, total);
        var level = total >= this.HIGH_AT ? 'high' : (total >= this.MEDIUM_AT ? 'medium' : 'low');
        var text = lines.length ? lines.join('\n') : 'No rules triggered.';
        var d = ind.detail;
        text += '\n\nTrend basis (last ' + this.TREND_WINDOW_DAYS + ' days vs earlier): attendance ' +
            this._fmtPct(d.attRecent) + ' vs ' + this._fmtPct(d.attEarlier) + ', average score ' +
            this._fmtPct(d.scoreRecent) + ' vs ' + this._fmtPct(d.scoreEarlier) + '.';
        return { score: total, level: level, text: text };
    },

    _matches: function (actual, op, threshold, isText) {
        if (isText) return op === 'eq' && String(actual) === String(threshold).trim().toLowerCase();
        var a = parseFloat(actual), t = parseFloat(threshold);
        if (isNaN(a) || isNaN(t)) return false;
        if (op === 'lt') return a < t;
        if (op === 'lte') return a <= t;
        if (op === 'gt') return a > t;
        if (op === 'gte') return a >= t;
        if (op === 'eq') return a === t;
        return false;
    },

    // ------------------------------------------------------------------ writes

    // One snapshot per student per term per Manila day: re-running the same day updates it.
    _saveSnapshot: function (s, asOf, ind, res) {
        var range = this.utcRangeFor(asOf);
        var gr = new GlideRecord(this.P + 'risk_snapshot');
        gr.addQuery('student', s.id);
        gr.addQuery('term', this.term);
        gr.addQuery('computed_on', '>=', range[0]);
        gr.addQuery('computed_on', '<=', range[1]);
        gr.setLimit(1);
        gr.query();
        var exists = gr.next();
        if (!exists) {
            gr.initialize();
            gr.setValue('student', s.id);
            gr.setValue('term', this.term);
        }
        // Today: the actual run time. Backfilled days: 11 PM Manila time on that day.
        var isToday = asOf === this._today();
        gr.setValue('computed_on', isToday ? new GlideDateTime().getValue() : this._utcString(asOf, 23));
        gr.setValue('attendance_rate', ind.attendance_rate);
        gr.setValue('avg_score_pct', ind.avg_score_pct);
        gr.setValue('missed_submissions', ind.missed_submissions);
        gr.setValue('trend', ind.trend);
        gr.setValue('risk_score', res.score);
        gr.setValue('risk_level', res.level);
        gr.setValue('triggered_rules', res.text);
        var id = exists ? gr.update() : gr.insert(); // both return the sys_id, or null when blocked
        return { id: id || null, created: !exists };
    },

    // Point Student.latest_snapshot at this snapshot unless the student already points at a newer one
    // (backfills write older days). Public so the Phase 7b backfill script can reuse it.
    markLatestSnapshot: function (studentId, snapId) {
        var st = new GlideRecord(this.P + 'student');
        if (!st.get(studentId)) return false;
        var cur = st.getValue('latest_snapshot');
        if (cur === snapId) return false;
        if (cur) {
            var a = new GlideRecord(this.P + 'risk_snapshot');
            var b = new GlideRecord(this.P + 'risk_snapshot');
            if (a.get(cur) && b.get(snapId) && a.getValue('computed_on') > b.getValue('computed_on')) return false;
        }
        st.setValue('latest_snapshot', snapId);
        return !!st.update();
    },

    // Open case: update it. No open case and medium/high: create one, unless a case already
    // points at this exact snapshot (it was created and closed earlier the same day).
    _syncCase: function (s, snapId, asOf, ind, res) {
        var c = new GlideRecord(this.P + 'at_risk_case');
        c.addQuery('student', s.id);
        c.addQuery('active', true);
        c.orderByDesc('sys_created_on');
        c.setLimit(1);
        c.query();
        if (c.next()) {
            var prevSnap = c.getValue('latest_snapshot');
            var prevScore = prevSnap ? parseInt(c.latest_snapshot.risk_score, 10) : null;
            var prevLevel = c.getValue('risk_level');
            var priority = this.priorityFor(res.level, res.score);
            if (prevSnap === snapId && prevLevel === res.level && prevScore === res.score &&
                c.getValue('priority') === priority && parseInt(c.getValue('risk_score'), 10) === res.score) return 'unchanged';
            c.setValue('latest_snapshot', snapId);
            c.setValue('risk_level', res.level);
            c.setValue('priority', priority);
            c.setValue('risk_score', res.score);
            // Meaningful change: queue the AI summary for regeneration (AI feature #1 trigger).
            if (prevLevel !== res.level || prevScore === null || Math.abs(prevScore - res.score) >= 10) {
                c.setValue('ai_status', 'pending');
            }
            c.work_notes = 'Risk scan ' + asOf + ': score ' + res.score + ' (' + res.level + ').\n' + res.text;
            return c.update() ? 'updated' : 'failed';
        }
        if (res.level === 'low') return 'none';

        var dup = new GlideRecord(this.P + 'at_risk_case');
        dup.addQuery('latest_snapshot', snapId);
        dup.setLimit(1);
        dup.query();
        if (dup.hasNext()) return 'none';

        c.initialize();
        c.setValue('student', s.id);
        c.setValue('latest_snapshot', snapId);
        c.setValue('source', 'auto');
        c.setValue('risk_level', res.level);
        c.setValue('priority', this.priorityFor(res.level, res.score));
        c.setValue('risk_score', res.score);
        c.setValue('ai_status', 'pending');
        if (s.adviser) c.setValue('assigned_to', s.adviser);
        c.setValue('short_description', 'Risk scan: ' + s.name + ' (' + s.student_id + ') flagged ' +
            res.level.toUpperCase() + ', score ' + res.score);
        c.setValue('description', 'Indicators as of ' + asOf + ' (' + this.term + '):\n' +
            'Attendance rate: ' + this._fmtPct(ind.attendance_rate) + '\n' +
            'Average score: ' + this._fmtPct(ind.avg_score_pct) + '\n' +
            'Missed submissions: ' + ind.missed_submissions + '\n' +
            'Trend: ' + ind.trend + '\n\nWhy it was flagged:\n' + res.text);
        return c.insert() ? 'created' : 'failed';
    },

    // ------------------------------------------------------------------ helpers

    // Task priority from risk: high with score 90+ = 1 Critical, other high = 2 High, medium = 3 Moderate,
    // low = 4 Low. Returned as the string value stored in task.priority.
    priorityFor: function (level, score) {
        if (level === 'high') return score >= 90 ? '1' : '2';
        if (level === 'medium') return '3';
        return '4';
    },

    // Public date helpers (also used by scripts/reset-demo*.js so everything agrees on "today").
    today: function () { return this._today(); },
    // [start, end] of a Manila calendar day, as UTC 'yyyy-MM-dd HH:mm:ss' strings for computed_on queries.
    utcRangeFor: function (day) {
        return [this._utcString(day, 0), this._utcString(this._addDays(day, 1), 0, -1)];
    },
    // Manila calendar day of a UTC 'yyyy-MM-dd HH:mm:ss' value.
    localDay: function (utc) {
        var gdt = new GlideDateTime(utc);
        gdt.addSeconds(this.TZ_OFFSET_HOURS * 3600);
        return gdt.getValue().substring(0, 10);
    },

    _today: function () { return this.localDay(new GlideDateTime().getValue()); },
    // UTC string for Manila local time `day` at `hour`:00, plus `extraSeconds`.
    _utcString: function (day, hour, extraSeconds) {
        var p = day.split('-');
        var ms = Date.UTC(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10), hour, 0, 0) -
            this.TZ_OFFSET_HOURS * 3600000 + (extraSeconds || 0) * 1000;
        var d = new Date(ms);
        var two = function (n) { return (n < 10 ? '0' : '') + n; };
        return d.getUTCFullYear() + '-' + two(d.getUTCMonth() + 1) + '-' + two(d.getUTCDate()) + ' ' +
            two(d.getUTCHours()) + ':' + two(d.getUTCMinutes()) + ':' + two(d.getUTCSeconds());
    },
    _addDays: function (ymd, n) {
        var p = ymd.split('-');
        var d = new Date(Date.UTC(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10)) + n * 86400000);
        var mm = d.getUTCMonth() + 1, dd = d.getUTCDate();
        return d.getUTCFullYear() + '-' + (mm < 10 ? '0' : '') + mm + '-' + (dd < 10 ? '0' : '') + dd;
    },
    _rate: function (b) { return b.n ? 100 * b.ok / b.n : null; },
    _avg: function (arr) {
        if (!arr.length) return null;
        var t = 0;
        for (var i = 0; i < arr.length; i++) t += arr[i];
        return t / arr.length;
    },
    _round1: function (x) { return x === null ? null : Math.round(x * 10) / 10; },
    _fmtPct: function (x) { return x === null || x === undefined ? 'n/a' : x + '%'; },
    _fmt: function (indicator, v) {
        return (indicator === 'attendance_rate' || indicator === 'avg_score_pct') ? this._fmtPct(v) : String(v);
    },
    _label: function (indicator) {
        return {
            attendance_rate: 'attendance rate', avg_score_pct: 'average score',
            missed_submissions: 'missed submissions', trend: 'trend',
        }[indicator] || indicator;
    },
    _opText: function (op) { return { lt: '<', lte: '<=', gt: '>', gte: '>=', eq: '=' }[op] || op; },

    type: 'RiskScoringEngine',
};
