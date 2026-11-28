// Delete the TEST fixtures created by create-test-fixtures.js (only rows marked TEST).
// Run in the GABAY scope:  now-sdk exec --file scripts/remove-test-fixtures.js --auth pdi

var P = 'x_2252533_gabay_';

function deleteWhere(table, encodedQuery) {
    var gr = new GlideRecord(P + table);
    gr.addEncodedQuery(encodedQuery);
    gr.query();
    var n = gr.getRowCount();
    gr.deleteMultiple();
    gs.info('deleted ' + n + ' ' + table);
}

deleteWhere('case_note', 'noteSTARTSWITHTEST ');
deleteWhere('referral', 'short_descriptionSTARTSWITHTEST ');
deleteWhere('at_risk_case', 'short_descriptionSTARTSWITHTEST ');
deleteWhere('support_svc', 'nameSTARTSWITHTEST ');
deleteWhere('student', 'student_idSTARTSWITHTEST-');
