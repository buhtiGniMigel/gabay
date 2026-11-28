// SLA BREACH DEMO: back-date ONE case's "Adviser review" SLA so it shows as breached and the
// escalation email to "GABAY Program Heads" is generated (email log only; outgoing email is off).
// Default case: the open, undecided case of student GBY-0038. Use the wrapper to pick another:
//   node scripts/demo-breach-sla.mjs --student GBY-0038
// It changes one task_sla row (start 5 days ago, planned end 1 hour ago, breached) and nothing else.
// The case itself is not changed (it only gets one work note, if the SLA is not attached yet).

var STUDENT = (typeof GABAY_STUDENT === 'string' && GABAY_STUDENT) ? GABAY_STUDENT : 'GBY-0038';
var SLA_NAME = 'GABAY - Adviser review: 3 business days';
var PREVIEW = (typeof GABAY_PREVIEW === 'boolean') ? GABAY_PREVIEW : false;

(function main() {
    var c = new GlideRecord('x_2252533_gabay_at_risk_case');
    c.addQuery('student.student_id', STUDENT);
    c.addQuery('active', true);
    c.addQuery('adviser_decision', '');
    c.orderByDesc('sys_created_on');
    c.setLimit(1);
    c.query();
    if (!c.next()) { gs.info('ABORT: no open, undecided case for ' + STUDENT + '. Nothing changed.'); return; }

    function findSla() {
        var t = new GlideRecord('task_sla');
        t.addQuery('task', c.getUniqueValue());
        t.addQuery('sla.name', SLA_NAME);
        t.orderByDesc('sys_created_on');
        t.setLimit(1);
        t.query();
        return t.next() ? t : null;
    }
    var sla = findSla();
    if (PREVIEW) {
        gs.info('PREVIEW: would breach the review SLA of case ' + c.getValue('number') + ' (' + STUDENT + '). SLA attached now: ' +
            (sla ? 'yes' : 'no') + '. Nothing changed.');
        return;
    }
    if (!sla) {
        // Existing cases get the SLA on their next update; re-save once to attach it.
        // setForceUpdate is not allowed in a scoped script, so add a work note to make it a real update.
        c.work_notes = 'Demo: Adviser review SLA attached for the escalation demo.';
        c.update();
        sla = findSla();
    }
    if (!sla) { gs.info('ABORT: the SLA did not attach to ' + c.getValue('number') + '. Is the SLA definition active?'); return; }

    gs.info('Case ' + c.getValue('number') + ' (' + STUDENT + '), task_sla ' + sla.getUniqueValue() + ' before: stage=' +
        sla.getValue('stage') + ' breached=' + sla.getValue('has_breached') + ' planned_end=' + sla.getValue('planned_end_time'));
    var start = new GlideDateTime(); start.addDaysUTC(-5);
    var end = new GlideDateTime(); end.addSeconds(-3600);
    sla.setValue('start_time', start.getValue());
    sla.setValue('planned_end_time', end.getValue());
    sla.setValue('has_breached', true);
    if (!sla.update()) { gs.info('FAILED to update task_sla: ' + (sla.getLastErrorMessage() || '')); return; }

    var after = new GlideRecord('task_sla');
    after.get(sla.getUniqueValue());
    gs.info('after: stage=' + after.getValue('stage') + ' breached=' + after.getValue('has_breached') + ' planned_end=' +
        after.getValue('planned_end_time'));
    gs.info('The escalation event is queued; within a minute check System Logs > Emails for ' +
        '"GABAY escalation: case ' + c.getValue('number') + ' ..." addressed to the GABAY Program Heads group.');
})();
