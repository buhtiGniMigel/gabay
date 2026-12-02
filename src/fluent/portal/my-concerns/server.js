// "Concerns you raised" widget, server side. Runs as the signed-in faculty member.
// The case query rule already limits faculty to cases they opened; the filters below say the
// same thing explicitly. Faculty see the status only: never the adviser's decision, notes,
// AI text, scores or referrals.
(function () {
    var P = 'x_2252533_gabay_';
    var TOPIC = {
        coursework: 'Falling behind on coursework',
        attendance: 'Missing classes',
        wellbeing: 'Seems withdrawn or unwell',
        finances: 'Mentioned money worries',
        other: 'Something else',
    };

    data.concerns = [];
    var c = new GlideRecord(P + 'at_risk_case');
    c.addQuery('opened_by', gs.getUserID());
    c.addQuery('source', 'faculty');
    c.orderByDesc('opened_at');
    c.setLimit(25);
    c.query();
    while (c.next()) add(c, c.getValue('concern_category'), c.getValue('opened_at'));

    // Concerns added to a student's case that was already open (one open case per student):
    // the faculty member's own Case Notes with source = faculty. Only the case's student and
    // open/closed flag are read.
    var n = new GlideRecord(P + 'case_note');
    n.addQuery('author', gs.getUserID());
    n.addQuery('source', 'faculty');
    n.orderByDesc('sys_created_on');
    n.setLimit(25);
    n.query();
    while (n.next()) {
        var nc = new GlideRecord(P + 'at_risk_case');
        nc.setWorkflow(false); // the case was not opened by this faculty member
        if (nc.get(n.getValue('at_risk_case'))) add(nc, n.getValue('concern_category'), n.getValue('sys_created_on'));
    }
    data.concerns.sort(function (a, b) { return a.at < b.at ? 1 : -1; });
    data.concerns = data.concerns.slice(0, 25);

    function add(caseGr, category, when) {
        var open = caseGr.getValue('active') === '1' || caseGr.getValue('active') === 'true';
        var status = 'Closed';
        if (open) status = !caseGr.getValue('assigned_to') ? 'Awaiting assignment' :
            ((caseGr.getValue('concern_acknowledged_on') || '') >= when ? 'Reviewed' : 'With the adviser');
        data.concerns.push({
            at: when,
            student: caseGr.student.user.getDisplayValue() || caseGr.student.getDisplayValue(),
            studentId: caseGr.student.student_id.toString(),
            topic: TOPIC[category] || 'Concern',
            sent: new GlideDateTime(when).getLocalDate().getByFormat('MMM d, yyyy'),
            status: status,
            open: open,
        });
    }
})();
