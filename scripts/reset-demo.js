// DEMO RESET. Deletes ALL At-Risk Cases (with their referrals, case notes and AI logs) and
// TODAY's Risk Snapshots. Earlier snapshots (the weekly history) are kept.
// Afterwards, "Run risk scan now" recreates today's snapshots and the cases, live.
// Preview first with scripts/reset-demo-preview.js (read-only, same queries).
// Run in the GABAY scope:  now-sdk exec --file scripts/reset-demo.js --auth pdi
// "Today" is the Asia/Manila calendar day, taken from the risk engine so both always agree.

var P = 'x_2252533_gabay_';
var engine = new x_2252533_gabay.RiskScoringEngine();
var today = engine.today();
var range = engine.utcRangeFor(today);

function ids(table, field, op, value) {
    var out = [];
    var gr = new GlideRecord(P + table);
    if (field) gr.addQuery(field, op, value);
    gr.query();
    while (gr.next()) out.push(gr.getUniqueValue());
    return out;
}
function deleteIn(table, field, list) {
    if (!list.length) return 0;
    var gr = new GlideRecord(P + table);
    gr.addQuery(field, 'IN', list.join(','));
    gr.query();
    var n = gr.getRowCount();
    gr.deleteMultiple();
    return n;
}

var cases = ids('at_risk_case');
gs.info('deleted ' + deleteIn('ai_log', 'at_risk_case', cases) + ' ai_log');
gs.info('deleted ' + deleteIn('case_note', 'at_risk_case', cases) + ' case_note');
gs.info('deleted ' + deleteIn('referral', 'at_risk_case', cases) + ' referral');
gs.info('deleted ' + deleteIn('at_risk_case', 'sys_id', cases) + ' at_risk_case');

var snaps = new GlideRecord(P + 'risk_snapshot');
snaps.addQuery('computed_on', '>=', range[0]);
snaps.addQuery('computed_on', '<=', range[1]);
snaps.query();
var nSnap = snaps.getRowCount();
snaps.deleteMultiple();
gs.info('deleted ' + nSnap + ' risk_snapshot dated ' + today + ' (Manila)');

var left = new GlideAggregate(P + 'risk_snapshot');
left.addAggregate('COUNT');
left.query();
gs.info('kept ' + (left.next() ? left.getAggregate('COUNT') : 0) + ' older risk_snapshot (history)');
