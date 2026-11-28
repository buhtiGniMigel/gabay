// One-time fix for existing At-Risk Cases (the risk scan now sets both on every case it touches):
//   - Priority from risk: high with score 90+ = 1 Critical, other high = 2 High, medium = 3 Moderate, low = 4 Low
//   - Risk score copied from the case's latest snapshot (used by the default list sort)
// Only changes cases where a value differs. Run in the GABAY scope:
//   now-sdk exec --file scripts/fix-case-priority.js --auth pdi

var P = 'x_2252533_gabay_';
var engine = new x_2252533_gabay.RiskScoringEngine();
var changed = 0, same = 0, failed = 0;
var c = new GlideRecord(P + 'at_risk_case');
c.orderBy('number');
c.query();
while (c.next()) {
    var score = c.latest_snapshot.nil() ? 0 : parseInt(c.latest_snapshot.risk_score, 10) || 0;
    var want = engine.priorityFor(c.getValue('risk_level'), score);
    if (c.getValue('priority') === want && parseInt(c.getValue('risk_score'), 10) === score) { same++; continue; }
    c.setValue('priority', want);
    c.setValue('risk_score', score);
    if (c.update()) changed++; else { failed++; gs.info('FAILED ' + c.getValue('number') + ': ' + (c.getLastErrorMessage() || '')); }
}
// Report from the database, in the new default order
var r = new GlideRecord(P + 'at_risk_case');
r.addEncodedQuery('active=true^ORDERBYpriority^ORDERBYDESCrisk_score');
r.setLimit(8);
r.query();
gs.info('Top of the default sort:');
while (r.next()) gs.info('  ' + r.getDisplayValue('priority') + ' | score ' + r.getValue('risk_score') + ' | ' + r.getValue('number') + ' ' + r.student.student_id);
var ga = new GlideAggregate(P + 'at_risk_case');
ga.addQuery('risk_score', '');
ga.addAggregate('COUNT');
ga.query();
gs.info('cases without a risk score: ' + (ga.next() ? ga.getAggregate('COUNT') : 0));
gs.info('changed ' + changed + ', already right ' + same + ', failed ' + failed);
