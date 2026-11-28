// Run the nightly program stats now (same as the "GABAY - Nightly program stats" job) and print the rows.
// Writes or updates today's Program Stats rows only. Safe to re-run (same day = update, no duplicates).
// Run in the GABAY scope:
//   now-sdk exec --file scripts/run-program-stats.js --auth pdi

var r = new ProgramStats().run();
gs.info('Stats date ' + r.statDate + ': ' + r.programs + ' programs, created ' + r.created +
    ', updated ' + r.updated + ', failures ' + r.failures);
for (var i = 0; i < r.rows.length; i++) {
    var x = r.rows[i];
    gs.info(x.program + ' | students ' + x.active_students + ' (high ' + x.risk_high + ', medium ' + x.risk_medium +
        ', low ' + x.risk_low + ', not scored ' + x.not_scored + ', declining ' + x.declining + ')' +
        ' | cases open ' + x.cases_open + ', awaiting review ' + x.cases_awaiting_review + ', needs info ' + x.cases_needs_info +
        ', opened 7d ' + x.cases_opened_7d + ', confirmed ' + x.cases_confirmed + ', dismissed ' + x.cases_dismissed +
        ', reviewed ' + x.cases_reviewed + ' (median ' + (x.median_review_days === null ? '-' : x.median_review_days) + ' days)' +
        ' | referrals open ' + x.referrals_open + ', overdue ' + x.referrals_overdue +
        ', resolved ' + x.outcome_resolved + ', ongoing ' + x.outcome_ongoing + ', declined ' + x.outcome_declined +
        ', no show ' + x.outcome_no_show);
}

// Cross-check: totals must match the source tables.
function count(table, q) {
    var ga = new GlideAggregate('x_2252533_gabay_' + table);
    if (q) ga.addEncodedQuery(q);
    ga.addAggregate('COUNT');
    ga.query();
    return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
}
var sum = { active_students: 0, cases_open: 0, referrals_open: 0 };
for (var j = 0; j < r.rows.length; j++) for (var k in sum) sum[k] += r.rows[j][k];
var src = {
    active_students: count('student', 'active=true'),
    cases_open: count('at_risk_case', 'active=true'),
    referrals_open: count('referral', 'active=true^sent_onISNOTEMPTY'),
};
for (var f in sum) gs.info('check ' + f + ': stats ' + sum[f] + ' vs source ' + src[f] + ' -> ' + (sum[f] === src[f] ? 'PASS' : 'FAIL'));

var rows = new GlideAggregate('x_2252533_gabay_program_stat');
rows.addQuery('stat_date', r.statDate);
rows.addAggregate('COUNT');
rows.query();
var n = rows.next() ? parseInt(rows.getAggregate('COUNT'), 10) : 0;
gs.info('check one row per program for ' + r.statDate + ': ' + n + ' rows vs ' + r.programs + ' programs -> ' + (n === r.programs ? 'PASS' : 'FAIL'));

// Phase 7b: exactly one "latest" row per program, all dated today (dashboards read is_latest=true).
var latest = new GlideAggregate('x_2252533_gabay_program_stat');
latest.addQuery('is_latest', true);
latest.groupBy('stat_date');
latest.addAggregate('COUNT');
latest.query();
var latestDates = [];
while (latest.next()) latestDates.push(latest.getValue('stat_date') + ' x' + latest.getAggregate('COUNT'));
gs.info('check latest rows: ' + latestDates.join(', ') + ' -> ' +
    (latestDates.length === 1 && latestDates[0] === r.statDate + ' x' + r.programs ? 'PASS' : 'FAIL'));
