// READ-ONLY. Scores every active student as of one fixed day (dry run: writes nothing) and lists the
// students with an open At-Risk Case. Used to prove the uploaded data gives the same result as the seed.
//   node scripts/score-snapshot.mjs --as-of 2026-11-28 --out docs/samples/before-wipe.txt
var AS_OF = (typeof GABAY_AS_OF === 'string') ? GABAY_AS_OF : '';
(function () {
    var engine = new x_2252533_gabay.RiskScoringEngine();
    var r = engine.runScan({ asOf: AS_OF || engine.today(), dryRun: true });
    r.results.sort(function (a, b) { return a.student_id < b.student_id ? -1 : 1; });
    gs.info('ASOF|' + r.asOf + '|students ' + r.students + '|high ' + r.high + '|medium ' + r.medium + '|low ' + r.low);
    for (var i = 0; i < r.results.length; i++) {
        var x = r.results[i];
        gs.info('SCORE|' + x.student_id + '|' + x.level + '|' + x.score + '|' + x.attendance_rate + '|' + x.avg_score_pct + '|' +
            x.missed_submissions + '|' + x.trend);
    }
    var c = new GlideRecord('x_2252533_gabay_at_risk_case');
    c.addQuery('active', true);
    c.query();
    var open = [];
    while (c.next()) open.push(c.student.student_id + '|' + c.getValue('risk_level') + '|' + c.getValue('risk_score') + '|' + c.getValue('ai_status'));
    open.sort();
    gs.info('OPENCASES|' + open.length);
    for (var j = 0; j < open.length; j++) gs.info('OPENCASE|' + open[j]);
})();
