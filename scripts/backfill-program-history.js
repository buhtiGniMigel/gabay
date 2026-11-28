// Rebuild the past 8 weeks of Program Stats from the weekly Risk Snapshots, so the program overview
// dashboard shows high-risk students per program over the term. Counts only, no student data.
// Writes one row per program for each past day that has snapshots (today is left to the nightly job),
// marked "Rebuilt from snapshot history". Never overwrites a nightly row. Safe to re-run.
// Run in the GABAY scope:
//   now-sdk exec --file scripts/backfill-program-history.js --auth pdi
// Preview without writing: set DRY_RUN = true.

var DRY_RUN = false;
var WEEKS = 8;

var r = new ProgramStats().backfillFromSnapshots(WEEKS, { dryRun: DRY_RUN });
gs.info((DRY_RUN ? 'DRY RUN ' : '') + 'days: ' + r.days.join(', '));
gs.info('created ' + r.created + ', updated ' + r.updated + ', skipped (nightly rows) ' + r.skipped + ', failures ' + r.failures);
for (var i = 0; i < r.rows.length; i++) {
    var x = r.rows[i];
    gs.info(x.stat_date + ' | ' + x.program + ' | students ' + x.active_students + ' (high ' + x.risk_high +
        ', medium ' + x.risk_medium + ', low ' + x.risk_low + ', not scored ' + x.not_scored +
        ', declining ' + x.declining + ') | cases opened 7d ' + x.cases_opened_7d);
}

// Checks
var ok = true;
for (var j = 0; j < r.rows.length; j++) {
    var y = r.rows[j];
    if (y.risk_high + y.risk_medium + y.risk_low + y.not_scored !== y.active_students) {
        ok = false;
        gs.info('check FAIL ' + y.stat_date + ' ' + y.program + ': risk levels do not add up to active students');
    }
}
gs.info('check risk levels add up to active students -> ' + (ok ? 'PASS' : 'FAIL'));

var latest = new GlideAggregate('x_2252533_gabay_program_stat');
latest.addQuery('is_latest', true);
latest.addQuery('from_snapshots', true);
latest.addAggregate('COUNT');
latest.query();
var bad = latest.next() ? parseInt(latest.getAggregate('COUNT'), 10) : 0;
gs.info('check no rebuilt row is marked latest: ' + bad + ' -> ' + (bad === 0 ? 'PASS' : 'FAIL'));

var dup = new GlideAggregate('x_2252533_gabay_program_stat');
dup.groupBy('stat_date');
dup.groupBy('program');
dup.addAggregate('COUNT');
dup.addHaving('COUNT', '>', '1');
dup.query();
var dups = 0;
while (dup.next()) dups++;
gs.info('check one row per program per date: ' + dups + ' duplicates -> ' + (dups === 0 ? 'PASS' : 'FAIL'));
