// Run the real risk scan as of today: saves today's snapshots and creates/updates At-Risk Cases.
// Same thing the "Run risk scan now" button and the nightly job do.
// Run in the GABAY scope:  now-sdk exec --file scripts/risk-scan.js --auth pdi

var r = new x_2252533_gabay.RiskScoringEngine().runScan({ createCases: true });
gs.info('SCAN asOf=' + r.asOf + ' students=' + r.students + ' high=' + r.high + ' medium=' + r.medium +
    ' low=' + r.low + ' snapshotsCreated=' + r.snapshotsCreated + ' snapshotsUpdated=' + r.snapshotsUpdated +
    ' casesCreated=' + r.casesCreated + ' casesUpdated=' + r.casesUpdated + ' failures=' + r.failures);
