// Phase 8 step 2: removes everything the upload tests wrote under the test term "TEST upload".
//   node scripts/cleanup-test-term.mjs             PREVIEW (read-only)
//   node scripts/cleanup-test-term.mjs --confirm   delete
// Deletes: enrollments with term "TEST upload" and their attendance and assessments, Upload Batches with
// that term, their Upload Errors, and staging rows. Import set headers live in a global table; the platform job "Import Set Deleter" removes them. Never touches the real term's records.
var CONFIRM = (typeof GABAY_CONFIRM === 'boolean') ? GABAY_CONFIRM : false;
(function () {
    var P = 'x_2252533_gabay_', TERM = 'TEST upload', problems = 0;
    function ids(t, q) { var o = [], g = new GlideRecord(t); g.addEncodedQuery(q); g.query(); while (g.next()) o.push(g.getUniqueValue()); return o; }
    function count(t, q) { var a = new GlideAggregate(t); a.addEncodedQuery(q); a.addAggregate('COUNT'); a.query(); return a.next() ? parseInt(a.getAggregate('COUNT'), 10) : 0; }
    function inQ(f, l) { return f + 'IN' + (l.length ? l.join(',') : 'none'); }
    var enroll = ids(P + 'enrollment', 'term=' + TERM);
    var batches = ids(P + 'upload_batch', 'term=' + TERM);
    var sets = [];
    var b = new GlideRecord(P + 'upload_batch');
    b.addEncodedQuery(inQ('sys_id', batches));
    b.query();
    var studentsCreated = 0;
    while (b.next()) { if (b.getValue('import_set')) sets.push(b.getValue('import_set')); studentsCreated += parseInt(b.getValue('students_created'), 10) || 0; }
    var plan = [
        ['Attendance (test term)', P + 'attendance', inQ('enrollment', enroll)],
        ['Assessments (test term)', P + 'assessment', inQ('enrollment', enroll)],
        ['Enrollments (test term)', P + 'enrollment', inQ('sys_id', enroll)],
        ['Upload Errors', P + 'upload_error', inQ('batch', batches)],
        ['Staging rows: roster', P + 'imp_roster', inQ('sys_import_set', sets)],
        ['Staging rows: attendance', P + 'imp_attendance', inQ('sys_import_set', sets)],
        ['Staging rows: assessments', P + 'imp_assessment', inQ('sys_import_set', sets)],
        ['Upload Batches (test term)', P + 'upload_batch', inQ('sys_id', batches)],
    ];
    gs.info(CONFIRM ? '=== CLEANUP (deleting) ===' : '=== PREVIEW: nothing is deleted ===');
    for (var i = 0; i < plan.length; i++) gs.info('DELETE ' + plan[i][0] + ': ' + count(plan[i][1], plan[i][2]));
    gs.info('INFO students created by the test batches (NOT deleted here; expected 0): ' + studentsCreated);
    gs.info('INFO import set headers (global table, left for the platform job "Import Set Deleter", 7 days): ' + count('sys_import_set', inQ('sys_id', sets)));
    gs.info('INFO enrollments in the real term (untouched): ' + count(P + 'enrollment', 'term=1st Sem AY 2026-2027'));
    if (!CONFIRM) return;
    for (var d = 0; d < plan.length; d++) {
        var g = new GlideRecord(plan[d][1]);
        g.addEncodedQuery(plan[d][2]);
        g.setWorkflow(false);
        g.deleteMultiple();
        var left = count(plan[d][1], plan[d][2]);
        if (left) { problems++; gs.info('PROBLEM ' + plan[d][0] + ': ' + left + ' left'); }
    }
    gs.info(problems ? '=== CLEANUP finished with ' + problems + ' problem(s) ===' : '=== CLEANUP done ===');
})();
