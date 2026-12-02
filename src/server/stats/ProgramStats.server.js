// GABAY program stats (Phase 7a).
// Writes one Program Stats row per program per Manila calendar day with COUNTS ONLY: no student,
// case or referral references, no names, no IDs, no free text. Program heads read this table and
// nothing else in GABAY, so the dashboard for them can never reveal an individual student.
//
//   new x_2252533_gabay.ProgramStats().run()                  // nightly job: write today's rows
//   new x_2252533_gabay.ProgramStats().run({ dryRun: true })  // compute only, writes nothing
//   new x_2252533_gabay.ProgramStats().backfillFromSnapshots(8) // past weeks, from Risk Snapshot history
//
// Published daily snapshots are immutable. Unpublished rows can be retried.
var ProgramStats = Class.create();

ProgramStats.prototype = {
    P: 'x_2252533_gabay_',
    TZ_OFFSET_HOURS: 8, // Asia/Manila, same convention as RiskScoringEngine
    NO_PROGRAM: '(no program)',

    initialize: function () {},

    run: function (options) {
        options = options || {};
        var term = RiskScoringEngine.activeTerm();
        var statDate = this._today();
        if (options.dryRun) return this._run(term, statDate, true);

        var snapshot = new GlideRecord(this.P + 'program_stat');
        snapshot.addQuery('term', term);
        snapshot.addQuery('stat_date', statDate);
        snapshot.addQuery('is_latest', true);
        snapshot.setLimit(1);
        snapshot.query();
        if (snapshot.hasNext()) return this._skipped(statDate, 'Today’s published snapshot is already available.');

        var run = new GlideRecord(this.P + 'program_stat_run');
        run.initialize();
        run.setValue('run_key', 'publish');
        var runId = run.insert();
        if (!runId) return this._skipped(statDate, 'Another reporting job holds the publication lock. Review the job if it stopped unexpectedly.');
        try {
            // Recheck after obtaining the unique lock in case another job just published.
            snapshot.query();
            if (snapshot.hasNext()) return this._skipped(statDate, 'Today’s published snapshot is already available.');
            return this._run(term, statDate, false);
        } finally {
            run.deleteRecord();
        }
    },

    _skipped: function (statDate, message) {
        gs.info('GABAY ProgramStats ' + statDate + ': ' + message);
        return { statDate: statDate, dryRun: false, programs: 0, created: 0, updated: 0, failures: 0, rows: [], skipped: true, message: message };
    },

    _run: function (term, statDate, dryRun) {
        var now = new GlideDateTime();
        var weekAgo = new GlideDateTime();
        weekAgo.addSeconds(-7 * 24 * 3600);

        var stats = {}; // program -> counters
        var reviewDays = {}; // program -> [days from case opened to first adviser decision] (memory only)
        var studentProgram = {}; // student sys_id -> program (kept in memory only)
        var roster = {};
        var termEnrollment = new GlideRecord(this.P + 'enrollment');
        termEnrollment.addQuery('term', term);
        termEnrollment.query();
        while (termEnrollment.next()) roster[termEnrollment.getValue('student')] = true;

        // 1. Active students and their latest Risk Snapshot
        var s = new GlideRecord(this.P + 'student');
        s.addQuery('active', true);
        s.query();
        while (s.next()) {
            if (!roster[s.getUniqueValue()]) continue;
            var prog = this._program(s.getValue('program'));
            studentProgram[s.getUniqueValue()] = prog;
            this._row(stats, prog).active_students++;
        }

        var seen = {};
        var snap = new GlideRecord(this.P + 'risk_snapshot');
        snap.addQuery('term', term);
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
            else r.not_scored++;
            if (snap.getValue('trend') === 'declining') r.declining++;
        }
        for (var sid2 in studentProgram) {
            if (!seen[sid2]) this._row(stats, studentProgram[sid2]).not_scored++;
        }

        // 2. At-Risk Cases
        var c = new GlideRecord(this.P + 'at_risk_case');
        c.addQuery('term', term);
        c.query();
        while (c.next()) {
            var cr = this._row(stats, c.getValue('program_at_open') || '(historical program unavailable)');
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
        var allDays = [];
        for (var rp in reviewDays) {
            stats[rp].cases_reviewed = reviewDays[rp].length;
            stats[rp].median_review_days = this._median(reviewDays[rp]);
            allDays = allDays.concat(reviewDays[rp]);
        }
        var medianAll = this._median(allDays); // over all programs' cases, not a median of medians
        for (var ap in stats) stats[ap].median_review_days_all = medianAll;

        // 3. Referrals that were sent to a counselor (drafts are the adviser's work in progress)
        var firstContactHours = {};
        var ref = new GlideRecord(this.P + 'referral');
        ref.addNotNullQuery('sent_on');
        ref.addQuery('at_risk_case.term', term);
        ref.query();
        while (ref.next()) {
            var rr = this._row(stats, String(ref.at_risk_case.program_at_open || '') || '(historical program unavailable)');
            if (ref.getValue('active') === '1') {
                rr.referrals_open++;
                var due = ref.getValue('due_date');
                if (due && new GlideDateTime(due).compareTo(now) < 0) rr.referrals_overdue++;
                var checkIn = ref.getValue('next_check_in_on');
                if (checkIn && new GlideDateTime(checkIn).compareTo(now) <= 0) rr.check_ins_due++;
                if (!ref.getValue('first_contact_on')) rr.awaiting_first_contact++;
            }
            var firstContact = ref.getValue('first_contact_on');
            if (firstContact) {
                if (!firstContactHours[rr.program]) firstContactHours[rr.program] = [];
                firstContactHours[rr.program].push(Math.max(0, (new GlideDateTime(firstContact).getNumericValue() -
                    new GlideDateTime(ref.getValue('sent_on')).getNumericValue()) / 3600000));
            }
            if (ref.getValue('intervention_delivered_on')) rr.support_delivered++;
            if (ref.getValue('resolution_basis') === 'no_support_needed' && ref.getValue('outcome') === 'resolved') rr.closed_without_support++;
            var outcome = ref.getValue('outcome') || '';
            if (outcome === 'resolved') rr.outcome_resolved++;
            else if (outcome === 'ongoing') rr.outcome_ongoing++;
            else if (outcome === 'declined') rr.outcome_declined++;
            else if (outcome === 'no_show') rr.outcome_no_show++;
        }
        for (var contactProgram in firstContactHours) {
            stats[contactProgram].median_first_contact_hours = this._median(firstContactHours[contactProgram]);
        }

        // 4. Write (upsert one row per program for today)
        var summary = { statDate: statDate, dryRun: dryRun, programs: 0, created: 0, updated: 0, failures: 0, rows: [] };
        var savedIds = [];
        for (var p in stats) {
            summary.programs++;
            summary.rows.push(stats[p]);
            if (dryRun) continue;
            var out = new GlideRecord(this.P + 'program_stat');
            out.addQuery('stat_date', statDate);
            out.addQuery('program', p);
            out.addQuery('term', term);
            out.setLimit(1);
            out.query();
            var isNew = !out.next();
            if (isNew) out.initialize();
            out.setValue('stat_date', statDate);
            out.setValue('program', p);
            out.setValue('term', term);
            out.setValue('computed_on', now.getValue());
            if (isNew) out.setValue('is_latest', false);
            out.setValue('from_snapshots', false);
            for (var f in stats[p]) {
                if (f === 'program') continue;
                // null = no reviewed cases yet: leave the median empty rather than showing 0 days
                out.setValue(f, stats[p][f] === null ? '' : stats[p][f]);
            }
            var ok = isNew ? out.insert() : out.update();
            if (!ok) {
                summary.failures++;
                gs.error('GABAY ProgramStats: could not write row for program ' + p + ': ' + (out.getLastErrorMessage() || 'no message'));
            } else {
                savedIds.push(String(ok));
                if (isNew) summary.created++;
                else summary.updated++;
            }
        }
        // Only today's rows are "latest" (dashboards read is_latest=true). Skipped if any write failed,
        // so a bad run never leaves a program without a latest row.
        if (!dryRun && !summary.failures) {
            var old = new GlideRecord(this.P + 'program_stat');
            old.addQuery('is_latest', true);
            if (savedIds.length) old.addQuery('sys_id', 'NOT IN', savedIds.join(','));
            old.setValue('is_latest', false);
            old.updateMultiple();
            if (savedIds.length) {
                var published = new GlideRecord(this.P + 'program_stat');
                published.addQuery('sys_id', 'IN', savedIds.join(','));
                published.setValue('is_latest', true);
                published.updateMultiple();
            }
        }
        gs.info('GABAY ProgramStats ' + statDate + (dryRun ? ' (dry run)' : '') + ': ' + summary.programs +
            ' programs, created ' + summary.created + ', updated ' + summary.updated + ', failures ' + summary.failures);
        return summary;
    },

    // Rebuilds past Program Stats rows from the weekly Risk Snapshots, so the dashboard shows a trend
    // before the nightly job has run for weeks. One row per program for each day that has snapshots in
    // the last `weeks` weeks (today excluded: the nightly job owns today's row).
    // Counts only, like run(): active students, risk levels, not scored, declining, and cases opened in
    // the 7 days up to that day. Everything else stays empty, because the past state of cases and
    // referrals cannot be rebuilt honestly. Count only students represented in the term snapshots.
    // Never overwrites a row the nightly job wrote; re-running updates its own rows (no duplicates).
    backfillFromSnapshots: function (weeks, options) {
        options = options || {};
        var dryRun = !!options.dryRun;
        var engine = new x_2252533_gabay.RiskScoringEngine(options.term);
        var term = engine.term;
        var today = this._today();
        var since = engine._addDays(today, -7 * (weeks || 8));

        // Days that have snapshots, oldest first
        var days = [];
        var seenDay = {};
        var d = new GlideRecord(this.P + 'risk_snapshot');
        d.addQuery('term', term);
        d.addQuery('computed_on', '>=', engine.utcRangeFor(since)[0]);
        d.orderBy('computed_on');
        d.query();
        while (d.next()) {
            var day = engine.localDay(d.getValue('computed_on'));
            if (day < today && !seenDay[day]) {
                seenDay[day] = true;
                days.push(day);
            }
        }

        var keep = ['active_students', 'risk_high', 'risk_medium', 'risk_low', 'not_scored', 'declining', 'cases_opened_7d'];
        var summary = { dryRun: dryRun, days: days, created: 0, updated: 0, skipped: 0, failures: 0, rows: [] };
        for (var i = 0; i < days.length; i++) {
            var statDate = days[i];
            var dayEnd = engine.utcRangeFor(statDate)[1];
            var stats = {};

            // Each student's newest snapshot on or before that day
            var seen = {};
            var snap = new GlideRecord(this.P + 'risk_snapshot');
            snap.addQuery('term', term);
            snap.addQuery('computed_on', '<=', dayEnd);
            snap.orderByDesc('computed_on');
            snap.query();
            while (snap.next()) {
                var st = snap.getValue('student');
                if (seen[st]) continue;
                seen[st] = true;
                var r = this._row(stats, snap.getValue('program_at_scan') || '(historical program unavailable)');
                r.active_students++;
                var level = snap.getValue('risk_level');
                if (level === 'high') r.risk_high++;
                else if (level === 'medium') r.risk_medium++;
                else if (level === 'low') r.risk_low++;
                else r.not_scored++;
                if (snap.getValue('trend') === 'declining') r.declining++;
            }

            // Cases opened in the 7 Manila days up to and including that day
            var c = new GlideRecord(this.P + 'at_risk_case');
            c.addQuery('term', term);
            c.addQuery('sys_created_on', '>=', engine.utcRangeFor(engine._addDays(statDate, -6))[0]);
            c.addQuery('sys_created_on', '<=', dayEnd);
            c.query();
            while (c.next()) this._row(stats, c.getValue('program_at_open') || '(historical program unavailable)').cases_opened_7d++;

            for (var p in stats) {
                stats[p].stat_date = statDate;
                summary.rows.push(stats[p]);
                if (dryRun) continue;
                var out = new GlideRecord(this.P + 'program_stat');
                out.addQuery('stat_date', statDate);
                out.addQuery('program', p);
                out.addQuery('term', term);
                out.setLimit(1);
                out.query();
                var isNew = !out.next();
                if (!isNew && out.getValue('from_snapshots') !== '1') {
                    summary.skipped++; // the nightly job wrote this row: leave it alone
                    continue;
                }
                if (isNew) out.initialize();
                out.setValue('stat_date', statDate);
                out.setValue('program', p);
                out.setValue('term', term);
                out.setValue('computed_on', new GlideDateTime().getValue());
                out.setValue('is_latest', false);
                out.setValue('from_snapshots', true);
                for (var k = 0; k < keep.length; k++) out.setValue(keep[k], stats[p][keep[k]]);
                var ok = isNew ? out.insert() : out.update();
                if (!ok) {
                    summary.failures++;
                    gs.error('GABAY ProgramStats backfill: could not write ' + statDate + ' / ' + p);
                } else if (isNew) summary.created++;
                else summary.updated++;
            }
        }
        gs.info('GABAY ProgramStats backfill' + (dryRun ? ' (dry run)' : '') + ': ' + days.length + ' days, created ' +
            summary.created + ', updated ' + summary.updated + ', skipped ' + summary.skipped + ', failures ' + summary.failures);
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
                median_review_days_all: null,
                referrals_open: 0, referrals_overdue: 0, check_ins_due: 0, awaiting_first_contact: 0,
                median_first_contact_hours: null, support_delivered: 0, closed_without_support: 0,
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
