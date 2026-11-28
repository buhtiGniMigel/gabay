// READ-ONLY: GABAY emails generated in the last N minutes (outgoing email is off, so they stay in the log),
// plus recent runs of the GABAY flows. Runs in the GABAY scope (read-only cross-scope reads):
//   now-sdk exec --file scripts/check-emails.js --auth pdi

var MINUTES = (typeof GABAY_MINUTES === 'number') ? GABAY_MINUTES : 60;
var since = new GlideDateTime();
since.addSeconds(-60 * MINUTES);

var e = new GlideRecord('sys_email');
e.addQuery('sys_created_on', '>=', since.getValue());
e.addQuery('subject', 'STARTSWITH', 'GABAY');
e.orderBy('sys_created_on');
e.query();
gs.info('GABAY emails in the last ' + MINUTES + ' min: ' + e.getRowCount());
while (e.next()) {
    gs.info('  ' + e.getValue('sys_created_on') + ' | ' + e.getValue('type') + ' | to: ' + (e.getValue('recipients') || '(none)') +
        ' | ' + e.getValue('subject'));
}

var f = new GlideRecord('sys_flow_context');
f.addQuery('name', 'STARTSWITH', 'GABAY');
f.addQuery('sys_created_on', '>=', since.getValue());
f.orderBy('sys_created_on');
f.query();
gs.info('GABAY flow runs: ' + f.getRowCount());
while (f.next()) {
    gs.info('  ' + f.getValue('sys_created_on') + ' | ' + f.getValue('name') + ' | state=' + f.getValue('state') +
        (f.getValue('error_message') ? ' | error=' + f.getValue('error_message') : ''));
}

var t = new GlideRecord('task_sla');
t.addQuery('sla.name', 'GABAY - Adviser review: 3 business days');
t.query();
var stages = {};
while (t.next()) { var k = t.getValue('stage') + (t.getValue('has_breached') === '1' ? ' (breached)' : ''); stages[k] = (stages[k] || 0) + 1; }
gs.info('Adviser review SLAs by stage: ' + JSON.stringify(stages));
