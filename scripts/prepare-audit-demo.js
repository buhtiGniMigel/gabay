// Idempotent rollout for the existing fake PDI records only. Run scoped with now-sdk exec.
(function () {
    var P = 'x_2252533_gabay_';
    var term = '1st Sem AY 2026-2027';
    var fixtures = [
        { section: 'IT-2A', user: 'gabay.faculty', courses: ['IT 211', 'IT 212', 'IT 213', 'GE 105', 'GE 107'] },
        { section: 'CS-2A', user: 'gabay.faculty.b', courses: ['CS 211', 'CS 212', 'CS 213', 'GE 105', 'GE 107'] },
    ];
    var created = 0, tagged = 0, cases = 0, failures = 0;
    for (var i = 0; i < fixtures.length; i++) {
        var f = fixtures[i];
        var instructor = new GlideRecord('sys_user');
        if (!instructor.get('user_name', f.user) || !/@example\.com$/i.test(instructor.getValue('email') || '')) { failures++; continue; }
        for (var j = 0; j < f.courses.length; j++) {
            var sec = new GlideRecord(P + 'teaching_assignment');
            sec.addQuery('term', term);
            sec.addQuery('section', f.section);
            sec.addQuery('course_code', f.courses[j]);
            sec.setLimit(1);
            sec.query();
            if (sec.next()) continue;
            sec.initialize();
            sec.setValue('term', term);
            sec.setValue('section', f.section);
            sec.setValue('course_code', f.courses[j]);
            sec.setValue('instructor', instructor.getUniqueValue());
            if (sec.insert()) created++; else failures++;
        }
    }

    try {
        var group = new GlideRecord('sys_user_group');
        var admin = new GlideRecord('sys_user');
        if (group.get('name', 'GABAY Intake') && admin.get('user_name', 'gabay.admin') && /@example\.com$/i.test(admin.getValue('email') || '')) {
            var member = new GlideRecord('sys_user_grmember');
            member.addQuery('group', group.getUniqueValue());
            member.addQuery('user', admin.getUniqueValue());
            member.setLimit(1);
            member.query();
            if (!member.next()) {
                member.initialize();
                member.setValue('group', group.getUniqueValue());
                member.setValue('user', admin.getUniqueValue());
                if (!member.insert()) failures++;
            }
        }
    } catch (e) {
        gs.warn('GABAY audit demo setup: add the fake admin to GABAY Intake in User Administration.');
        failures++;
    }

    var assessment = new GlideRecord(P + 'assessment');
    assessment.addQuery('enrollment.term', term);
    assessment.addQuery('enrollment.section', 'IN', 'IT-2A,CS-2A');
    assessment.addQuery('enrollment.student.user.email', 'ENDSWITH', '@example.com');
    assessment.addNullQuery('source_id');
    assessment.query();
    while (assessment.next()) {
        var syntheticId = String(assessment.enrollment.student.student_id || '');
        if (!/^GBY-00(?:0[1-9]|[1-5][0-9]|60)$/.test(syntheticId)) continue;
        var title = assessment.getValue('title') || '';
        if (!title) { failures++; continue; }
        var sourceId = 'demo-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        var collision = new GlideRecord(P + 'assessment');
        collision.addQuery('enrollment', assessment.getValue('enrollment'));
        collision.addQuery('source_id', sourceId);
        collision.setLimit(1);
        collision.query();
        if (collision.hasNext()) { failures++; continue; }
        assessment.setValue('source_id', sourceId);
        if (assessment.update()) tagged++; else failures++;
    }
    var c = new GlideRecord(P + 'at_risk_case');
    c.addQuery('latest_snapshot.term', term);
    c.addQuery('student.user.email', 'ENDSWITH', '@example.com');
    c.addNullQuery('program_at_open');
    c.query();
    while (c.next()) {
        var id = String(c.student.student_id || '');
        if (!/^GBY-00(?:0[1-9]|[1-5][0-9]|60)$/.test(id)) continue;
        c.setValue('term', term);
        c.setValue('program_at_open', parseInt(id.substring(4), 10) <= 30 ? 'BS Information Technology' : 'BS Computer Science');
        if (c.update()) cases++; else failures++;
    }
    gs.info('GABAY audit demo setup: ' + created + ' approved assignments, ' + tagged + ' assessment IDs filled, ' + cases + ' cases classified, ' + failures + ' issues.');
})();
