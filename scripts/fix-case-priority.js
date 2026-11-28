// One-time fix: set Priority on existing At-Risk Cases from their risk (same rule the scan now uses):
// high with score 90+ = 1 Critical, other high = 2 High, medium = 3 Moderate, low = 4 Low.
// Only changes cases whose priority differs. Run in the GABAY scope:
//   now-sdk exec --file scripts/fix-case-priority.js --auth pdi

var P = 'x_2252533_gabay_';
var engine = new x_2252533_gabay.RiskScoringEngine();
var changed = 0, same = 0, failed = 0, byPriority = {};
var c = new GlideRecord(P + 'at_risk_case');
c.orderBy('number');
c.query();
while (c.next()) {
    var score = c.latest_snapshot.nil() ? 0 : parseInt(c.latest_snapshot.risk_score, 10) || 0;
    var want = engine.priorityFor(c.getValue('risk_level'), score);
    if (c.getValue('priority') === want) { same++; } else {
        c.setValue('priority', want);
        if (c.update()) changed++; else { failed++; gs.info('FAILED ' + c.getValue('number') + ': ' + (c.getLastErrorMessage() || '')); }
    }
}
// Report from the database, not from the attempt
var ga = new GlideAggregate(P + 'at_risk_case');
ga.addAggregate('COUNT');
ga.groupBy('priority');
ga.groupBy('risk_level');
ga.query();
while (ga.next()) gs.info('  ' + ga.getDisplayValue('priority') + ' / risk ' + ga.getValue('risk_level') + ': ' + ga.getAggregate('COUNT'));
gs.info('changed ' + changed + ', already right ' + same + ', failed ' + failed);
