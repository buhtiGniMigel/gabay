// Generate the AI summary for Juan's open case only (student GBY-0001), then print what was saved.
// Run in the GABAY scope:  now-sdk exec --file scripts/ai-generate-juan.js --auth pdi

var P = 'x_2252533_gabay_';
var c = new GlideRecord(P + 'at_risk_case');
c.addQuery('student.student_id', 'GBY-0001');
c.addQuery('active', true);
c.orderByDesc('sys_created_on');
c.setLimit(1);
c.query();
if (!c.next()) {
    gs.info('No open case for GBY-0001.');
} else {
    var r = new x_2252533_gabay.GabayAI().run('case_summary', c.getUniqueValue(), { force: true });
    gs.info('RESULT ' + c.getValue('number') + ': ' + r.status + ' - ' + r.message);
    c.get(c.getUniqueValue());
    gs.info('ai_status: ' + c.getValue('ai_status'));
    gs.info('ai_summary:\n' + c.getValue('ai_summary'));
    gs.info('ai_recommendations:\n' + c.getValue('ai_recommendations'));
    var l = new GlideRecord(P + 'ai_log');
    l.addQuery('at_risk_case', c.getUniqueValue());
    l.orderByDesc('sys_created_on');
    l.setLimit(1);
    l.query();
    if (l.next()) {
        gs.info('AI Log: status=' + l.getValue('status') + ' model=' + l.getValue('model') + ' latency_ms=' +
            l.getValue('latency_ms') + ' prompt_version=' + l.getValue('prompt_version'));
        gs.info('redacted_input sent:\n' + l.getValue('redacted_input'));
    }
}
