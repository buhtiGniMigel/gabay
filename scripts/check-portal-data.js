// Read-only. Phase 7c: what the portal would show Juan (student) and Test Faculty, using the same
// filters as the widgets and query rules, with their user sys_ids in place of gs.getUserID()
// (scoped scripts cannot impersonate). Changes no records.
// Run in the GABAY scope:  now-sdk exec --file scripts/check-portal-data.js --auth pdi

(function () {
    var P = 'x_2252533_gabay_';
    function userId(name) {
        var u = new GlideRecord('sys_user');
        return u.get('user_name', name) ? u.getUniqueValue() : '';
    }
    var juan = userId('gabay.student.juan');
    var fac = userId('gabay.faculty');

    // --- Student: Juan ---
    var s = new GlideRecord(P + 'student');
    s.addQuery('user', juan);
    s.query();
    var rows = s.getRowCount();
    s.next();
    gs.info('Juan: student rows matched by user=' + rows + ' (' + s.getValue('student_id') + ', adviser ' + s.adviser.getDisplayValue() + ')');

    var r = new GlideRecord(P + 'referral');
    r.addQuery('at_risk_case.student', s.getUniqueValue());
    r.addNotNullQuery('sent_on');
    r.query();
    gs.info('Juan: sent referrals shown on "Your support plan" = ' + r.getRowCount());
    var all = new GlideRecord(P + 'referral');
    all.addQuery('at_risk_case.student', s.getUniqueValue());
    all.query();
    gs.info('Juan: all referrals incl. drafts (drafts are NOT shown) = ' + all.getRowCount());

    var c = new GlideRecord(P + 'at_risk_case');
    c.addQuery('opened_by', juan);
    c.addQuery('source', 'self');
    c.query();
    gs.info('Juan: self-referral requests shown = ' + c.getRowCount());

    var svc = new GlideRecord(P + 'support_svc');
    svc.addQuery('active', true);
    svc.query();
    gs.info('Campus services listed = ' + svc.getRowCount());

    // --- Faculty: Test Faculty ---
    var ids = [];
    var en = new GlideRecord(P + 'enrollment');
    en.addQuery('instructor', fac);
    en.query();
    while (en.next()) { var id = en.getValue('student'); if (ids.indexOf(id) < 0) ids.push(id); }
    gs.info('Test Faculty: students in their classes (concern form lookup) = ' + ids.length);

    var fc = new GlideRecord(P + 'at_risk_case');
    fc.addQuery('opened_by', fac);
    fc.addQuery('source', 'faculty');
    fc.query();
    gs.info('Test Faculty: concerns raised so far = ' + fc.getRowCount());

    // --- One open case per student: what a portal submission would do (lookup only, no writes) ---
    var portal = new x_2252533_gabay.GabayPortal();
    var noCase = '';
    var st = new GlideRecord(P + 'student');
    st.addQuery('active', true);
    st.orderBy('student_id');
    st.query();
    while (st.next() && !noCase) { if (!portal.findOpenCase(st.getUniqueValue())) noCase = st.getUniqueValue(); }
    var checks = [s.getUniqueValue(), noCase];
    for (var i = 0; i < checks.length; i++) {
        if (!checks[i]) continue;
        var who = new GlideRecord(P + 'student');
        who.get(checks[i]);
        var open = portal.findOpenCase(checks[i]);
        gs.info('Portal submission for ' + who.getValue('student_id') + ' would ' +
            (open ? 'ATTACH to open case ' + open.getValue('number') + ' (source ' + open.getValue('source') + ')' : 'open a NEW case'));
    }
})();
