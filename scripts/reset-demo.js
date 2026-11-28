// DEMO RESET. Deletes At-Risk Cases (with their referrals, case notes and AI logs) and TODAY's
// Risk Snapshots, for everyone or for one student. Earlier snapshots (the weekly history) are kept.
// Afterwards, "Run risk scan now" recreates today's snapshot and the case, live.
//
// Use the wrapper (now-sdk exec cannot pass arguments to a script):
//   node scripts/reset-demo.mjs --student GBY-0001 --preview   read-only: what would be deleted
//   node scripts/reset-demo.mjs --student GBY-0001             reset only Juan
//   node scripts/reset-demo.mjs --preview                      read-only, everyone
//   node scripts/reset-demo.mjs                                reset everyone
// Running this file directly (now-sdk exec --file scripts/reset-demo.js) resets everyone.
// "Today" is the Asia/Manila calendar day, taken from the risk engine so both always agree.

var STUDENT = (typeof GABAY_STUDENT === 'string') ? GABAY_STUDENT : '';
var PREVIEW = (typeof GABAY_PREVIEW === 'boolean') ? GABAY_PREVIEW : false;

(function main() {
    var P = 'x_2252533_gabay_';
    var engine = new x_2252533_gabay.RiskScoringEngine();
    var today = engine.today();
    var range = engine.utcRangeFor(today);
    var problems = 0;

    var studentSysId = '';
    if (STUDENT) {
        var s = new GlideRecord(P + 'student');
        if (!s.get('student_id', STUDENT)) { gs.info('ABORT: no student with ID ' + STUDENT + '. Nothing deleted.'); return; }
        studentSysId = s.getUniqueValue();
    }
    gs.info((PREVIEW ? 'PREVIEW (nothing is deleted)' : 'RESET') + ' for ' + (STUDENT ? 'student ' + STUDENT : 'ALL students') +
        ', today = ' + today + ' (Manila)');

    function count(table, apply) {
        var ga = new GlideAggregate(P + table);
        apply(ga);
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    }
    // Counts before and after, so the report reflects the database, not the attempt.
    function deleteWhere(label, table, apply) {
        var before = count(table, apply);
        if (PREVIEW) { gs.info('  would delete ' + before + ' ' + label); return; }
        if (before) {
            var gr = new GlideRecord(P + table);
            apply(gr);
            gr.query();
            gr.deleteMultiple();
        }
        var after = count(table, apply);
        if (after) problems++;
        gs.info('  ' + (after ? 'PROBLEM: ' : '') + 'deleted ' + (before - after) + ' of ' + before + ' ' + label +
            (after ? ' (' + after + ' still there)' : ''));
    }

    // Cases in scope
    var caseFilter = function (q) {
        if (studentSysId) q.addQuery('student', studentSysId);
        else q.addNotNullQuery('sys_id'); // every case (2-arg addQuery 'ISNOTEMPTY' would match none)
    };
    var cases = [];
    var c = new GlideRecord(P + 'at_risk_case');
    caseFilter(c);
    c.orderBy('number');
    c.query();
    while (c.next()) {
        cases.push(c.getUniqueValue());
        if (PREVIEW || STUDENT) {
            gs.info('  case ' + c.getValue('number') + '  ' + c.student.student_id + '  ' + c.getValue('risk_level') +
                '  ai_status=' + c.getValue('ai_status') + '  active=' + c.getValue('active'));
        }
    }
    var inCases = function (q) { q.addQuery('at_risk_case', 'IN', cases.join(',')); };
    if (cases.length) {
        deleteWhere('ai_log', 'ai_log', inCases);
        deleteWhere('case_note', 'case_note', inCases);
        deleteWhere('referral', 'referral', inCases);
    }
    deleteWhere('at_risk_case', 'at_risk_case', caseFilter);

    deleteWhere('risk_snapshot dated ' + today, 'risk_snapshot', function (q) {
        q.addQuery('computed_on', '>=', range[0]);
        q.addQuery('computed_on', '<=', range[1]);
        if (studentSysId) q.addQuery('student', studentSysId);
    });

    var kept = count('risk_snapshot', function (q) {
        q.addQuery('computed_on', '<', range[0]);
        if (studentSysId) q.addQuery('student', studentSysId);
    });
    gs.info('  kept ' + kept + ' older risk_snapshot (history)');
    if (STUDENT) {
        var others = count('at_risk_case', function (q) { q.addQuery('student', '!=', studentSysId); });
        gs.info('  untouched: ' + others + ' case(s) of other students');
    }
    gs.info(PREVIEW ? 'PREVIEW DONE' : (problems ? problems + ' PROBLEM(S): reset incomplete' : 'RESET OK'));
})();
