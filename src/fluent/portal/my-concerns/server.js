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
    while (c.next()) {
        var open = c.getValue('active') === '1' || c.getValue('active') === 'true';
        data.concerns.push({
            student: c.student.user.getDisplayValue() || c.student.getDisplayValue(),
            studentId: c.student.student_id.toString(),
            topic: TOPIC[c.getValue('concern_category')] || 'Concern',
            sent: new GlideDateTime(c.getValue('opened_at')).getLocalDate().getByFormat('MMM d, yyyy'),
            status: open ? 'With the adviser' : 'Closed',
            open: open,
        });
    }
})();
