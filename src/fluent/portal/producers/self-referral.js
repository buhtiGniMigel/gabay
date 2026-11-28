// "Ask for support" record producer, runs before the case is inserted, as the signed-in student.
// The student never picks who they are: the case is tied to the student record linked to their
// own user account (the Student query rule only returns that one row to a student).
(function () {
    var s = new GlideRecord('x_2252533_gabay_student');
    s.addQuery('user', gs.getUserID());
    s.addQuery('active', true);
    s.setLimit(1);
    s.query();
    if (!s.next()) {
        gs.addErrorMessage('We could not find a student record linked to your account, so your request was not sent. Please contact the Registrar\'s Office.');
        current.setAbortAction(true);
        return;
    }

    var topic = producer.help_topic.getDisplayValue() || 'Support request';
    current.setValue('student', s.getUniqueValue());
    current.setValue('source', 'self');
    current.setValue('concern_category', String(producer.help_topic));
    current.setValue('description', String(producer.help_details || ''));
    current.setValue('short_description', 'Self-referral: ' + topic);
    if (s.getValue('adviser')) current.setValue('assigned_to', s.getValue('adviser'));

    gs.addInfoMessage('Thank you for reaching out. Your adviser will contact you soon.');
    producer.portal_redirect = '?id=x_2252533_gabay_support_plan';
})();
