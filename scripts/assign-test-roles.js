// Assign GABAY roles to the 8 fake test users. Safe to re-run (skips existing grants).
// Run in GLOBAL scope:  now-sdk exec --file scripts/assign-test-roles.js --scope global --auth pdi
// Why a script: ServiceNow does not install user-role grants (sys_user_has_role) from an app package.

var GRANTS = [
    ['gabay.adviser.a', 'x_2252533_gabay.adviser'],
    ['gabay.adviser.b', 'x_2252533_gabay.adviser'],
    ['gabay.counselor', 'x_2252533_gabay.counselor'],
    ['gabay.faculty', 'x_2252533_gabay.faculty'],
    ['gabay.faculty.b', 'x_2252533_gabay.faculty'], // Phase 8
    ['gabay.student.juan', 'x_2252533_gabay.student'],
    ['gabay.program.head', 'x_2252533_gabay.program_head'],
    ['gabay.admin', 'x_2252533_gabay.admin'],
];

function sysIdOf(table, field, value) {
    var gr = new GlideRecord(table);
    if (gr.get(field, value)) return gr.getUniqueValue();
    return null;
}

for (var i = 0; i < GRANTS.length; i++) {
    var userName = GRANTS[i][0];
    var roleName = GRANTS[i][1];
    var userId = sysIdOf('sys_user', 'user_name', userName);
    var roleId = sysIdOf('sys_user_role', 'name', roleName);
    if (!userId || !roleId) {
        gs.info('MISSING ' + userName + ' / ' + roleName + ' (user=' + userId + ', role=' + roleId + ')');
        continue;
    }
    var link = new GlideRecord('sys_user_has_role');
    link.addQuery('user', userId);
    link.addQuery('role', roleId);
    link.query();
    if (link.next()) {
        gs.info('exists  ' + userName + ' -> ' + roleName);
        continue;
    }
    link.initialize();
    link.setValue('user', userId);
    link.setValue('role', roleId);
    var id = link.insert();
    gs.info(id ? 'granted ' + userName + ' -> ' + roleName
        : 'GRANT FAILED ' + userName + ' -> ' + roleName + ': ' + (link.getLastErrorMessage() || 'no error message'));
}
