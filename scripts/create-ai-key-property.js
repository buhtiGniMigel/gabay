// Create the encrypted Gemini API key property ONCE, with an empty value. Never overwrites it.
// Run in GLOBAL scope (a scoped script is not allowed to insert into sys_properties; the insert
// fails silently). The record itself is assigned to the GABAY application via sys_scope:
//   now-sdk exec --file scripts/create-ai-key-property.js --scope global --auth pdi
// Paste the key yourself in the PDI (System Properties > x_2252533_gabay.gemini.api_key).
// This script never reads, prints or sets the key value. It reports only name, type, scope and sys_id.

var NAME = 'x_2252533_gabay.gemini.api_key';
var GABAY_SCOPE_ID = '84d6555a353e4ebfbd773009f700a425'; // sys_scope of the GABAY app (now.config.json scopeId)

function describe(label) {
    var c = new GlideRecord('sys_properties');
    c.addQuery('name', NAME);
    c.query();
    if (!c.next()) { gs.info(label + ': NOT FOUND in sys_properties'); return false; }
    gs.info(label + ': FOUND sys_id=' + c.getUniqueValue() + ' type=' + c.getValue('type') +
        ' scope=' + c.sys_scope.scope + ' private=' + c.getValue('is_private') +
        ' read_roles=' + c.getValue('read_roles') + ' write_roles=' + c.getValue('write_roles'));
    return true;
}

if (!describe('Before')) {
    var p = new GlideRecord('sys_properties');
    p.initialize();
    p.setValue('sys_scope', GABAY_SCOPE_ID);
    p.setValue('name', NAME);
    p.setValue('suffix', 'gemini.api_key');
    p.setValue('type', 'password2');
    p.setValue('is_private', true);
    p.setValue('description', 'Gemini API key for GabayAI. Encrypted. Set manually in the PDI; never in code.');
    p.setValue('read_roles', 'x_2252533_gabay.admin');
    p.setValue('write_roles', 'x_2252533_gabay.admin');
    var id = p.insert();
    gs.info(id ? 'insert returned ' + id : 'INSERT FAILED: ' + (p.getLastErrorMessage() || 'no error message'));
    describe('After');
} else {
    gs.info('Already exists; value left unchanged.');
}
