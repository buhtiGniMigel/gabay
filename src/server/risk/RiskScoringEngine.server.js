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
RiskScoringEngine.activeTerm = function () {
    return gs.getProperty('x_2252533_gabay.active_term', RiskScoringEngine.DEFAULT_TERM);
};

RiskScoringEngine.prototype = {
    P: 'x_2252533_gabay_',

    // Risk levels: low < 30, medium 30-59, high 60+
    MEDIUM_AT: 30,
    HIGH_AT: 60,

    // Trend = the last 14 days compared with everything earlier in the term.
    TREND_WINDOW_DAYS: 14,
    MAX_EVIDENCE_AGE_DAYS: 21,
    DECLINE_ATTENDANCE_PTS: -15, // attendance rate dropped by 15 points or more
    DECLINE_SCORE_PTS: -10, // average score dropped by 10 points or more
    IMPROVE_PTS: 10, // either one rose by 10 points or more (and neither declined)

    TZ_OFFSET_HOURS: 8, // Asia/Manila

    initialize: function (term) {
        this.term = term || RiskScoringEngine.activeTerm();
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
            low: 0, medium: 0, high: 0, insufficient: 0, stale: 0,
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

            var snap = this._saveSnapshot(s, asOf, ind, res, options.preserve);
            if (!snap.id) {
                summary.failures++;
                gs.error('GABAY risk scan: snapshot write failed for ' + s.student_id);
                continue; // never open a case without its snapshot
            }
            if (!snap.preserved) summary[snap.created ? 'snapshotsCreated' : 'snapshotsUpdated']++;
            if (this.term === RiskScoringEngine.activeTerm()) this.markLatestSnapshot(s.id, snap.id);
            if (createCases) {
                var c = this._syncCase(s, snap.id, asOf, ind, res);
                if (c === 'created') summary.casesCreated++;
                if (c === 'updated') summary.casesUpdated++;
                if (c === 'created' || c === 'updated') {
                    var linked = new GlideRecord(this.P + 'risk_snapshot');
                    if (linked.get(snap.id) && linked.getValue('used_for_case') !== '1') {
                        linked.setValue('used_for_case', true);
                        if (!linked.update()) summary.failures++;
                    }
                }
                if (c === 'failed') {
                    summary.failures++;
                    gs.error('GABAY risk scan: case write failed for ' + s.student_id);
                }
            }
        }
        if (!dryRun) {
            gs.info('GABAY risk scan ' + asOf + ': ' + summary.students + ' students, high ' + summary.high +
                ', medium ' + summary.medium + ', low ' + summary.low + ', insufficient evidence ' + summary.insufficient + ', stale ' + summary.stale + '; cases created ' + summary.casesCreated +
                ', updated ' + summary.casesUpdated + (summary.failures ? '; WRITE FAILURES ' + summary.failures : ''));
            if (createCases) {
                var stamp = new GlideDateTime().getValue() + ' UTC';
                var detail = this.rules.length ? summary.failures + ' record write failures' : 'no active risk rules';
                gs.setProperty('x_2252533_gabay.last_risk_scan', stamp + ' (' + detail + ')');
                if (!summary.failures && this.rules.length) gs.setProperty('x_2252533_gabay.last_successful_risk_scan', stamp);
            }
        }
        return summary;
    },

    // Weekly snapshots for the past N weeks (today minus 7, 14, ... days). Never creates cases.
    backfill: function (weeks) {
        var out = [];
        var today = this._today();
        for (var k = weeks; k >= 1; k--) {
            var r = this.runScan({ asOf: this._addDays(today, -7 * k), createCases: false });
            out.push(r.asOf + ': high ' + r.high + ', medium ' + r.medium + ', low ' + r.low + ', insufficient ' + r.insufficient);
        }
        return out;
    },

    // Phase 8: weekly snapshots rebuilt from the UPLOADED dates (not from "today minus N weeks"), so trends
    // work right after an upload. One snapshot per student for each Friday from the week of the first class
    // or due date to the last uploaded date (never after yesterday: today's snapshot belongs to the scan).
    // Earlier snapshots of this term are removed first, except any snapshot an At-Risk Case points at.
    // Then the program-chair history is rebuilt too. Never creates cases and never calls the AI.
    // Returns { weeks, first, last, deleted, kept, message }.
    rebuildHistory: function () {
        this.data = this._loadData();
        var today = this._today();
        var first = null, last = null;
        for (var id in this.data.students) {
            var s = this.data.students[id];
            for (var i = 0; i < s.att.length; i++) {
                var a = s.att[i].date;
                if (!a || a > today) continue;
                if (!first || a < first) first = a;
                if (!last || a > last) last = a;
            }
            for (var j = 0; j < s.asm.length; j++) {
                var due = s.asm[j].due;
                if (!due || due > today) continue;
                if (!first || due < first) first = due;
                if (!last || due > last) last = due;
            }
        }
        if (!first) {
            return { weeks: 0, message: 'No uploaded attendance or assessments for ' + this.term + ' yet, so there is no history to rebuild.' };
        }

        // Fridays: the Friday of the first date's week, then every 7 days up to the last date (before today)
        var lastDay = last < today ? last : this._addDays(today, -1);
        var fridays = [];
        var f = this._addDays(first, (5 - this._weekday(first) + 7) % 7);
        while (f <= lastDay) { fridays.push(f); f = this._addDays(f, 7); }

        // Keep decision evidence and upsert other dates in place. Interruption leaves all prior history available.
        var keep = {};
        var c = new GlideRecord(this.P + 'at_risk_case');
        c.addNotNullQuery('latest_snapshot');
        c.query();
        while (c.next()) keep[c.getValue('latest_snapshot')] = true;
        var lines = [];
        for (var k = 0; k < fridays.length; k++) {
            var r = this.runScan({ asOf: fridays[k], createCases: false, preserve: keep });
            if (r.failures) return { weeks: k, message: 'History rebuild stopped on ' + r.asOf + '. Earlier records remain available. Review System Logs and retry.' };
            lines.push(r.asOf + ': high ' + r.high + ', medium ' + r.medium + ', low ' + r.low + ', insufficient ' + r.insufficient);
        }

        var weeksBack = Math.ceil(this._daysBetween(first, today) / 7) + 1;
        var stats = new x_2252533_gabay.ProgramStats().backfillFromSnapshots(weeksBack, this.term);

        var msg = 'Risk history rebuilt for ' + this.term + ': ' + fridays.length + ' weekly snapshot(s) per student (' +
            (fridays[0] || '-') + ' to ' + (fridays[fridays.length - 1] || '-') + '), from uploaded dates ' + first + ' to ' + last +
            '. Existing decision evidence was preserved. Program history was updated. Run the risk scan to add today and open cases.';
        gs.info('GABAY rebuild history: ' + msg + '\n' + lines.join('\n') + (stats ? '\nProgram stats: ' + JSON.stringify(stats) : ''));
        return { weeks: fridays.length, first: first, last: last, lines: lines, message: msg };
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
                adviser: st.getValue('adviser'), program: st.getValue('program'), enrolled: 0, classes: [], att: [], asm: [],
            };
        }

        var enrollToStudent = {};
        var en = new GlideRecord(this.P + 'enrollment');
        en.addQuery('term', this.term);
        en.query();
        while (en.next()) {
            var student = students[en.getValue('student')];
            if (!student) continue;
            var enrollment = en.getUniqueValue();
            enrollToStudent[enrollment] = student.id;
            student.enrolled++;
            student.classes.push({ id: enrollment, code: en.getValue('course_code'), section: en.getValue('section') });
        }

        var at = new GlideRecord(this.P + 'attendance');
        at.addQuery('enrollment.term', this.term);
        at.query();
        while (at.next()) {
            var sa = enrollToStudent[at.getValue('enrollment')];
            if (sa) students[sa].att.push({ enrollment: at.getValue('enrollment'), date: at.getValue('class_date'), status: at.getValue('status') });
        }

        var as = new GlideRecord(this.P + 'assessment');
        as.addQuery('enrollment.term', this.term);
        as.query();
        while (as.next()) {
            var sb = enrollToStudent[as.getValue('enrollment')];
            if (!sb) continue;
            var sub = as.getValue('submitted');
            students[sb].asm.push({
                enrollment: as.getValue('enrollment'),
                due: as.getValue('due_date'),
                submitted: sub === '1' || sub === 'true',
                submitted_on: as.getValue('submitted_on'),
                score: parseFloat(as.getValue('score')),
                max: parseFloat(as.getValue('max_score')),
            });
        }
        return { students: students };
    },

    // ------------------------------------------------------------------ indicators and score

    _indicators: function (s, asOf) {
        var recentFrom = this._addDays(asOf, -(this.TREND_WINDOW_DAYS - 1));
        var periodEnd = this.utcRangeFor(asOf)[1];
        var all = { n: 0, ok: 0 }, recent = { n: 0, ok: 0 }, earlier = { n: 0, ok: 0 };
        var latestAttendance = '', latestAssessment = '';
        var attendanceCoverage = {}, assessmentCoverage = {};
        for (var i = 0; i < s.att.length; i++) {
            var a = s.att[i];
            if (!a.date || a.date > asOf || a.status === 'excused') continue;
            var ok = (a.status === 'present' || a.status === 'late') ? 1 : 0;
            var bucket = a.date >= recentFrom ? recent : earlier;
            all.n++; all.ok += ok; bucket.n++; bucket.ok += ok;
            if (a.enrollment) {
                var attendance = attendanceCoverage[a.enrollment] || { count: 0, latest: '' };
                attendance.count++;
                if (a.date > attendance.latest) attendance.latest = a.date;
                attendanceCoverage[a.enrollment] = attendance;
            }
            if (a.date > latestAttendance) latestAttendance = a.date;
        }

        var pctAll = [], pctRecent = [], pctEarlier = [], missed = 0;
        for (var j = 0; j < s.asm.length; j++) {
            var x = s.asm[j];
            if (!x.due || x.due > asOf) continue;
            if (!x.submitted || (x.submitted_on && x.submitted_on > periodEnd)) {
                missed++;
            } else {
                if (!x.submitted_on) continue; // legacy undated submissions cannot establish historical evidence
                if (!(x.max > 0) || isNaN(x.score)) continue;
                var pct = 100 * x.score / x.max;
                pctAll.push(pct);
                (x.due >= recentFrom ? pctRecent : pctEarlier).push(pct);
            }
            if (x.due > latestAssessment) latestAssessment = x.due;
            if (x.enrollment) {
                var assessments = assessmentCoverage[x.enrollment] || { count: 0, latest: '' };
                assessments.count++;
                if (x.due > assessments.latest) assessments.latest = x.due;
                assessmentCoverage[x.enrollment] = assessments;
            }
        }

        var attAll = this._rate(all), attRecent = this._rate(recent), attEarlier = this._rate(earlier);
        var scAll = this._avg(pctAll), scRecent = this._avg(pctRecent), scEarlier = this._avg(pctEarlier);

        var dAtt = (attRecent !== null && attEarlier !== null) ? attRecent - attEarlier : null;
        var dScore = (scRecent !== null && scEarlier !== null) ? scRecent - scEarlier : null;
        var trend = dAtt === null && dScore === null ? 'unknown' : 'stable';
        if ((dAtt !== null && dAtt <= this.DECLINE_ATTENDANCE_PTS) || (dScore !== null && dScore <= this.DECLINE_SCORE_PTS)) {
            trend = 'declining';
        } else if ((dAtt !== null && dAtt >= this.IMPROVE_PTS) || (dScore !== null && dScore >= this.IMPROVE_PTS)) {
            trend = 'improving';
        }

        return {
            as_of: asOf,
            attendance_rate: this._round1(attAll),
            avg_score_pct: this._round1(scAll),
            missed_submissions: missed,
            trend: trend,
            attendance_count: all.n,
            recent_attendance_count: recent.n,
            assessment_count: pctAll.length + missed,
            latest_attendance: latestAttendance,
            latest_assessment: latestAssessment,
            enrolled_classes: s.enrolled || 0,
            attendance_classes: Object.keys(attendanceCoverage).length,
            assessment_classes: Object.keys(assessmentCoverage).length,
            course_evidence_coverage: this._courseCoverage(s.classes || [], attendanceCoverage, assessmentCoverage),
            detail: {
                attRecent: this._round1(attRecent), attEarlier: this._round1(attEarlier),
                scoreRecent: this._round1(scRecent), scoreEarlier: this._round1(scEarlier),
            },
        };
    },

    _courseCoverage: function (classes, attendance, assessments) {
        var lines = classes.map(function (course) {
            var a = attendance[course.id];
            var q = assessments[course.id];
            return course.code + (course.section ? ' (' + course.section + ')' : '') + ' — ' +
                (a ? 'Attendance records used ' + a.count + ' (latest ' + a.latest + ')' : 'No attendance records used') + ' | ' +
                (q ? 'Due assessments used ' + q.count + ' (latest ' + q.latest + ')' : 'No due assessments used');
        }).sort();
        if (!lines.length) return 'No enrolled classes were found for this term.';
        var display = lines.join('\n');
        if (display.length <= 8000) return display;
        return display.substring(0, display.lastIndexOf('\n', 7900)) + '\nAdditional enrolled classes are listed on the student record.';
    },

    _score: function (ind) {
        var cutoff = this._addDays(ind.as_of, -this.MAX_EVIDENCE_AGE_DAYS);
        var attendanceFresh = ind.latest_attendance && ind.latest_attendance >= cutoff;
        var assessmentsFresh = ind.latest_assessment && ind.latest_assessment >= cutoff;
        var review = this.rules.some(function (rule) {
            return attendanceFresh && ind.recent_attendance_count >= 2 && rule.indicator === 'attendance_rate' &&
                this._matches(ind.detail.attRecent, rule.operator, rule.threshold, false);
        }, this);
        if (!this.rules.length || ind.attendance_count < 2 || ind.assessment_count < 1) {
            return { score: null, level: 'insufficient', review: review, text: !this.rules.length ? 'No active risk rules are configured.' :
                'Insufficient evidence. Scoring needs at least 2 recorded class meetings and 1 usable assessment due by the scan date. ' +
                'Available: ' + ind.attendance_count + ' meetings and ' + ind.assessment_count + ' assessments.' };
        }
        if (!attendanceFresh || !assessmentsFresh) {
            return { score: null, level: 'stale', review: review, text: 'Attendance or assessment evidence is older than ' + this.MAX_EVIDENCE_AGE_DAYS + ' days.' };
        }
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
    _saveSnapshot: function (s, asOf, ind, res, preserve) {
        var range = this.utcRangeFor(asOf);
        var gr = new GlideRecord(this.P + 'risk_snapshot');
        gr.addQuery('student', s.id);
        gr.addQuery('term', this.term);
        gr.addQuery('computed_on', '>=', range[0]);
        gr.addQuery('computed_on', '<=', range[1]);
        gr.setLimit(1);
        gr.query();
        var exists = gr.next();
        if (exists && preserve && (preserve[gr.getUniqueValue()] || gr.getValue('used_for_case') === '1')) {
            return { id: gr.getUniqueValue(), preserved: true };
        }
        if (!exists) {
            gr.initialize();
            gr.setValue('student', s.id);
            gr.setValue('term', this.term);
            gr.setValue('program_at_scan', asOf === this._today() ? (s.program || '(no program)') : '(historical program unavailable)');
        }
        gr.setValue('snapshot_day', asOf);
        // Today: the actual run time. Backfilled days: 11 PM Manila time on that day.
        var isToday = asOf === this._today();
        gr.setValue('computed_on', isToday ? new GlideDateTime().getValue() : this._utcString(asOf, 23));
        gr.setValue('attendance_rate', ind.attendance_rate);
        gr.setValue('avg_score_pct', ind.avg_score_pct);
        gr.setValue('missed_submissions', ind.missed_submissions);
        gr.setValue('trend', res.score === null ? 'unknown' : ind.trend);
        gr.setValue('risk_score', res.score === null ? '' : res.score);
        gr.setValue('risk_level', res.level);
        gr.setValue('triggered_rules', res.text);
        gr.setValue('course_evidence_coverage', ind.course_evidence_coverage || '');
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
            if (a.get(cur) && b.get(snapId) && a.getValue('term') === b.getValue('term') &&
                a.getValue('computed_on') > b.getValue('computed_on')) return false;
        }
        st.setValue('latest_snapshot', snapId);
        return !!st.update();
    },

    // Open case: update it. No open case and medium/high: create one, unless a case already
    // points at this exact snapshot (it was created and closed earlier the same day).
    _syncCase: function (s, snapId, asOf, ind, res) {
        var evidence = 'Indicators as of ' + asOf + ' (' + this.term + '):\n' +
            'Attendance rate: ' + this._fmtPct(ind.attendance_rate) + '\n' +
            'Average score: ' + this._fmtPct(ind.avg_score_pct) + '\n' +
            'Missed submissions: ' + ind.missed_submissions + '\n' +
            'Coverage: ' + ind.attendance_count + ' class meetings (latest ' + (ind.latest_attendance || 'unavailable') + '), ' +
            ind.assessment_count + ' due assessments (latest due ' + (ind.latest_assessment || 'unavailable') + ').\n' +
            (ind.enrolled_classes ? 'Class coverage: attendance in ' + ind.attendance_classes + ' of ' + ind.enrolled_classes +
                ' enrolled classes; assessments in ' + ind.assessment_classes + ' of ' + ind.enrolled_classes + '.\n' : '') +
            (res.score === null ? '' : 'Trend: ' + ind.trend + '\n') + '\n' + res.text +
            (res.review ? '\nRecent attendance alone warrants adviser review.' : '');
        var c = new GlideRecord(this.P + 'at_risk_case');
        c.addQuery('student', s.id);
        c.addQuery('active', true);
        c.addQuery('term', this.term).addOrCondition('term', 'ISEMPTY', '');
        c.orderByDesc('sys_created_on');
        c.setLimit(1);
        c.query();
        if (c.next()) {
            var prevSnap = c.getValue('latest_snapshot');
            var prevLevel = c.getValue('risk_level');
            var previousEvidence = c.getValue('risk_evidence') || '';
            var changed = prevLevel !== res.level || previousEvidence.replace(/^[^\n]*\n/, '') !== evidence.replace(/^[^\n]*\n/, '');
            // An absence of new evidence must not silently de-prioritize a case already under review.
            var priority = res.score === null ? c.getValue('priority') : this.priorityFor(res.level, res.score);
            if (prevSnap === snapId && previousEvidence === evidence && prevLevel === res.level &&
                (c.getValue('course_evidence_coverage') || '') === (ind.course_evidence_coverage || '') &&
                c.getValue('priority') === priority && (c.getValue('risk_score') || '') === (res.score === null ? '' : String(res.score))) return 'unchanged';
            c.setValue('latest_snapshot', snapId);
            c.setValue('risk_level', res.level);
            c.setValue('priority', priority);
            c.setValue('risk_score', res.score === null ? '' : res.score);
            c.setValue('risk_evidence', evidence);
            c.setValue('course_evidence_coverage', ind.course_evidence_coverage || '');
            if (changed) {
                if (c.getValue('ai_status') !== 'processing') c.setValue('ai_status', 'pending');
                if (!c.getValue('ai_queued_on')) c.setValue('ai_queued_on', new GlideDateTime().getValue());
                c.setValue('ai_summary_evidence_on', '');
                c.setValue('ai_summary_log', '');
                c.setValue('summary_feedback', '');
                c.work_notes = 'Risk evidence changed on ' + asOf + '. Review the latest evidence on the case.';
            }
            return c.update() ? 'updated' : 'failed';
        }
        if (res.level === 'low' || (res.score === null && !res.review)) return 'none';

        // A documented closure stands until the underlying evidence changes.
        var closed = new GlideRecord(this.P + 'at_risk_case');
        closed.addQuery('student', s.id);
        closed.addQuery('term', this.term);
        closed.addQuery('active', false);
        closed.orderByDesc('sys_updated_on');
        closed.setLimit(1);
        closed.query();
        if (closed.next() && (closed.getValue('state') === '3' ||
            (closed.getValue('state') === '4' && closed.getValue('follow_up_note')))) {
            var closedEvidence = closed.getValue('risk_evidence') || '';
            var compared = function (value) { return value.replace(/^[^\n]*\n/, '').replace(/^Class coverage: [^\n]*\n/m, ''); };
            if (compared(closedEvidence) === compared(evidence)) return 'none';
        }

        var dup = new GlideRecord(this.P + 'at_risk_case');
        dup.addQuery('latest_snapshot', snapId);
        dup.setLimit(1);
        dup.query();
        if (dup.hasNext()) return 'none';

        c.initialize();
        c.setValue('student', s.id);
        c.setValue('term', this.term);
        c.setValue('latest_snapshot', snapId);
        c.setValue('source', 'auto');
        c.setValue('risk_level', res.level);
        c.setValue('priority', res.score === null ? '3' : this.priorityFor(res.level, res.score));
        c.setValue('risk_score', res.score === null ? '' : res.score);
        c.setValue('ai_status', 'pending');
        if (s.adviser) c.setValue('assigned_to', s.adviser);
        c.setValue('short_description', 'Risk scan: ' + s.name + ' (' + s.student_id + ') ' +
            (res.review ? 'needs an adviser attendance review' : 'flagged ' + res.level.toUpperCase() + ', score ' + res.score));
        c.setValue('description', evidence);
        c.setValue('risk_evidence', evidence);
        c.setValue('course_evidence_coverage', ind.course_evidence_coverage || '');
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
    // 0 = Sunday ... 6 = Saturday, for a 'yyyy-MM-dd' calendar date
    _weekday: function (ymd) {
        var p = ymd.split('-');
        return new Date(Date.UTC(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10))).getUTCDay();
    },
    _daysBetween: function (a, b) {
        var pa = a.split('-'), pb = b.split('-');
        return Math.round((Date.UTC(+pb[0], +pb[1] - 1, +pb[2]) - Date.UTC(+pa[0], +pa[1] - 1, +pa[2])) / 86400000);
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
