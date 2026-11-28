// READ-ONLY preview of what scripts/remove-test-fixtures.js would delete. Changes nothing.
// Run in the GABAY scope:  now-sdk exec --file scripts/preview-test-fixtures.js --auth pdi
// Uses the same queries as the remove script.

var P = 'x_2252533_gabay_';

function list(table, encodedQuery, labelField) {
    var gr = new GlideRecord(P + table);
    gr.addEncodedQuery(encodedQuery);
    gr.orderBy('sys_created_on');
    gr.query();
    gs.info(table + ': ' + gr.getRowCount() + ' row(s) would be deleted');
    while (gr.next()) gs.info('    ' + gr.getValue(labelField) + '  [' + gr.getUniqueValue() + ']');
}

list('case_note', 'noteSTARTSWITHTEST ', 'note');
list('referral', 'short_descriptionSTARTSWITHTEST ', 'short_description');
list('at_risk_case', 'short_descriptionSTARTSWITHTEST ', 'short_description');
list('support_svc', 'nameSTARTSWITHTEST ', 'name');
list('student', 'student_idSTARTSWITHTEST-', 'student_id');
