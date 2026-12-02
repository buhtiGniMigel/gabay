// Read-only checks for the deployed audit fixes. Uses existing fake PDI records only.
(function () {
    var P = 'x_2252533_gabay_';
    var term = x_2252533_gabay.RiskScoringEngine.activeTerm();
    var roles = new x_2252533_gabay.GabayPortal();
    var facultyA = new GlideRecord('sys_user');
    var facultyB = new GlideRecord('sys_user');
    var juan = new GlideRecord(P + 'student');
    var validFixture = facultyA.get('user_name', 'gabay.faculty') && facultyB.get('user_name', 'gabay.faculty.b') &&
        juan.get('student_id', 'GBY-0001') && /@example\.com$/i.test(String(juan.user.email || ''));
    if (!validFixture) {
        gs.info('AUDIT_RESULT missing fake fixture; no checks involving student records were run.');
        return;
    }

    var risk = new x_2252533_gabay.RiskScoringEngine(term);
    var data = risk._indicators({
        att: [{ date: '2026-09-01', status: 'present' }, { date: '2026-09-03', status: 'present' }],
        asm: [{ due: '2026-09-04', submitted: false }],
    }, '2026-12-02');
    var result = {
        activeTerm: term,
        approvedInstructorCanOpenConcern: roles.teachesStudent(facultyA.getUniqueValue(), juan.getUniqueValue()),
        unrelatedInstructorCannotOpenConcern: !roles.teachesStudent(facultyB.getUniqueValue(), juan.getUniqueValue()),
        staleEvidence: risk.rules.length ? risk._score(data).level === 'stale' : null,
        unknownTrend: data.trend === 'unknown',
        uploadExpirationConfigured: !!gs.getProperty('x_2252533_gabay.retention.upload_days', ''),
        aiExpirationConfigured: !!gs.getProperty('x_2252533_gabay.retention.ai_detail_days', ''),
    };
    gs.info('AUDIT_RESULT ' + JSON.stringify(result));
})();
