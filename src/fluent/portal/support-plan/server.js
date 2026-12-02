// "My support plan" widget, server side. Runs as the signed-in student.
// Rows are limited twice: by the GABAY before-query rules (a student only gets their own student
// row, their own sent referrals and the self-referrals they opened) and by the explicit filters
// below. Only plain-language fields leave the server: no case numbers, scores, levels, AI text,
// adviser notes or counselor notes.
(function () {
    var P = 'x_2252533_gabay_';
    var me = gs.getUserID();

    data.firstName = gs.getUser().getFirstName() || '';
    data.current = [];
    data.earlier = [];
    data.requests = [];
    data.services = [];
    var now = new GlideDateTime().getValue();

    var TOPIC = {
        coursework: 'My classes or coursework',
        attendance: 'Keeping up with attendance',
        wellbeing: 'How I am feeling',
        finances: 'Money worries',
        other: 'Something else',
    };

    function day(value) {
        if (!value) return '';
        return new GlideDateTime(value).getLocalDate().getByFormat('MMM d, yyyy');
    }

    function referralStatus(r) {
        var outcome = r.getValue('outcome') || '';
        if (outcome === 'resolved' && r.getValue('resolution_basis') === 'support_delivered') {
            return { label: 'Completed', note: 'This support is complete.' };
        }
        if (outcome === 'resolved') return { label: 'Closed', note: 'This referral is closed. You can ask for support again anytime.' };
        if (outcome === 'declined') return { label: 'Closed', note: 'You chose not to continue. You can ask for support again anytime.' };
        if (outcome === 'no_show') return { label: 'Closed', note: 'We missed you at your check-in. You can ask for support again anytime.' };
        if (outcome === 'ongoing') return { label: 'In progress', note: 'You and your counselor are still meeting.' };
        return { label: 'In progress', note: 'Your counselor will contact you to set up a check-in.' };
    }

    var s = new GlideRecord(P + 'student');
    s.addQuery('user', me);
    s.setLimit(1);
    s.query();
    data.hasStudentRecord = s.next();

    if (data.hasStudentRecord) {
        // Referrals the adviser has sent to a counselor (drafts are never shown)
        var r = new GlideRecord(P + 'referral');
        r.addQuery('at_risk_case.student', s.getUniqueValue());
        r.addNotNullQuery('sent_on');
        r.orderByDesc('sent_on');
        r.query();
        while (r.next()) {
            var st = referralStatus(r);
            var checkIn = r.getValue('next_check_in_on');
            var item = {
                service: r.service.name.toString(),
                office: r.service.office.toString(),
                contact: r.service.contact.toString(),
                counselor: r.assigned_to.getDisplayValue(),
                started: day(r.getValue('sent_on')),
                status: st.label,
                note: st.note,
            };
            if (isActive(r)) {
                if (checkIn > now && ['1', 'true'].indexOf(r.getValue('share_next_check_in')) !== -1) {
                    var local = new GlideDateTime(checkIn);
                    local.addSeconds(8 * 3600);
                    item.checkIn = local.getValue().substring(0, 16) + ' (Manila time)';
                }
                data.current.push(item);
            } else data.earlier.push(item);
        }

        // Requests this student sent through "Ask for support"
        var c = new GlideRecord(P + 'at_risk_case');
        c.addQuery('opened_by', me);
        c.addQuery('source', 'self');
        c.orderByDesc('opened_at');
        c.setLimit(10);
        c.query();
        while (c.next()) {
            addRequest(c.getValue('concern_category'), c.getValue('opened_at'), c);
        }

        // Requests added to a case that was already open (one open case per student): the student's
        // own Case Notes with source = self. The parent supplies only the public status.
        var n = new GlideRecord(P + 'case_note');
        n.addQuery('author', me);
        n.addQuery('source', 'self');
        n.orderByDesc('sys_created_on');
        n.setLimit(10);
        n.query();
        while (n.next()) {
            var nc = new GlideRecord(P + 'at_risk_case');
            nc.setWorkflow(false); // the case may not be one the student opened
            if (nc.get(n.getValue('at_risk_case'))) addRequest(n.getValue('concern_category'), n.getValue('sys_created_on'), nc);
        }
        data.requests.sort(function (a, b) { return a.at < b.at ? 1 : -1; });
        data.requests = data.requests.slice(0, 10);
    }

    function isActive(gr) {
        return gr.getValue('active') === '1' || gr.getValue('active') === 'true';
    }

    function addRequest(category, when, record) {
        var status = 'Closed';
        var note = 'You can ask for support again anytime.';
        if (isActive(record)) {
            if (!record.getValue('assigned_to')) {
                status = 'Awaiting assignment';
                note = 'The intake team will assign someone to review your request.';
            } else if ((record.getValue('concern_acknowledged_on') || '') >= when) {
                status = 'Reviewed';
                note = 'Your adviser has acknowledged this request.';
            } else {
                status = 'Received';
                note = 'Your request is waiting for your adviser to review it.';
            }
        }
        data.requests.push({
            at: when,
            topic: TOPIC[category] || 'Support request',
            sent: day(when),
            status: status,
            note: note,
        });
    }


    // Campus services anyone can use
    var svc = new GlideRecord(P + 'support_svc');
    svc.addQuery('active', true);
    svc.orderBy('name');
    svc.query();
    while (svc.next()) {
        data.services.push({
            name: svc.getValue('name'),
            office: svc.getValue('office') || '',
            contact: svc.getValue('contact') || '',
            description: svc.getValue('description') || '',
        });
    }

    data.askUrl = '?id=x_2252533_gabay_ask_support';
})();
