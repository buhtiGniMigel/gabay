// Phase 6 step 1 smoke test on ONE non-demo case (student GBY-0052, medium risk). Run in the GABAY scope:
//   now-sdk exec --file scripts/smoke-lifecycle.js --auth pdi
// Part A (should change nothing): rules that must block bad saves.
//   A1 dismiss without a reason            -> blocked
//   A2 confirm without a selected service  -> blocked
//   A3 create a referral on an unconfirmed case -> blocked
// Part B (changes the case): confirm with Peer Tutoring and an adviser comment that contains the
//   student's real (fake) name and ID, so the redaction can be checked in the AI Log afterwards.
// The flow and the AI note run in the background; check them with scripts/smoke-lifecycle-check.js.
// Undo afterwards with: node scripts/reset-demo.mjs --student GBY-0052  (then Run risk scan now)

var P = 'x_2252533_gabay_';
var STUDENT_ID = 'GBY-0052';

function loadCase() {
    var c = new GlideRecord(P + 'at_risk_case');
    c.addQuery('student.student_id', STUDENT_ID);
    c.addQuery('active', true);
    c.setLimit(1);
    c.query();
    return c.next() ? c : null;
}
function fresh(c) { var g = new GlideRecord(P + 'at_risk_case'); g.get(c.getUniqueValue()); return g; }
function show(label, c) {
    gs.info(label + ': decision=' + (c.getValue('adviser_decision') || '(none)') + ' state=' + c.getDisplayValue('state') +
        ' selected_service=' + (c.selected_service.getDisplayValue() || '(none)'));
}

var c = loadCase();
if (!c) {
    gs.info('ABORT: no open case for ' + STUDENT_ID);
} else if (c.getValue('adviser_decision')) {
    gs.info('ABORT: case ' + c.getValue('number') + ' already has a decision (' + c.getValue('adviser_decision') +
        '). Reset it first: node scripts/reset-demo.mjs --student ' + STUDENT_ID + ', then Run risk scan now.');
} else {
    gs.info('Case ' + c.getValue('number') + ' for ' + STUDENT_ID);
    show('Start', c);

    // A1
    c.setValue('adviser_decision', 'dismissed');
    c.setValue('dismissal_reason', '');
    c.update();
    var a1 = fresh(c);
    gs.info('A1 dismiss without reason: ' + (a1.getValue('adviser_decision') ? 'FAIL (saved)' : 'PASS (blocked)'));

    // A2
    c = fresh(c);
    c.setValue('adviser_decision', 'confirmed');
    c.update();
    var a2 = fresh(c);
    gs.info('A2 confirm without service: ' + (a2.getValue('adviser_decision') ? 'FAIL (saved)' : 'PASS (blocked)'));

    // A3
    var svc = new GlideRecord(P + 'support_svc');
    svc.get('name', 'Peer Tutoring');
    var r = new GlideRecord(P + 'referral');
    r.initialize();
    r.setValue('at_risk_case', c.getUniqueValue());
    r.setValue('service', svc.getUniqueValue());
    r.setValue('short_description', 'SMOKE should be blocked');
    var rid = r.insert();
    gs.info('A3 referral on unconfirmed case: ' + (rid ? 'FAIL (created ' + rid + ')' : 'PASS (blocked)'));

    // B
    var user = c.student.user.getRefRecord();
    c = fresh(c);
    c.setValue('selected_service', svc.getUniqueValue());
    c.setValue('adviser_comment', user.getValue('first_name') + ' (' + STUDENT_ID + ') says the evening shift at work ' +
        'clashes with lab classes; ' + user.getValue('name') + ' agreed to try tutoring.');
    c.setValue('adviser_decision', 'confirmed');
    var ok = c.update();
    var b = fresh(c);
    show('B  confirm with Peer Tutoring (' + (ok ? 'saved' : 'NOT saved') + ')', b);
    gs.info('B  expected: decision=confirmed, state=Work in Progress. The flow creates the referral in the background.');
}
