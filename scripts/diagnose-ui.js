// READ-ONLY: compare our banner UI action with platform banner buttons, and list the cross-scope
// privilege records for the GABAY scope. Run in GLOBAL scope:
//   now-sdk exec --file scripts/diagnose-ui.js --scope global --auth pdi

var FIELDS = ['name', 'table', 'client', 'list_action', 'list_banner_button', 'list_button', 'list_choice', 'show_update',
    'show_insert', 'show_query', 'show_multiple_update', 'ui16_compatible', 'onclick'];
function dump(a) {
    var parts = [];
    for (var i = 0; i < FIELDS.length; i++) parts.push(FIELDS[i] + '=' + a.getValue(FIELDS[i]));
    return parts.join(' ');
}

var ours = new GlideRecord('sys_ui_action');
ours.addQuery('action_name', 'gabay_run_risk_scan');
ours.query();
while (ours.next()) gs.info('OURS  ' + dump(ours));

// Platform banner buttons that work without a selection (e.g. "New")
var oob = new GlideRecord('sys_ui_action');
oob.addQuery('list_banner_button', true);
oob.addQuery('sys_scope', 'global');
oob.addQuery('name', 'IN', 'New,Export,Import');
oob.setLimit(5);
oob.query();
while (oob.next()) gs.info('OOB   ' + dump(oob));

var counts = new GlideAggregate('sys_ui_action');
counts.addQuery('list_banner_button', true);
counts.addAggregate('COUNT');
counts.groupBy('list_action');
counts.query();
while (counts.next()) gs.info('All banner buttons with list_action=' + counts.getValue('list_action') + ': ' + counts.getAggregate('COUNT'));

var p = new GlideRecord('sys_scope_privilege');
p.addQuery('source_scope.scope', 'x_2252533_gabay');
p.orderBy('target_name');
p.query();
gs.info('sys_scope_privilege rows for GABAY: ' + p.getRowCount());
while (p.next()) {
    gs.info('  target_scope=' + p.target_scope.scope + ' target_name=' + p.getValue('target_name') + ' target_type=' +
        p.getValue('target_type') + ' operation=' + p.getValue('operation') + ' status=' + p.getValue('status') +
        ' created=' + p.getValue('sys_created_on'));
}
var app = new GlideRecord('sys_scope');
if (app.get('scope', 'x_2252533_gabay')) {
    gs.info('App runtime access tracking: ' + app.getValue('runtime_access_tracking') + ', scope_restriction: ' +
        app.getValue('restrict_table_access'));
}
