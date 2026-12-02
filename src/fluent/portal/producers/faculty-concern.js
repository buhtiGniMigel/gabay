// "Raise a concern" record producer, runs before the case is inserted, as the signed-in faculty member.
// Server-side check: the Student query rule only returns students enrolled in a class this faculty
// member teaches, so get() fails for anyone else, even if the form was tampered with.
(function () {
    var studentId = String(producer.concern_student || '');
    var portal = new x_2252533_gabay.GabayPortal();
    var s = new GlideRecord('x_2252533_gabay_student');
    if (!studentId || !s.get(studentId) || s.getValue('active') !== '1' ||
        (!gs.hasRole('x_2252533_gabay.admin') && !portal.teachesStudent(gs.getUserID(), studentId))) {
        gs.addErrorMessage('You can only raise a concern about a student in one of your classes. Nothing was sent.');
        current.setAbortAction(true);
        return;
    }

    var topic = producer.concern_topic.getDisplayValue() || 'Concern';

    // One open case per student: add this concern to the open case instead of opening a second one.
    // The message is the same either way, so faculty never learn whether a case already existed.
    var open = portal.findOpenCase(s.getUniqueValue());
    if (open) {
        if (portal.attach(open, 'faculty', String(producer.concern_topic), topic, producer.concern_details)) {
            gs.addInfoMessage('Thank you. Your concern was sent to the student\'s adviser.');
        } else {
            gs.addErrorMessage('Sorry, your concern could not be sent. Please try again, or contact the adviser directly.');
        }
        producer.portal_redirect = '?id=x_2252533_gabay_raise_concern';
        current.setAbortAction(true); // no second case
        return;
    }
    current.setValue('student', s.getUniqueValue());
    current.setValue('source', 'faculty');
    current.setValue('concern_category', String(producer.concern_topic));
    current.setValue('description', String(producer.concern_details || ''));
    current.setValue('short_description', 'Faculty concern: ' + topic);
    if (s.getValue('adviser')) current.setValue('assigned_to', s.getValue('adviser'));

    gs.addInfoMessage(s.getValue('adviser') ? 'Thank you. Your concern was received.' : 'Thank you. Your concern is awaiting assignment.');
    producer.portal_redirect = '?id=x_2252533_gabay_raise_concern';
})();
