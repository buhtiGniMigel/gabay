// READ-ONLY follow-up to smoke-lifecycle.js: did the flow create the referral and did AI draft the note?
// Run in the GABAY scope (about a minute after the smoke test):
//   now-sdk exec --file scripts/smoke-lifecycle-check.js --auth pdi

var P = 'x_2252533_gabay_';
var STUDENT_ID = 'GBY-0052';

var c = new GlideRecord(P + 'at_risk_case');
c.addQuery('student.student_id', STUDENT_ID);
c.orderByDesc('sys_created_on');
c.setLimit(1);
c.query();
if (!c.next()) {
    gs.info('No case for ' + STUDENT_ID);
} else {
    gs.info('Case ' + c.getValue('number') + ': decision=' + c.getValue('adviser_decision') + ' state=' + c.getDisplayValue('state'));
    var r = new GlideRecord(P + 'referral');
    r.addQuery('at_risk_case', c.getUniqueValue());
    r.query();
    gs.info('Referrals on this case: ' + r.getRowCount() + ' (expected 1)');
    while (r.next()) {
        gs.info('  ' + r.getValue('number') + ' service=' + r.service.getDisplayValue() + ' assigned_to=' +
            r.assigned_to.getDisplayValue() + ' state=' + r.getDisplayValue('state') + ' ai_status=' + r.getValue('ai_status') +
            ' sent_on=' + (r.getValue('sent_on') || '(not sent)'));
        gs.info('  ai_draft_note:\n' + (r.getValue('ai_draft_note') || '(empty)'));
        gs.info('  final_note prefilled: ' + (r.getValue('final_note') ? 'yes' : 'no'));
    }
    var l = new GlideRecord(P + 'ai_log');
    l.addQuery('at_risk_case', c.getUniqueValue());
    l.addQuery('feature', 'referral_note');
    l.orderByDesc('sys_created_on');
    l.setLimit(1);
    l.query();
    if (l.next()) {
        var input = l.getValue('redacted_input') || '';
        var user = c.student.user.getRefRecord();
        var leaks = [];
        var probes = [STUDENT_ID, user.getValue('first_name'), user.getValue('last_name'), user.getValue('user_name')];
        for (var i = 0; i < probes.length; i++) if (probes[i] && input.toLowerCase().indexOf(probes[i].toLowerCase()) > -1) leaks.push(probes[i]);
        gs.info('AI Log referral_note: status=' + l.getValue('status') + ' model=' + l.getValue('model') + ' latency_ms=' +
            l.getValue('latency_ms'));
        gs.info('Redaction check: ' + (leaks.length ? 'FAIL, found ' + leaks.join(', ') : 'PASS (no name, user name or student ID in the input)'));
        var m = /"adviser_comment":"([^"]*)"/.exec(input);
        gs.info('Adviser comment as sent: ' + (m ? m[1] : '(not found)'));
    } else {
        gs.info('No referral_note AI Log yet (the async rule or the queue worker may still be running).');
    }
    var cs = new GlideRecord(P + 'ai_log');
    cs.addQuery('at_risk_case', c.getUniqueValue());
    cs.addQuery('feature', 'case_summary');
    cs.orderByDesc('sys_created_on');
    cs.setLimit(1);
    cs.query();
    if (cs.next()) gs.info('case_summary AI Log user_action: ' + (cs.getValue('user_action') || '(empty)') + ' (expected accepted or edited)');
}
