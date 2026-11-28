// READ-ONLY check of the Phase 5 setup records. Changes nothing. Never reads the API key value.
// Run in the GABAY scope:  now-sdk exec --file scripts/verify-ai-setup.js --auth pdi

var P = 'x_2252533_gabay_';
var problems = 0;

// AI prompts
var p = new GlideRecord(P + 'ai_prompt');
p.orderBy('feature');
p.orderBy('version');
p.query();
gs.info('ai_prompt rows: ' + p.getRowCount());
while (p.next()) {
    var schemaOk = true;
    try { JSON.parse(p.getValue('output_schema')); } catch (e) { schemaOk = false; }
    gs.info('  ' + p.getValue('feature') + ' v' + p.getValue('version') + ' active=' + p.getValue('active') +
        ' system_prompt=' + (p.getValue('system_prompt') || '').length + ' chars, output_schema valid JSON=' + schemaOk);
}
var a = new GlideRecord(P + 'ai_prompt');
a.addQuery('feature', 'case_summary');
a.addQuery('active', true);
a.query();
if (a.getRowCount() !== 1) { problems++; gs.info('PROBLEM: expected exactly 1 active case_summary prompt, found ' + a.getRowCount()); }

// Properties (names, types, scope only; the api_key value is never read)
var NAMES = ['api_key', 'endpoint', 'model', 'thinking_level', 'max_output_tokens', 'api_revision'];
for (var i = 0; i < NAMES.length; i++) {
    var name = 'x_2252533_gabay.gemini.' + NAMES[i];
    var s = new GlideRecord('sys_properties');
    s.addQuery('name', name);
    s.query();
    if (!s.next()) { problems++; gs.info('PROBLEM: missing property ' + name); continue; }
    gs.info('  ' + name + ' type=' + s.getValue('type') + ' scope=' + s.sys_scope.scope +
        (NAMES[i] === 'api_key' ? '' : ' value=' + s.getValue('value')));
}

gs.info(problems ? problems + ' PROBLEM(S)' : 'AI SETUP OK');
