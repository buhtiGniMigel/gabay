// Read-only. Shows what the counselor referral lookup in query-filters.ts returns for Test Counselor,
// with the old two-argument form and the fixed addNotNullQuery form side by side.
// Run in the GABAY scope:  now-sdk exec --file scripts/check-counselor-referrals.js --auth pdi
// (Scoped scripts cannot impersonate, so the counselor's sys_id stands in for gs.getUserID().)

(function () {
    var u = new GlideRecord('sys_user');
    if (!u.get('user_name', 'gabay.counselor')) { gs.info('MISSING user gabay.counselor'); return; }
    var me = u.getUniqueValue();

    function run(label, apply) {
        var ref = new GlideRecord('x_2252533_gabay_referral');
        ref.setWorkflow(false);
        ref.addQuery('assigned_to', me);
        apply(ref);
        ref.query();
        var rows = [];
        while (ref.next()) {
            rows.push(ref.getValue('number') + ' sent_on=' + ref.getValue('sent_on') + ' student=' +
                ref.at_risk_case.student.student_id);
        }
        gs.info(label + ': ' + rows.length + ' row(s)' + (rows.length ? '\n    ' + rows.join('\n    ') : ''));
    }

    run('All referrals assigned to Test Counselor (drafts too)', function () {});
    run('OLD  addQuery(sent_on, ISNOTEMPTY)', function (q) { q.addQuery('sent_on', 'ISNOTEMPTY'); });
    run('NEW  addNotNullQuery(sent_on)     ', function (q) { q.addNotNullQuery('sent_on'); });
})();
