// Minimal FAKE records to prove the access rules. Safe to re-run (reuses existing rows).
// Run in the GABAY scope:  now-sdk exec --file scripts/create-test-fixtures.js --auth pdi
// Remove later with scripts/remove-test-fixtures.js. All IDs start with TEST- so they are easy to spot.
//
// Juan (TEST-0001): advisee of Test Adviser A, has a case, a referral assigned to Test Counselor,
//   one note shared with the counselor and one adviser-only note.
// Maria (TEST-0002): advisee of Test Adviser B, no case.

var P = 'x_2252533_gabay_';

function userId(userName) {
    var u = new GlideRecord('sys_user');
    return u.get('user_name', userName) ? u.getUniqueValue() : '';
}

function getOrCreate(table, keyField, keyValue, values) {
    var gr = new GlideRecord(P + table);
    if (gr.get(keyField, keyValue)) {
        gs.info('exists  ' + table + ' ' + keyValue);
        return gr.getUniqueValue();
    }
    gr.initialize();
    gr.setValue(keyField, keyValue);
    for (var f in values) gr.setValue(f, values[f]);
    var id = gr.insert();
    gs.info('created ' + table + ' ' + keyValue);
    return id;
}

var adviserA = userId('gabay.adviser.a');
var adviserB = userId('gabay.adviser.b');
var counselor = userId('gabay.counselor');
var juanUser = userId('gabay.student.juan');

var juan = getOrCreate('student', 'student_id', 'TEST-0001', {
    user: juanUser, program: 'BS Information Technology', year_level: 2, section: 'IT-2A',
    adviser: adviserA, ai_consent: true, active: true,
});
var maria = getOrCreate('student', 'student_id', 'TEST-0002', {
    program: 'BS Information Technology', year_level: 2, section: 'IT-2B',
    adviser: adviserB, ai_consent: false, active: true,
});

var svc = getOrCreate('support_svc', 'name', 'TEST Peer Tutoring', {
    office: 'Learning Center', description: 'Fake service for access testing.', active: true,
});

var caseId = getOrCreate('at_risk_case', 'short_description', 'TEST case for Juan', {
    student: juan, source: 'auto', risk_level: 'high', assigned_to: adviserA,
});

getOrCreate('referral', 'short_description', 'TEST referral for Juan', {
    at_risk_case: caseId, service: svc, assigned_to: counselor,
});

getOrCreate('case_note', 'note', 'TEST shared note: Juan agreed to attend tutoring.', {
    at_risk_case: caseId, author: adviserA, visibility: 'shared',
});
getOrCreate('case_note', 'note', 'TEST adviser-only note: private observation.', {
    at_risk_case: caseId, author: adviserA, visibility: 'adviser_only',
});

gs.info('Juan=' + juan + ' Maria=' + maria + ' case=' + caseId);
