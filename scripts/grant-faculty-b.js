// Phase 8: give Test Faculty B (gabay.faculty.b, shipped in test-users.now.ts) the GABAY faculty role.
// Runs in the GABAY scope (the old seed granted the student role the same way). Safe to re-run.
//   now-sdk exec --file scripts/grant-faculty-b.js --auth pdi
// scripts/assign-test-roles.js (global scope) also lists this grant, for a fresh instance.
var u = new GlideRecord('sys_user'), role = new GlideRecord('sys_user_role');
if (!u.get('user_name', 'gabay.faculty.b')) gs.info('MISSING user gabay.faculty.b (deploy the app first)');
else if (!role.get('name', 'x_2252533_gabay.faculty')) gs.info('MISSING role x_2252533_gabay.faculty');
else {
    var link = new GlideRecord('sys_user_has_role');
    link.addQuery('user', u.getUniqueValue());
    link.addQuery('role', role.getUniqueValue());
    link.query();
    if (link.next()) gs.info('exists  gabay.faculty.b -> x_2252533_gabay.faculty');
    else {
        link.initialize();
        link.setValue('user', u.getUniqueValue());
        link.setValue('role', role.getUniqueValue());
        var id = link.insert();
        gs.info(id ? 'granted gabay.faculty.b -> x_2252533_gabay.faculty' : 'GRANT FAILED: ' + (link.getLastErrorMessage() || 'no error message'));
    }
}
