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

    // One open case per student: add this request to the open case instead of opening a second one.
    // The student gets the same message either way (it never reveals that a case already exists).
    var portal = new x_2252533_gabay.GabayPortal();
    var open = portal.findOpenCase(s.getUniqueValue());
    if (open) {
        if (portal.attach(open, 'self', String(producer.help_topic), topic, producer.help_details)) {
            gs.addInfoMessage('Thank you for reaching out. Your adviser will contact you soon.');
        } else {
            gs.addErrorMessage('Sorry, your request could not be sent. Please try again, or contact your adviser directly.');
        }
        producer.portal_redirect = '?id=x_2252533_gabay_support_plan';
        current.setAbortAction(true); // no second case
        return;
    }
    current.setValue('student', s.getUniqueValue());
    current.setValue('source', 'self');
    current.setValue('concern_category', String(producer.help_topic));
    current.setValue('description', String(producer.help_details || ''));
    current.setValue('short_description', 'Self-referral: ' + topic);
    if (s.getValue('adviser')) current.setValue('assigned_to', s.getValue('adviser'));

    gs.addInfoMessage(s.getValue('adviser') ? 'Thank you for reaching out. Your request was received.' : 'Thank you for reaching out. Your request is awaiting assignment.');
    producer.portal_redirect = '?id=x_2252533_gabay_support_plan';
})();
