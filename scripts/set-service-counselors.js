// Phase 6: give every active Support Service a counselor who receives its referrals.
// Only fills services whose counselor is empty, so an admin's choice is never overwritten.
// Run in the GABAY scope:  now-sdk exec --file scripts/set-service-counselors.js --auth pdi

var P = 'x_2252533_gabay_';
var COUNSELOR = 'gabay.counselor'; // the fake Test Counselor

var u = new GlideRecord('sys_user');
if (!u.get('user_name', COUNSELOR)) {
    gs.info('ABORT: user ' + COUNSELOR + ' not found. Nothing changed.');
} else {
    var set = 0, kept = 0, failed = 0;
    var s = new GlideRecord(P + 'support_svc');
    s.addQuery('active', true);
    s.orderBy('name');
    s.query();
    while (s.next()) {
        if (s.getValue('counselor')) { kept++; gs.info('kept    ' + s.getValue('name') + ' -> ' + s.counselor.getDisplayValue()); continue; }
        s.setValue('counselor', u.getUniqueValue());
        if (s.update()) { set++; gs.info('set     ' + s.getValue('name') + ' -> ' + u.getDisplayValue()); }
        else { failed++; gs.info('FAILED  ' + s.getValue('name') + ': ' + (s.getLastErrorMessage() || 'no error message')); }
    }
    var check = new GlideAggregate(P + 'support_svc');
    check.addQuery('active', true);
    check.addQuery('counselor', '');
    check.addAggregate('COUNT');
    check.query();
    var missing = check.next() ? parseInt(check.getAggregate('COUNT'), 10) : 0;
    gs.info('set ' + set + ', kept ' + kept + ', failed ' + failed + '; active services still without a counselor: ' + missing);
}
