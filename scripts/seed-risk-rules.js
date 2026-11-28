// Seed the default Config: Risk Rules. Run in the GABAY scope:
//   now-sdk exec --file scripts/seed-risk-rules.js --auth pdi
// Creates a rule only if no rule with that name exists, so it never overwrites an admin's edits.
// (Rules are seeded by script rather than as app records so a redeploy can't reset them.)
// Default weights add up to 100. Levels: low < 30, medium 30-59, high 60+.

var P = 'x_2252533_gabay_';
var RULES = [
    // name, indicator, operator, threshold, weight
    ['Low attendance', 'attendance_rate', 'lt', '80', 30],
    ['Low average score', 'avg_score_pct', 'lt', '70', 25],
    ['Declining trend', 'trend', 'eq', 'declining', 25],
    ['Missed submissions', 'missed_submissions', 'gte', '2', 20],
];

for (var i = 0; i < RULES.length; i++) {
    var r = RULES[i];
    var gr = new GlideRecord(P + 'risk_rule');
    if (gr.get('name', r[0])) { gs.info('exists  ' + r[0] + ' (left unchanged)'); continue; }
    gr.initialize();
    gr.setValue('name', r[0]);
    gr.setValue('indicator', r[1]);
    gr.setValue('operator', r[2]);
    gr.setValue('threshold', r[3]);
    gr.setValue('weight', r[4]);
    gr.setValue('active', true);
    var id = gr.insert();
    if (!id) { gs.info('INSERT FAILED ' + r[0] + ': ' + (gr.getLastErrorMessage() || 'no error message')); continue; }
    gs.info('created ' + r[0] + ': ' + r[1] + ' ' + r[2] + ' ' + r[3] + ' -> +' + r[4] + ' (sys_id ' + id + ')');
}

var total = 0;
var all = new GlideRecord(P + 'risk_rule');
all.addQuery('active', true);
all.query();
while (all.next()) total += parseInt(all.getValue('weight'), 10) || 0;
gs.info('Active rule weights total ' + total + (total === 100 ? ' (OK)' : ' (WARNING: expected 100)'));
