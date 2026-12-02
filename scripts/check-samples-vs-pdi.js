// READ-ONLY. Prints one fingerprint line per GBY- student from the data now in the PDI, in the same
// canonical form that scripts/compare-samples.mjs builds from docs/samples/*.csv. Changes nothing.
//
//   now-sdk exec --file scripts/check-samples-vs-pdi.js --auth pdi > pdi-fingerprints.txt
//   node scripts/compare-samples.mjs pdi-fingerprints.txt
//
// Each line: FP|<student_id>|<sha256 of the canonical text>|<roster part in clear>
// Add a student ID to DETAIL to also print that student's full canonical text (for finding a mismatch).

var P = 'x_2252533_gabay_';
var DETAIL = {}; // e.g. { 'GBY-0001': true }

function num(v) { return v === null || v === '' ? '' : String(parseFloat(v)); }
function yn(v) { return (v === '1' || v === 'true') ? 'Y' : 'N'; }

var students = {};
var st = new GlideRecord(P + 'student');
st.addQuery('student_id', 'STARTSWITH', 'GBY-');
st.orderBy('student_id');
st.query();
while (st.next()) {
    students[st.getUniqueValue()] = {
        id: st.getValue('student_id'),
        roster: [st.getValue('student_id'), st.user.first_name + '', st.user.last_name + '',
            (st.user.email + '').toLowerCase(), st.getValue('program'), num(st.getValue('year_level')),
            st.getValue('section'), (st.adviser.email + '').toLowerCase(), yn(st.getValue('ai_consent'))].join('|'),
        enr: [], att: [], asm: [],
    };
}

var enrollments = {};
var en = new GlideRecord(P + 'enrollment');
en.addQuery('student.student_id', 'STARTSWITH', 'GBY-');
en.query();
while (en.next()) {
    var s = students[en.getValue('student')];
    if (!s) continue;
    enrollments[en.getUniqueValue()] = { s: s, course: en.getValue('course_code'), section: en.getValue('section') };
    s.enr.push(en.getValue('course_code') + '|' + en.getValue('section') + '|' + en.getValue('term') + '|' +
        en.instructor.user_name);
}

var at = new GlideRecord(P + 'attendance');
at.addQuery('enrollment.student.student_id', 'STARTSWITH', 'GBY-');
at.query();
while (at.next()) {
    var e = enrollments[at.getValue('enrollment')];
    if (e) e.s.att.push(e.course + '|' + e.section + '|' + at.getValue('class_date') + '|' + at.getValue('status'));
}

var as = new GlideRecord(P + 'assessment');
as.addQuery('enrollment.student.student_id', 'STARTSWITH', 'GBY-');
as.query();
while (as.next()) {
    var e2 = enrollments[as.getValue('enrollment')];
    if (!e2) continue;
    var sub = yn(as.getValue('submitted'));
    e2.s.asm.push([e2.course, e2.section, as.getValue('assessment_type'), as.getValue('title'),
        sub === 'Y' ? num(as.getValue('score')) : '', num(as.getValue('max_score')), as.getValue('due_date'), sub,
        as.getValue('submitted_on') || ''].join('|'));
}

var totals = { students: 0, enrollments: 0, attendance: 0, assessments: 0 };
for (var k in students) {
    var x = students[k];
    x.att.sort(); x.asm.sort(); x.enr.sort();
    // Enrollment term and instructor are printed separately: uploads set the instructor to the uploader.
    var courses = x.enr.map(function (r) { return r.split('|').slice(0, 2).join('|'); });
    var text = x.roster + '\n' + courses.join('\n') + '\n' + x.att.join('\n') + '\n' + x.asm.join('\n');
    totals.students++; totals.enrollments += x.enr.length; totals.attendance += x.att.length; totals.assessments += x.asm.length;
    gs.info('FP|' + x.id + '|' + new GlideDigest().getSHA256Hex(text) + '|' + x.roster);
    if (DETAIL[x.id]) gs.info('DETAIL|' + x.id + '\n' + text);
}
var ga = new GlideAggregate(P + 'enrollment');
ga.addQuery('student.student_id', 'STARTSWITH', 'GBY-');
ga.addAggregate('COUNT');
ga.groupBy('term');
ga.groupBy('section');
ga.groupBy('instructor');
ga.query();
while (ga.next()) {
    gs.info('ENR|' + ga.getValue('term') + '|' + ga.getValue('section') + '|' + ga.instructor.user_name + '|' +
        ga.getAggregate('COUNT'));
}
gs.info('TOTALS|' + JSON.stringify(totals));
