// GABAY program stats (Phase 7a).
// Writes one Program Stats row per program per Manila calendar day with COUNTS ONLY: no student,
// case or referral references, no names, no IDs, no free text. Program heads read this table and
// nothing else in GABAY, so the dashboard for them can never reveal an individual student.
//
//   new x_2252533_gabay.ProgramStats().run()                  // nightly job: write today's rows
//   new x_2252533_gabay.ProgramStats().run({ dryRun: true })  // compute only, writes nothing
//
// Re-running on the same day updates that day's rows (no duplicates).
var ProgramStats = Class.create();

ProgramStats.prototype = {
    P: 'x_2252533_gabay_',
    TZ_OFFSET_HOURS: 8, // Asia/Manila, same convention as RiskScoringEngine
    NO_PROGRAM: '(no program)',

    initialize: function () {},

    run: function (options) {
        options = options || {};
        var dryRun = !!options.dryRun;
        var statDate = this._today();
        var now = new GlideDateTime();
        var weekAgo = new GlideDateTime();
        weekAgo.addSeconds(-7 * 24 * 3600);

        var stats = {}; // program -> counters
        var reviewDays = {}; // program -> [days from case opened to first adviser decision] (memory only)
        var studentProgram = {}; // student sys_id -> program (kept in memory only)

        // 1. Active students and their latest Risk Snapshot
        var s = new GlideRecord(this.P + 'student');
        s.addQuery('active', true);
        s.query();
        while (s.next()) {
            var prog = this._program(s.getValue('program'));
            studentProgram[s.getUniqueValue()] = prog;
            this._row(stats, prog).active_students++;
        }

        var seen = {};
        var snap = new GlideRecord(this.P + 'risk_snapshot');
        snap.addQuery('student.active', true);
        snap.orderByDesc('computed_on');
        snap.query();
        while (snap.next()) {
            var sid = snap.getValue('student');
            if (seen[sid] || !studentProgram[sid]) continue;
            seen[sid] = true; // newest snapshot per student only
            var r = this._row(stats, studentProgram[sid]);
            var level = snap.getValue('risk_level');
            if (level === 'high') r.risk_high++;
            else if (level === 'medium') r.risk_medium++;
            else if (level === 'low') r.risk_low++;
            if (snap.getValue('trend') === 'declining') r.declining++;
        }
        for (var sid2 in studentProgram) {
            if (!seen[sid2]) this._row(stats, studentProgram[sid2]).not_scored++;
        }

        // 2. At-Risk Cases
        var c = new GlideRecord(this.P + 'at_risk_case');
        c.query();
        while (c.next()) {
            var cr = this._row(stats, this._program(c.student.program.toString()));
            var decision = c.getValue('adviser_decision') || '';
            if (decision === 'confirmed') cr.cases_confirmed++;
            if (decision === 'dismissed') cr.cases_dismissed++;
            if (c.getValue('active') === '1') {
                cr.cases_open++;
                if (!decision) cr.cases_awaiting_review++;
                if (decision === 'needs_info') cr.cases_needs_info++;
            }
            var created = new GlideDateTime(c.getValue('sys_created_on'));
            if (created.compareTo(weekAgo) >= 0) cr.cases_opened_7d++;
            var decidedOn = c.getValue('decided_on');
            if (decidedOn) {
                var openedOn = new GlideDateTime(c.getValue('opened_at') || c.getValue('sys_created_on'));
                var days = (new GlideDateTime(decidedOn).getNumericValue() - openedOn.getNumericValue()) / 86400000;
                if (!reviewDays[cr.program]) reviewDays[cr.program] = [];
                reviewDays[cr.program].push(Math.max(0, days));
            }
        }
        for (var rp in reviewDays) {
            stats[rp].cases_reviewed = reviewDays[rp].length;
            stats[rp].median_review_days = this._median(reviewDays[rp]);
        }

        // 3. Referrals that were sent to a counselor (drafts are the adviser's work in progress)
        var ref = new GlideRecord(this.P + 'referral');
        ref.addNotNullQuery('sent_on');
        ref.query();
        while (ref.next()) {
            var rr = this._row(stats, this._program(ref.at_risk_case.student.program.toString()));
            if (ref.getValue('active') === '1') {
                rr.referrals_open++;
                var due = ref.getValue('due_date');
                if (due && new GlideDateTime(due).compareTo(now) < 0) rr.referrals_overdue++;
            }
            var outcome = ref.getValue('outcome') || '';
            if (outcome === 'resolved') rr.outcome_resolved++;
            else if (outcome === 'ongoing') rr.outcome_ongoing++;
            else if (outcome === 'declined') rr.outcome_declined++;
            else if (outcome === 'no_show') rr.outcome_no_show++;
        }

        // 4. Write (upsert one row per program for today)
        var summary = { statDate: statDate, dryRun: dryRun, programs: 0, created: 0, updated: 0, failures: 0, rows: [] };
        for (var p in stats) {
            summary.programs++;
            summary.rows.push(stats[p]);
            if (dryRun) continue;
            var out = new GlideRecord(this.P + 'program_stat');
            out.addQuery('stat_date', statDate);
            out.addQuery('program', p);
            out.setLimit(1);
            out.query();
            var isNew = !out.next();
            if (isNew) out.initialize();
            out.setValue('stat_date', statDate);
            out.setValue('program', p);
            out.setValue('computed_on', now.getValue());
            out.setValue('is_latest', true);
            for (var f in stats[p]) {
                if (f === 'program') continue;
                // null = no reviewed cases yet: leave the median empty rather than showing 0 days
                out.setValue(f, stats[p][f] === null ? '' : stats[p][f]);
            }
            var ok = isNew ? out.insert() : out.update();
            if (!ok) {
                summary.failures++;
                gs.error('GABAY ProgramStats: could not write row for program ' + p + ': ' + (out.getLastErrorMessage() || 'no message'));
            } else if (isNew) summary.created++;
            else summary.updated++;
        }
        // Only today's rows are "latest" (dashboards read is_latest=true). Skipped if any write failed,
        // so a bad run never leaves a program without a latest row.
        if (!dryRun && !summary.failures) {
            var old = new GlideRecord(this.P + 'program_stat');
            old.addQuery('is_latest', true);
            old.addQuery('stat_date', '!=', statDate);
            old.query();
            while (old.next()) {
                old.setValue('is_latest', false);
                old.update();
            }
        }
        gs.info('GABAY ProgramStats ' + statDate + (dryRun ? ' (dry run)' : '') + ': ' + summary.programs +
            ' programs, created ' + summary.created + ', updated ' + summary.updated + ', failures ' + summary.failures);
        return summary;
    },

    // ------------------------------------------------------------------ helpers

    _row: function (stats, program) {
        if (!stats[program]) {
            stats[program] = {
                program: program,
                active_students: 0, risk_high: 0, risk_medium: 0, risk_low: 0, not_scored: 0, declining: 0,
                cases_open: 0, cases_awaiting_review: 0, cases_needs_info: 0, cases_opened_7d: 0,
                cases_confirmed: 0, cases_dismissed: 0, cases_reviewed: 0, median_review_days: null,
                referrals_open: 0, referrals_overdue: 0,
                outcome_resolved: 0, outcome_ongoing: 0, outcome_declined: 0, outcome_no_show: 0,
            };
        }
        return stats[program];
    },

    // Median of a list of day counts, rounded to 1 decimal.
    _median: function (values) {
        if (!values.length) return null;
        var v = values.slice().sort(function (a, b) { return a - b; });
        var mid = Math.floor(v.length / 2);
        var m = v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
        return Math.round(m * 10) / 10;
    },

    _program: function (value) {
        var v = (value || '').toString().trim();
        return v || this.NO_PROGRAM;
    },

    // Today's Manila calendar date, 'yyyy-MM-dd'.
    _today: function () {
        var g = new GlideDateTime();
        g.addSeconds(this.TZ_OFFSET_HOURS * 3600);
        return g.getDate().getValue();
    },

    type: 'ProgramStats',
};
