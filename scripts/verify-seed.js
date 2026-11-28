// READ-ONLY check of the Phase 3 seed. Changes nothing.
// Run in the GABAY scope:  now-sdk exec --file scripts/verify-seed.js --auth pdi

var P = 'x_2252533_gabay_';

function count(table, encodedQuery, groupBy) {
    var ga = new GlideAggregate(table);
    if (encodedQuery) ga.addEncodedQuery(encodedQuery);
    ga.addAggregate('COUNT');
    if (groupBy) ga.groupBy(groupBy);
    ga.query();
    if (!groupBy) return ga.next() ? ga.getAggregate('COUNT') : 0;
    var out = [];
    while (ga.next()) out.push((ga.getDisplayValue(groupBy) || '(empty)') + '=' + ga.getAggregate('COUNT'));
    return out.join(', ');
}

gs.info('support_svc active: ' + count(P + 'support_svc', 'active=true'));
gs.info('students by adviser: ' + count(P + 'student', 'student_idSTARTSWITHGBY-', 'adviser'));
gs.info('students without a user: ' + count(P + 'student', 'student_idSTARTSWITHGBY-^userISEMPTY'));
gs.info('students with ai_consent=false: ' + count(P + 'student', 'student_idSTARTSWITHGBY-^ai_consent=false'));
gs.info('gby.student.* users: ' + count('sys_user', 'user_nameSTARTSWITHgby.student.'));
gs.info('gby.student.* with student role: ' + count('sys_user_has_role',
    'user.user_nameSTARTSWITHgby.student.^role.name=x_2252533_gabay.student'));
gs.info('enrollments: ' + count(P + 'enrollment', 'student.student_idSTARTSWITHGBY-'));
gs.info('attendance by status: ' + count(P + 'attendance', 'enrollment.student.student_idSTARTSWITHGBY-', 'status'));
gs.info('assessments by submitted: ' + count(P + 'assessment', 'enrollment.student.student_idSTARTSWITHGBY-', 'submitted'));
gs.info('cases on seed students: ' + count(P + 'at_risk_case', 'student.student_idSTARTSWITHGBY-'));

var j = new GlideRecord(P + 'student');
if (j.get('student_id', 'GBY-0001')) {
    gs.info('GBY-0001: user=' + j.user.user_name + ' (' + j.user.getDisplayValue() + '), adviser=' +
        j.adviser.user_name + ', program=' + j.getValue('program') + ', ai_consent=' + j.getValue('ai_consent'));
}
