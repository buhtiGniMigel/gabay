// Backfill weekly Risk Snapshots so every student has history. Never creates cases.
// Run in the GABAY scope:  now-sdk exec --file scripts/risk-backfill.js --auth pdi
// Snapshots are dated today minus 7, 14, ... 49 days (7 weekly points). Today's scan adds the 8th,
// covering all 8 weeks of class data. (56 days back is before the first class, so it would be empty.)
// Safe to re-run: one snapshot per student per day, so a re-run updates instead of duplicating.

var lines = new x_2252533_gabay.RiskScoringEngine().backfill(7);
for (var i = 0; i < lines.length; i++) gs.info('BACKFILL ' + lines[i]);
