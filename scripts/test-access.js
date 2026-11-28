// Read-only access test. Impersonates each test user and counts what they can see.
// Run in GLOBAL scope (impersonation is not available in scoped scripts):
//   now-sdk exec --file scripts/test-access.js --scope global --auth pdi
// It changes no records. It restores the original user at the end.
//
// Counts use GlideRecordSecure, so they test the ACLs. (Query business rules skip non-interactive
// sessions like this one by design; check them by impersonating in the UI.)
// Each line ends with PASS or FAIL against the expected count.

var P = 'x_2252533_gabay_';
var TABLES = ['student', 'at_risk_case', 'referral', 'case_note', 'risk_rule', 'ai_log'];

// Expected visible rows per user, using only the TEST fixtures (other data would change counts).
var EXPECT = {
    'gabay.adviser.a':    { student: 1, at_risk_case: 1, referral: 1, case_note: 2 },
    'gabay.adviser.b':    { student: 1, at_risk_case: 0, referral: 0, case_note: 0 },
    'gabay.counselor':    { student: 1, at_risk_case: 0, referral: 1, case_note: 1 },
    'gabay.faculty':      { student: 0, at_risk_case: 0, referral: 0, case_note: 0 },
    'gabay.student.juan': { student: 0, at_risk_case: 0, referral: 0, case_note: 0 },
    'gabay.program.head': { student: 0, at_risk_case: 0, referral: 0, case_note: 0 },
    'gabay.admin':        { student: 2, at_risk_case: 1, referral: 1, case_note: 2 },
};

// Note: exec sessions are non-interactive, so the before-query business rules skip themselves
// here by design. These counts therefore test the ACLs; the query rules are checked in the UI.
function countSecure(table) {
    var gr = new GlideRecordSecure(P + table);
    gr.query();
    var n = 0;
    while (gr.next()) n++;
    return n;
}

// A field the user may not read comes back as null on GlideRecordSecure: treat that as "no".
function canDo(gr, field, op) {
    var el = gr.getElement(field);
    if (el === null || el === undefined) return false;
    return op === 'read' ? el.canRead() : el.canWrite();
}

var session = gs.getSession();
var original = gs.getUserID();
var failures = 0;

try {
    for (var userName in EXPECT) {
        var u = new GlideRecord('sys_user');
        if (!u.get('user_name', userName)) { gs.info('MISSING user ' + userName); failures++; continue; }
        session.impersonate(u.getUniqueValue());
        var line = [];
        for (var t = 0; t < TABLES.length; t++) {
            var table = TABLES[t];
            var got = countSecure(table);
            var exp = EXPECT[userName][table];
            var verdict = '';
            if (exp !== undefined) {
                verdict = got === exp ? '' : ' FAIL(expected ' + exp + ')';
                if (got !== exp) failures++;
            }
            line.push(table + '=' + got + verdict);
        }
        // Field-level check: counselor must not read ai_consent; adviser A must not write ai_summary
        if (userName === 'gabay.counselor' || userName === 'gabay.adviser.a') {
            var s = new GlideRecordSecure(P + 'student');
            s.addQuery('student_id', 'TEST-0001');
            s.query();
            if (s.next()) line.push('ai_consent.canRead=' + canDo(s, 'ai_consent', 'read'));
            var c = new GlideRecordSecure(P + 'at_risk_case');
            c.query();
            if (c.next()) {
                line.push('case.ai_summary.canWrite=' + canDo(c, 'ai_summary', 'write'));
                line.push('case.work_notes.canRead=' + canDo(c, 'work_notes', 'read'));
            }
            var r = new GlideRecordSecure(P + 'referral');
            r.query();
            if (r.next()) {
                line.push('referral.final_note.canWrite=' + canDo(r, 'final_note', 'write'));
                line.push('referral.outcome.canWrite=' + canDo(r, 'outcome', 'write'));
            }
        }
        gs.info(userName + ' (interactive=' + session.isInteractive() + '): ' + line.join(', '));
    }
} finally {
    session.impersonate(original);
}
gs.info(failures === 0 ? 'ALL ROW COUNTS PASS' : failures + ' ROW COUNT FAILURE(S)');
