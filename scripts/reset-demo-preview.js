// READ-ONLY preview of scripts/reset-demo.js. Changes nothing.
// Run in the GABAY scope:  now-sdk exec --file scripts/reset-demo-preview.js --auth pdi

var P = 'x_2252533_gabay_';
var engine = new x_2252533_gabay.RiskScoringEngine();
var today = engine.today(); // Asia/Manila calendar day

var caseIds = [];
var c = new GlideRecord(P + 'at_risk_case');
c.orderBy('number');
c.query();
gs.info('at_risk_case: ' + c.getRowCount() + ' would be deleted');
while (c.next()) {
    caseIds.push(c.getUniqueValue());
    gs.info('    ' + c.getValue('number') + '  ' + c.student.student_id + '  ' + c.getValue('risk_level') +
        '  ' + c.getValue('short_description'));
}

function countIn(table) {
    if (!caseIds.length) return 0;
    var ga = new GlideAggregate(P + table);
    ga.addQuery('at_risk_case', 'IN', caseIds.join(','));
    ga.addAggregate('COUNT');
    ga.query();
    return ga.next() ? ga.getAggregate('COUNT') : 0;
}
gs.info('referral: ' + countIn('referral') + ' would be deleted');
gs.info('case_note: ' + countIn('case_note') + ' would be deleted');
gs.info('ai_log: ' + countIn('ai_log') + ' would be deleted');

var byDay = new GlideAggregate(P + 'risk_snapshot');
byDay.addAggregate('COUNT');
byDay.groupBy('computed_on');
byDay.query();
var days = {};
while (byDay.next()) {
    var d = engine.localDay(byDay.getValue('computed_on'));
    days[d] = (days[d] || 0) + parseInt(byDay.getAggregate('COUNT'), 10);
}
for (var d2 in days) gs.info('risk_snapshot ' + d2 + ': ' + days[d2] + (d2 === today ? '  <- WOULD BE DELETED (today, Manila)' : '  (kept)'));
