// Phase 7d check: referral note signature and adviser-name redaction. READ-ONLY: no Gemini call, no writes.
// Run in the GABAY scope:
//   now-sdk exec --file scripts/test-referral-signature.js --auth pdi
//
// 1. _redact removes the adviser's name, user name and email from the adviser comment (what Gemini gets).
// 2. _sign drops a model-written sign-off and adds the real adviser name (added locally, after the draft).
// 3. No AI Log row for a referral note contains any adviser's name, user name or email in its redacted input.

var P = 'x_2252533_gabay_';
var ai = new x_2252533_gabay.GabayAI();
var pass = 0, fail = 0;
function check(label, ok, detail) {
    if (ok) pass++; else fail++;
    gs.info((ok ? 'PASS ' : 'FAIL ') + label + (detail ? ' -> ' + detail : ''));
}

var r = new GlideRecord(P + 'referral');
r.addNotNullQuery('at_risk_case.assigned_to');
r.setLimit(1);
r.query();
if (!r.next()) {
    gs.info('No referral with an assigned adviser found. Confirm a case and select a service first.');
} else {
    var c = r.at_risk_case.getRefRecord();
    var adviser = c.assigned_to.getRefRecord();
    var name = adviser.getValue('name');
    gs.info('Using referral ' + r.getValue('number') + ' (case ' + c.getValue('number') + ')');

    // 1. Redaction of the adviser comment
    var comment = 'Spoke with the student on Monday. Please call me, ' + name + ' (' + adviser.getValue('email') +
        ', ' + adviser.getValue('user_name') + '). - ' + adviser.getValue('first_name');
    var red = ai._redact(comment, c);
    var leaks = [name, adviser.getValue('first_name'), adviser.getValue('last_name'), adviser.getValue('email'), adviser.getValue('user_name')]
        .filter(function (v) { return v && red.toLowerCase().indexOf(v.toLowerCase()) >= 0; });
    check('adviser name, email and user name removed from the comment', leaks.length === 0, red);
    check('ordinary words kept', red.indexOf('Spoke with the student on Monday') === 0);

    // 2. Signature
    var draft = 'Good day. I am referring a student for tutoring support. Attendance is 62%.\n\nThank you.\n\nSincerely,\n[Adviser Name]';
    var signed = ai._sign(draft, r);
    gs.info('Signed note:\n' + signed);
    check('placeholder and "Sincerely," removed', signed.indexOf('[Adviser Name]') < 0 && signed.indexOf('Sincerely') < 0);
    check('"Thank you." kept', signed.indexOf('Thank you.') >= 0);
    check('ends with the real adviser name', signed.indexOf('\n\n' + name + '\n') > 0);
    check('draft without a sign-off is signed once', ai._sign('Please schedule a session. Thank you.', r).split(name).length === 2);
}

// 3. AI Log: no adviser identity in any referral-note input
var advisers = [];
var u = new GlideRecord('sys_user_has_role');
u.addQuery('role.name', 'x_2252533_gabay.adviser');
u.query();
while (u.next()) {
    var usr = u.user.getRefRecord();
    if (usr.isValidRecord()) advisers.push(usr.getValue('name'), usr.getValue('email'), usr.getValue('user_name'));
}
var logs = new GlideRecord(P + 'ai_log');
logs.addQuery('feature', 'referral_note');
logs.query();
var n = 0, bad = 0;
while (logs.next()) {
    n++;
    var input = (logs.getValue('redacted_input') || '').toLowerCase();
    for (var i = 0; i < advisers.length; i++) {
        if (advisers[i] && input.indexOf(advisers[i].toLowerCase()) >= 0) {
            bad++;
            gs.info('  log ' + logs.getUniqueValue() + ' contains an adviser identifier');
            break;
        }
    }
}
check('no adviser identity in ' + n + ' referral-note AI Log input(s)', bad === 0);
gs.info('Done: ' + pass + ' passed, ' + fail + ' failed.');
