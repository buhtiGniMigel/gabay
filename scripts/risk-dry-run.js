// DRY RUN of the risk scan as of today. Writes nothing (no snapshots, no cases).
// Run in the GABAY scope:  now-sdk exec --file scripts/risk-dry-run.js --auth pdi
// Prints one line per student so results can be compared with the seed patterns.

var eng = new x_2252533_gabay.RiskScoringEngine();
for (var i = 0; i < eng.rules.length; i++) {
    var r = eng.rules[i];
    gs.info('RULE ' + r.name + ': ' + r.indicator + ' ' + r.operator + ' ' + r.threshold + ' -> +' + r.weight);
}
var s = eng.runScan({ dryRun: true });
gs.info('SUMMARY asOf=' + s.asOf + ' students=' + s.students + ' high=' + s.high + ' medium=' + s.medium + ' low=' + s.low);
s.results.sort(function (a, b) { return a.student_id < b.student_id ? -1 : 1; });
for (var j = 0; j < s.results.length; j++) {
    var x = s.results[j];
    gs.info('R|' + x.student_id + '|' + x.level + '|' + x.score + '|' + x.attendance_rate + '|' + x.avg_score_pct +
        '|' + x.missed_submissions + '|' + x.trend);
}
