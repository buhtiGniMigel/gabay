// Phase 8: removes the old seeded student data, so every student comes from uploads.
// Use the wrapper (now-sdk exec cannot pass arguments to a script):
//   node scripts/wipe-seed.mjs             PREVIEW (read-only): what would be deleted and what is kept
//   node scripts/wipe-seed.mjs --confirm   delete
// Running this file directly is always a preview.
//
// DELETES: students with ID GBY-*, their user accounts gby.student.* and those users' role grants,
// their enrollments, attendance, assessments and risk snapshots, their At-Risk Cases with the cases'
// referrals, case notes and AI logs, and every Program Stats row (counts built from the seeded data).
// KEEPS: support services, risk rules, AI prompts, every gabay.* test user (Juan included) and their
// role grants, roles, groups, properties, flows, jobs, notifications, dashboards and portal pages.
// Global history (sys_audit, sys_email, flow executions) is not touched.

var CONFIRM = (typeof GABAY_CONFIRM === 'boolean') ? GABAY_CONFIRM : false;

(function main() {
    var P = 'x_2252533_gabay_';
    var problems = 0;

    function ids(table, query) {
        var out = [], g = new GlideRecord(table);
        g.addEncodedQuery(query);
        g.query();
        while (g.next()) out.push(g.getUniqueValue());
        return out;
    }
    function count(table, query) {
        var ga = new GlideAggregate(table);
        if (query) ga.addEncodedQuery(query);
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    }
    function inQ(field, list) { return field + 'IN' + (list.length ? list.join(',') : 'none'); }

    gs.info(CONFIRM ? '=== WIPE (deleting) ===' : '=== PREVIEW: nothing is deleted ===');

    // ---------- what will be deleted ----------
    var students = ids(P + 'student', 'student_idSTARTSWITHGBY-');
    var otherStudents = count(P + 'student', '') - students.length;
    var users = ids('sys_user', 'user_nameSTARTSWITHgby.student.');
    var enroll = ids(P + 'enrollment', inQ('student', students));
    var cases = ids(P + 'at_risk_case', inQ('student', students));
    var plan = [
        // order matters: children first
        ['AI logs of those cases', P + 'ai_log', inQ('at_risk_case', cases)],
        ['Case notes of those cases', P + 'case_note', inQ('at_risk_case', cases)],
        ['Referrals of those cases', P + 'referral', inQ('at_risk_case', cases)],
        ['At-Risk Cases', P + 'at_risk_case', inQ('sys_id', cases)],
        ['Attendance', P + 'attendance', inQ('enrollment', enroll)],
        ['Assessments', P + 'assessment', inQ('enrollment', enroll)],
        ['Enrollments', P + 'enrollment', inQ('sys_id', enroll)],
        ['Risk snapshots', P + 'risk_snapshot', inQ('student', students)],
        ['Students (GBY-*)', P + 'student', inQ('sys_id', students)],
        ['Direct role grants of gby.student.* users', 'sys_user_has_role', inQ('user', users) + '^inherited=false'],
        ['User accounts gby.student.*', 'sys_user', inQ('sys_id', users)],
        ['Program Stats rows (all)', P + 'program_stat', ''],
    ];
    gs.info('--- DELETE ---');
    for (var i = 0; i < plan.length; i++) gs.info('DELETE ' + plan[i][0] + ': ' + count(plan[i][1], plan[i][2]));
    gs.info('INFO Inherited role grants of those users (removed by the platform with each user): ' + count('sys_user_has_role', inQ('user', users) + '^inherited=true'));
    var sla = count('task_sla', inQ('task', cases));
    gs.info('INFO Task SLAs attached to those cases: ' + sla + ' (removed by the platform with each case; checked after the wipe)');
    gs.info('INFO Students NOT starting with GBY- (left alone): ' + otherStudents);
    gs.info('INFO AI logs with no case (left alone): ' + count(P + 'ai_log', 'at_risk_caseISEMPTY'));
    gs.info('INFO Juan\'s user is NOT in the user list: ' + (users.indexOf(userId('gabay.student.juan')) === -1));

    // ---------- what is kept ----------
    gs.info('--- KEEP ---');
    gs.info('KEEP Support services: ' + count(P + 'support_svc', '') + ' (active ' + count(P + 'support_svc', 'active=true') + ')');
    gs.info('KEEP Risk rules: ' + count(P + 'risk_rule', '') + ' (active ' + count(P + 'risk_rule', 'active=true') + ')');
    gs.info('KEEP AI prompts: ' + count(P + 'ai_prompt', ''));
    var TEST_USERS = ['gabay.adviser.a', 'gabay.adviser.b', 'gabay.counselor', 'gabay.faculty', 'gabay.faculty.b',
        'gabay.student.juan', 'gabay.program.head', 'gabay.admin'];
    for (var t = 0; t < TEST_USERS.length; t++) {
        var uid = userId(TEST_USERS[t]);
        if (!uid) { gs.info('KEEP user ' + TEST_USERS[t] + ': NOT FOUND'); continue; }
        var roles = [], r = new GlideRecord('sys_user_has_role');
        r.addQuery('user', uid);
        r.addQuery('role.name', 'STARTSWITH', 'x_2252533_gabay');
        r.query();
        while (r.next()) roles.push(r.role.name + '');
        gs.info('KEEP user ' + TEST_USERS[t] + ' (' + displayName(uid) + ') with GABAY role grants: ' + (roles.join(', ') || 'none'));
    }
    gs.info('KEEP Users with user name gabay.*: ' + count('sys_user', 'user_nameSTARTSWITHgabay.'));

    if (!CONFIRM) { gs.info('=== PREVIEW done. Nothing was deleted. ==='); return; }

    // ---------- delete ----------
    for (var d = 0; d < plan.length; d++) {
        var g = new GlideRecord(plan[d][1]);
        if (plan[d][2]) g.addEncodedQuery(plan[d][2]);
        g.setWorkflow(false);
        g.deleteMultiple();
        var left = count(plan[d][1], plan[d][2]);
        if (left) { problems++; gs.info('PROBLEM ' + plan[d][0] + ': ' + left + ' row(s) left'); }
    }
    gs.info('AFTER Role grants left for the deleted users (direct + inherited): ' + count('sys_user_has_role', inQ('user', users)));
    gs.info('AFTER Task SLAs left on deleted cases: ' + count('task_sla', inQ('task', cases)));
    gs.info('AFTER Juan\'s user still there: ' + !!userId('gabay.student.juan') + '; gabay.* users: ' + count('sys_user', 'user_nameSTARTSWITHgabay.'));
    gs.info(problems ? '=== WIPE finished with ' + problems + ' problem(s) ===' : '=== WIPE done ===');

    function userId(userName) { var u = new GlideRecord('sys_user'); return u.get('user_name', userName) ? u.getUniqueValue() : ''; }
    function displayName(id) { var u = new GlideRecord('sys_user'); return u.get(id) ? u.getDisplayValue() : ''; }
})();
