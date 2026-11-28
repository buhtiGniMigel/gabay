// Add the fake Test Program Head to the "GABAY Program Heads" group (escalation recipients).
// Group memberships are instance data and are not installed from an app package, like role grants.
// Safe to re-run. Run in the GABAY scope:
//   now-sdk exec --file scripts/setup-program-heads-group.js --auth pdi

var GROUP = 'GABAY Program Heads';
var MEMBERS = ['gabay.program.head'];

var g = new GlideRecord('sys_user_group');
if (!g.get('name', GROUP)) {
    gs.info('ABORT: group "' + GROUP + '" not found (deploy the app first).');
} else {
    for (var i = 0; i < MEMBERS.length; i++) {
        var u = new GlideRecord('sys_user');
        if (!u.get('user_name', MEMBERS[i])) { gs.info('MISSING user ' + MEMBERS[i]); continue; }
        var m = new GlideRecord('sys_user_grmember');
        m.addQuery('group', g.getUniqueValue());
        m.addQuery('user', u.getUniqueValue());
        m.query();
        if (m.next()) { gs.info('exists  ' + MEMBERS[i]); continue; }
        m.initialize();
        m.setValue('group', g.getUniqueValue());
        m.setValue('user', u.getUniqueValue());
        gs.info(m.insert() ? 'added   ' + MEMBERS[i] : 'FAILED  ' + MEMBERS[i] + ': ' + (m.getLastErrorMessage() || 'no error message'));
    }
    var check = new GlideRecord('sys_user_grmember');
    check.addQuery('group', g.getUniqueValue());
    check.query();
    var names = [];
    while (check.next()) names.push(check.user.user_name.toString());
    gs.info('Members now: ' + (names.join(', ') || '(none)'));
}
