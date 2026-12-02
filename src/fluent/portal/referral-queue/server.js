(function () {
    var scope = 'x_2252533_gabay';
    var admin = gs.hasRole(scope + '.admin');
    data.canView = admin || gs.hasRole(scope + '.adviser');
    data.referrals = [];
    if (!data.canView) return;

    var now = new GlideDateTime().getNumericValue();
    var referral = new GlideRecordSecure(scope + '_referral');
    referral.addQuery('active', true);
    referral.addNotNullQuery('sent_on');
    referral.addNullQuery('first_contact_on');
    if (!admin) referral.addQuery('at_risk_case.student.adviser', gs.getUserID());
    referral.orderBy('sent_on');
    referral.orderBy('number');
    referral.setLimit(101);
    referral.query();
    while (referral.next()) {
        if (data.referrals.length === 100) { data.hasMore = true; break; }
        var sent = new GlideDateTime(referral.getValue('sent_on'));
        var minutes = Math.max(0, Math.floor((now - sent.getNumericValue()) / 60000));
        var days = Math.floor(minutes / 1440);
        var hours = Math.floor(minutes / 60) % 24;
        var waiting = days ? days + 'd ' + hours + 'h' : (hours ? hours + 'h ' + minutes % 60 + 'm' : minutes + 'm');
        data.referrals.push({
            number: referral.getValue('number'),
            url: '/' + scope + '_referral.do?sys_id=' + referral.getUniqueValue(),
            service: referral.getDisplayValue('service'),
            counselor: referral.getDisplayValue('assigned_to'),
            sent: referral.getDisplayValue('sent_on'),
            waiting: waiting,
            status: referral.getValue('referral_acknowledged_on') ? 'Acknowledged' : 'Sent',
        });
    }
})();
