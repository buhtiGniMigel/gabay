// Read-only check: the program head can read Program Stats and NO other GABAY table; an adviser
// cannot read Program Stats. Changes no records; restores the original user at the end.
// Run in GLOBAL scope (impersonation is not available in scoped scripts):
//   now-sdk exec --file scripts/test-program-head-access.js --scope global --auth pdi

var P = 'x_2252533_gabay_';
var TABLES = ['student', 'enrollment', 'attendance', 'assessment', 'risk_snapshot', 'risk_rule', 'support_svc',
    'at_risk_case', 'referral', 'case_note', 'ai_prompt', 'ai_log', 'program_stat'];
var EXPECT = {
    'gabay.program.head': { program_stat: 'some' }, // every other table: 0
    'gabay.adviser.a': { program_stat: 0 },
};

function countSecure(table) {
    var gr = new GlideRecordSecure(P + table);
    gr.query();
    var n = 0;
    while (gr.next()) n++;
    return n;
}

var session = gs.getSession();
var original = gs.getUserID();
var failures = 0;
try {
    for (var userName in EXPECT) {
        var u = new GlideRecord('sys_user');
        if (!u.get('user_name', userName)) { gs.info('MISSING user ' + userName); failures++; continue; }
        session.impersonate(u.getUniqueValue());
        for (var i = 0; i < TABLES.length; i++) {
            var t = TABLES[i];
            if (userName !== 'gabay.program.head' && !(t in EXPECT[userName])) continue;
            var n = countSecure(t);
            var want = (t in EXPECT[userName]) ? EXPECT[userName][t] : 0;
            var ok = want === 'some' ? n > 0 : n === want;
            if (!ok) failures++;
            gs.info(userName + ' reads ' + t + ': ' + n + ' (expected ' + want + ') ' + (ok ? 'PASS' : 'FAIL'));
        }
        // Program head may not change stats
        if (userName === 'gabay.program.head') {
            var w = new GlideRecordSecure(P + 'program_stat');
            w.setLimit(1);
            w.query();
            var canWrite = w.next() ? w.canWrite() : false;
            var canCreate = new GlideRecordSecure(P + 'program_stat').canCreate();
            var ok2 = !canWrite && !canCreate;
            if (!ok2) failures++;
            gs.info(userName + ' write/create program_stat: write=' + canWrite + ' create=' + canCreate + ' ' + (ok2 ? 'PASS' : 'FAIL'));
        }
    }
} finally {
    session.impersonate(original);
}
gs.info(failures ? 'RESULT: ' + failures + ' FAIL(s)' : 'RESULT: all PASS');
