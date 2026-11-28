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
var problems = 0;
// Count rows matching a query (used before and after each delete, so the report reflects the database).
function count(table, apply) {
    var ga = new GlideAggregate(P + table);
    apply(ga);
    ga.addAggregate('COUNT');
    ga.query();
    return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
}
function deleteWhere(label, table, apply) {
    var before = count(table, apply);
    if (before) {
        var gr = new GlideRecord(P + table);
        apply(gr);
        gr.query();
        gr.deleteMultiple();
    }
    var after = count(table, apply);
    if (after) problems++;
    gs.info((after ? 'PROBLEM: ' : '') + 'deleted ' + (before - after) + ' of ' + before + ' ' + label +
        (after ? ' (' + after + ' still there)' : ''));
}

var cases = ids('at_risk_case');
var inCases = function (q) { q.addQuery('at_risk_case', 'IN', cases.join(',')); };
if (cases.length) {
    deleteWhere('ai_log', 'ai_log', inCases);
    deleteWhere('case_note', 'case_note', inCases);
    deleteWhere('referral', 'referral', inCases);
}
deleteWhere('at_risk_case', 'at_risk_case', function (q) { q.addQuery('sys_id', 'ISNOTEMPTY'); });

deleteWhere('risk_snapshot dated ' + today + ' (Manila)', 'risk_snapshot', function (q) {
    q.addQuery('computed_on', '>=', range[0]);
    q.addQuery('computed_on', '<=', range[1]);
});

var left = new GlideAggregate(P + 'risk_snapshot');
left.addAggregate('COUNT');
left.query();
gs.info('kept ' + (left.next() ? left.getAggregate('COUNT') : 0) + ' older risk_snapshot (history)');
gs.info(problems ? problems + ' PROBLEM(S): reset incomplete' : 'RESET OK');
