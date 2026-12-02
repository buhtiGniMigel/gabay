// Phase 6 step 2 test driver. Changes test data only; deletes nothing. Run in the GABAY scope with a
// stage variable via stdin (see the stages below), for example:
//   (echo var STAGE='send'; type scripts\test-step2.js) | npx now-sdk exec --auth pdi
// Stages:
//   send     - send GBY-0052's referral to the counselor (notification 2; starts the follow-up flow)
//   resolve  - set that referral's outcome to Resolved (notification 4; flow ends at its next check)
//   requeue  - set GBY-0038's case AI status back to Pending so the worker regenerates it (1 Gemini call;
//              notification 1 when it changes to Generated)

var STAGE_NAME = (typeof STAGE === 'string') ? STAGE : '';
var P = 'x_2252533_gabay_';

function caseOf(studentId) {
    var c = new GlideRecord(P + 'at_risk_case');
    c.addQuery('student.student_id', studentId);
    c.addQuery('student.user.email', 'ENDSWITH', '@example.com');
    c.addQuery('active', true);
    c.orderByDesc('sys_created_on');
    c.setLimit(1);
    c.query();
    return c.next() ? c : null;
}
function referralOf(c) {
    var r = new GlideRecord(P + 'referral');
    r.addQuery('at_risk_case', c.getUniqueValue());
    r.orderByDesc('sys_created_on');
    r.setLimit(1);
    r.query();
    return r.next() ? r : null;
}

if (STAGE_NAME === 'send' || STAGE_NAME === 'resolve') {
    var c = caseOf('GBY-0052');
    var r = c ? referralOf(c) : null;
    if (!r) gs.info('ABORT: no referral for GBY-0052');
    else if (STAGE_NAME === 'send') {
        var res = new x_2252533_gabay.GabayLifecycle().sendToCounselor(r);
        r.get(r.getUniqueValue());
        gs.info('send: ' + res.ok + ' - ' + res.message + ' | sent_on=' + r.getValue('sent_on') + ' due_date=' + r.getValue('due_date') +
            ' (followup_minutes=' + gs.getProperty('x_2252533_gabay.followup_minutes') + ')');
    } else if (!r.getValue('sent_on')) {
        gs.info('ABORT: send the test referral before resolving it.');
    } else {
        r.setValue('first_contact_on', r.getValue('first_contact_on') || r.getValue('sent_on'));
        r.setValue('intervention_delivered_on', new GlideDateTime().getValue());
        r.setValue('intervention_summary', 'TEST: first tutoring session held.');
        r.setValue('resolution_basis', 'support_delivered');
        r.setValue('outcome', 'resolved');
        r.setValue('outcome_notes', 'TEST: first tutoring session held.');
        var ok = r.update();
        r.get(r.getUniqueValue());
        var cc = new GlideRecord(P + 'at_risk_case'); cc.get(r.getValue('at_risk_case'));
        gs.info('resolve: ' + (ok ? 'saved' : 'NOT saved') + ' | referral ' + r.getValue('number') + ' state=' + r.getDisplayValue('state') +
            ' active=' + r.getValue('active') + ' | case ' + cc.getValue('number') + ' state=' + cc.getDisplayValue('state'));
    }
} else if (STAGE_NAME === 'requeue') {
    var c2 = caseOf('GBY-0038');
    if (!c2) gs.info('ABORT: no open case for GBY-0038');
    else {
        c2.setValue('ai_status', 'pending');
        gs.info('requeue ' + c2.getValue('number') + ': ' + (c2.update() ? 'ai_status=pending (the worker regenerates it within ~2 minutes)' : 'NOT saved'));
    }
} else {
    gs.info('Set STAGE to send, resolve or requeue.');
}
