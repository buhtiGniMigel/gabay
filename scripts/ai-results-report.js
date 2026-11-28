// READ-ONLY report of AI processing across all open cases. Changes nothing.
// Run in the GABAY scope:  now-sdk exec --file scripts/ai-results-report.js --auth pdi

var P = 'x_2252533_gabay_';

function logs(caseId) {
    var out = { success: 0, error: 0, fallback: 0, lastModel: '', lastStatus: '', lastLatency: '', firstLine: '' };
    var l = new GlideRecord(P + 'ai_log');
    l.addQuery('at_risk_case', caseId);
    l.orderBy('sys_created_on');
    l.query();
    while (l.next()) {
        out[l.getValue('status')] = (out[l.getValue('status')] || 0) + 1;
        out.lastModel = l.getValue('model');
        out.lastStatus = l.getValue('status');
        out.lastLatency = l.getValue('latency_ms');
        out.firstLine = (l.getValue('output') || '').split('\n')[0].substring(0, 120);
    }
    return out;
}

var counts = {}, noConsent = [], problems = 0;
var c = new GlideRecord(P + 'at_risk_case');
c.addQuery('active', true);
c.orderBy('number');
c.query();
while (c.next()) {
    var st = c.getValue('ai_status');
    counts[st] = (counts[st] || 0) + 1;
    var consent = c.student.ai_consent.toString() === 'true' || c.student.ai_consent.toString() === '1';
    var L = logs(c.getUniqueValue());
    gs.info('CASE|' + c.getValue('number') + '|' + c.student.student_id + '|consent=' + consent + '|ai_status=' + st +
        '|logs success=' + L.success + ' error=' + L.error + ' fallback=' + L.fallback +
        '|last=' + L.lastStatus + ' ' + L.lastModel + ' ' + L.lastLatency + 'ms' +
        (st !== 'generated' ? '|' + L.firstLine : ''));
    if (!consent) {
        var ok = st === 'fallback' && L.success === 0 && L.error === 0 && L.lastModel === 'rule-based template';
        if (!ok) problems++;
        noConsent.push(c.student.student_id + (ok ? ' OK' : ' PROBLEM'));
    }
}
// Students without consent, whether or not they have a case
var s = new GlideRecord(P + 'student');
s.addQuery('ai_consent', false);
s.orderBy('student_id');
s.query();
var all = [];
while (s.next()) all.push(s.getValue('student_id'));

gs.info('AI STATUS of open cases: ' + JSON.stringify(counts));
gs.info('No-consent students (' + all.length + '): ' + all.join(', '));
gs.info('No-consent students with an open case (' + noConsent.length + '): ' + noConsent.join(', '));
gs.info(problems ? problems + ' CONSENT PROBLEM(S)' : 'CONSENT CHECK OK: template only, no API call logged');
