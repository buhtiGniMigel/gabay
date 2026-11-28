// Phase 7b one-time backfill. Safe to re-run: it only fills empty values.
//  1. At-Risk Case "Decided on" for cases decided before the field existed, from the case's audit
//     history (the first time adviser_decision got a value). No audit entry = left empty (never guessed).
//  2. Student "Latest snapshot" from each student's newest Risk Snapshot.
// Run in the GABAY scope:
//   now-sdk exec --file scripts/backfill-phase7b.js --auth pdi

var P = 'x_2252533_gabay_';

// 1. Decided on
var filled = 0, noAudit = 0;
var c = new GlideRecord(P + 'at_risk_case');
c.addNullQuery('decided_on');
c.addNotNullQuery('adviser_decision');
c.query();
while (c.next()) {
    var a = new GlideRecord('sys_audit');
    a.addQuery('tablename', P + 'at_risk_case');
    a.addQuery('documentkey', c.getUniqueValue());
    a.addQuery('fieldname', 'adviser_decision');
    a.addQuery('newvalue', '!=', '');
    a.orderBy('sys_created_on');
    a.setLimit(1);
    a.query();
    if (a.next()) {
        c.setValue('decided_on', a.getValue('sys_created_on'));
        c.setWorkflow(false); // only this field changes; no rules, flows or SLAs should react
        if (c.update()) filled++;
        else gs.error('backfill: could not update ' + c.getValue('number'));
        gs.info('  ' + c.getValue('number') + ' decided on ' + a.getValue('sys_created_on') + ' (' + c.getValue('adviser_decision') + ')');
    } else {
        noAudit++;
        gs.info('  ' + c.getValue('number') + ': no audit entry found, left empty');
    }
}
gs.info('Decided on: filled ' + filled + ', no audit entry ' + noAudit);

// 2. Latest snapshot
var engine = new x_2252533_gabay.RiskScoringEngine();
var set = 0, students = 0;
var s = new GlideRecord(P + 'student');
s.query();
while (s.next()) {
    students++;
    var snap = new GlideRecord(P + 'risk_snapshot');
    snap.addQuery('student', s.getUniqueValue());
    snap.orderByDesc('computed_on');
    snap.setLimit(1);
    snap.query();
    if (snap.next() && engine.markLatestSnapshot(s.getUniqueValue(), snap.getUniqueValue())) set++;
}
gs.info('Latest snapshot: set on ' + set + ' of ' + students + ' students');
