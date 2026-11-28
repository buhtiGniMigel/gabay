// Create the follow-up timing property ONCE, with 10080 minutes (7 days). Never overwrites it.
// Like the Gemini API key, this property is not shipped with the app, so a redeploy never resets a
// demo value (for example 2). Run AFTER deploying, in GLOBAL scope (a scoped script is not allowed to
// insert into sys_properties; the insert fails silently). The record is assigned to the GABAY app:
//   now-sdk exec --file scripts/create-followup-property.js --scope global --auth pdi
// Safe to re-run: if the property exists, it only reports it.

var NAME = 'x_2252533_gabay.followup_minutes';
var DEFAULT_MINUTES = '10080';
var GABAY_SCOPE_ID = '84d6555a353e4ebfbd773009f700a425'; // sys_scope of the GABAY app (now.config.json scopeId)

function describe(label) {
    var c = new GlideRecord('sys_properties');
    c.addQuery('name', NAME);
    c.query();
    if (!c.next()) { gs.info(label + ': NOT FOUND in sys_properties'); return false; }
    gs.info(label + ': FOUND sys_id=' + c.getUniqueValue() + ' value=' + c.getValue('value') +
        ' type=' + c.getValue('type') + ' scope=' + c.sys_scope.scope +
        ' read_roles=' + c.getValue('read_roles') + ' write_roles=' + c.getValue('write_roles'));
    return true;
}

if (!describe('Before')) {
    var p = new GlideRecord('sys_properties');
    p.initialize();
    p.setValue('sys_scope', GABAY_SCOPE_ID);
    p.setValue('name', NAME);
    p.setValue('suffix', 'followup_minutes');
    p.setValue('type', 'integer');
    p.setValue('value', DEFAULT_MINUTES);
    p.setValue('description', 'Minutes between referral follow-up reminders to the counselor (10080 = 7 days; use 2 for a demo). Not shipped with the app: a redeploy keeps your value.');
    p.setValue('read_roles', 'x_2252533_gabay.admin');
    p.setValue('write_roles', 'x_2252533_gabay.admin');
    var id = p.insert();
    gs.info(id ? 'insert returned ' + id : 'INSERT FAILED: ' + (p.getLastErrorMessage() || 'no error message'));
    describe('After');
} else {
    gs.info('Already exists; value left unchanged.');
}
