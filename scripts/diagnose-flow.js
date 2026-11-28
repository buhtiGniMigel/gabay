// READ-ONLY: why did "GABAY - Adviser decision: create referral" not create a referral?
// Run in GLOBAL scope (flow engine tables):  now-sdk exec --file scripts/diagnose-flow.js --scope global --auth pdi

var NAME = 'GABAY - Adviser decision: create referral';
var f = new GlideRecord('sys_hub_flow');
f.addQuery('name', NAME);
f.query();
gs.info('sys_hub_flow rows named "' + NAME + '": ' + f.getRowCount());
while (f.next()) {
    gs.info('  flow ' + f.getUniqueValue() + ' active=' + f.getValue('active') + ' status=' + f.getValue('status') +
        ' type=' + f.getValue('type') + ' scope=' + f.sys_scope.scope);
}

var t = new GlideRecord('sys_hub_trigger_instance');
t.addQuery('flow.name', NAME);
t.query();
while (t.next()) {
    gs.info('  trigger ' + t.getValue('trigger_type') + ' table=' + t.getValue('table') + ' condition=' + t.getValue('condition') +
        ' active=' + t.getValue('active'));
}

var ctx = new GlideRecord('sys_flow_context');
ctx.addQuery('name', NAME);
ctx.orderByDesc('sys_created_on');
ctx.setLimit(5);
ctx.query();
gs.info('Recent executions (sys_flow_context): ' + ctx.getRowCount());
while (ctx.next()) {
    gs.info('  ' + ctx.getValue('sys_created_on') + ' state=' + ctx.getValue('state') + ' error=' + (ctx.getValue('error_message') || '') +
        ' source=' + ctx.getValue('source_record'));
}
