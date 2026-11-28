// Phase 3 seed data. ALL DATA IS FAKE.
//   - 10 Support Services (matched by name and updated in place, so their sys_ids stay stable)
//   - 60 fake Filipino students: 30 under Test Adviser A (BSIT), 30 under Test Adviser B (BSCS)
//   - 4-5 enrollments each, 8 weeks of attendance (2 meetings a week) and assessments
//   - Patterns: 36 stable (60%), 15 gradually declining (25%), 9 sudden absence (15%)
//   - "Juan Dela Cruz" (GBY-0001) is gradually declining, under Adviser A, linked to gabay.student.juan
//
// Run in the GABAY scope:
//   now-sdk exec --file scripts/seed-data.js --auth pdi --timeout 1800000
//
// Safe to re-run. It first deletes the previous seed: every student whose ID starts with GBY-, and
// everything that points at those students (enrollments, attendance, assessments, risk snapshots,
// and, once Phase 4 exists, their cases, referrals, case notes and AI logs). Then it rebuilds.
// Student user accounts (gby.student.NNNN) are updated in place, not deleted.
// The random generator uses a fixed seed, so every run produces the same students and patterns.
// Dates are relative to the run date: week 8 ends on the most recent Friday.
// No cases are created here: the Phase 4 risk scan does that.

var P = 'x_2252533_gabay_';
var ID_PREFIX = 'GBY-';
var USER_PREFIX = 'gby.student.';
var TERM = '1st Sem AY 2026-2027';
var WEEKS = 8;

// ---------- deterministic random numbers (Park-Miller) ----------
var _seed = 20261128;
function rnd() { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; }
function between(a, b) { return a + (b - a) * rnd(); }
function noise(sd) { return (rnd() + rnd() + rnd() - 1.5) * 2 * sd; }
function pick(arr) { return arr[Math.floor(rnd() * arr.length)]; }
function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(rnd() * (i + 1));
        var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
}
function clamp(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }

// ---------- dates ----------
function pad(n, w) { var s = String(n); while (s.length < (w || 2)) s = '0' + s; return s; }
function ymd(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
function addDays(d, n) { return new Date(d.getTime() + n * 86400000); }
var now = new Date();
var today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
var lastFriday = addDays(today, -((today.getUTCDay() - 5 + 7) % 7));
function weekMonday(w) { return addDays(lastFriday, -4 - 7 * (WEEKS - w)); }

// ---------- helpers ----------
function idsOf(table, field, op, value) {
    var out = [];
    var gr = new GlideRecord(table);
    gr.addQuery(field, op, value);
    gr.query();
    while (gr.next()) out.push(gr.getUniqueValue());
    return out;
}
function deleteIn(table, field, ids) {
    if (!ids.length) return 0;
    var gr = new GlideRecord(table);
    gr.addQuery(field, 'IN', ids.join(','));
    gr.query();
    var n = gr.getRowCount();
    gr.setWorkflow(false);
    gr.deleteMultiple();
    var left = new GlideAggregate(table);
    left.addQuery(field, 'IN', ids.join(','));
    left.addAggregate('COUNT');
    left.query();
    var remaining = left.next() ? parseInt(left.getAggregate('COUNT'), 10) : 0;
    if (remaining) throw new Error('delete from ' + table + ' left ' + remaining + ' row(s); seed aborted');
    return n;
}
// insert()/update() return the sys_id, or null when the write is blocked. Stop at the first failure
// instead of reporting a seed that did not land (re-running clears the partial seed first).
function mustWrite(id, table, gr) {
    if (!id) throw new Error('write to ' + table + ' failed: ' + (gr.getLastErrorMessage() || 'no error message') + '; seed aborted');
    return id;
}
function insert(table, values) {
    var gr = new GlideRecord(P + table);
    gr.initialize();
    gr.setWorkflow(false);
    for (var f in values) gr.setValue(f, values[f]);
    return mustWrite(gr.insert(), P + table, gr);
}
function upsert(table, keyField, keyValue, values) {
    var gr = new GlideRecord(table);
    var exists = gr.get(keyField, keyValue);
    if (!exists) { gr.initialize(); gr.setValue(keyField, keyValue); }
    for (var f in values) gr.setValue(f, values[f]);
    return mustWrite(exists ? gr.update() : gr.insert(), table, gr);
}
function userId(userName) {
    var u = new GlideRecord('sys_user');
    return u.get('user_name', userName) ? u.getUniqueValue() : '';
}

// =====================================================================
// 1. Clear the previous seed
// =====================================================================
var oldStudents = idsOf(P + 'student', 'student_id', 'STARTSWITH', ID_PREFIX);
var cleared = {};
if (oldStudents.length) {
    var oldEnroll = idsOf(P + 'enrollment', 'student', 'IN', oldStudents.join(','));
    var oldCases = idsOf(P + 'at_risk_case', 'student', 'IN', oldStudents.join(','));
    cleared.ai_log = deleteIn(P + 'ai_log', 'at_risk_case', oldCases);
    cleared.case_note = deleteIn(P + 'case_note', 'at_risk_case', oldCases);
    cleared.referral = deleteIn(P + 'referral', 'at_risk_case', oldCases);
    cleared.at_risk_case = deleteIn(P + 'at_risk_case', 'sys_id', oldCases);
    cleared.attendance = deleteIn(P + 'attendance', 'enrollment', oldEnroll);
    cleared.assessment = deleteIn(P + 'assessment', 'enrollment', oldEnroll);
    cleared.enrollment = deleteIn(P + 'enrollment', 'sys_id', oldEnroll);
    cleared.risk_snapshot = deleteIn(P + 'risk_snapshot', 'student', oldStudents);
    cleared.student = deleteIn(P + 'student', 'sys_id', oldStudents);
}
gs.info('CLEARED previous seed: ' + JSON.stringify(cleared));

// =====================================================================
// 2. Support services (upsert by name)
// =====================================================================
var SERVICES = [
    ['Peer Tutoring', 'Learning Resource Center',
        'One-on-one or small-group tutoring by trained senior students in programming, math and general education courses.',
        'All enrolled students. Referral or walk-in.', 'LRC, 2nd floor Library Ãƒâ€šÃ‚Â· tutoring@example.edu'],
    ['Guidance and Counseling', 'Guidance Office',
        'Individual counseling for personal, family, emotional and adjustment concerns by licensed guidance counselors.',
        'All enrolled students. Confidential.', 'Guidance Office, Student Center Ãƒâ€šÃ‚Â· guidance@example.edu'],
    ['Academic Advising', 'Office of the Program Chair',
        'Help with study load, subject sequencing, retention status, shifting and leave-of-absence options.',
        'All enrolled students.', 'College of Computing Studies Ãƒâ€šÃ‚Â· advising@example.edu'],
    ['Study Skills Workshop', 'Learning Resource Center',
        'Short workshops on time management, note-taking, exam preparation and avoiding procrastination.',
        'All enrolled students. Scheduled every two weeks.', 'LRC Ãƒâ€šÃ‚Â· workshops@example.edu'],
    ['Writing Center', 'Learning Resource Center',
        'Feedback on essays, reports and technical documentation; help with citation and academic integrity.',
        'All enrolled students. Book a 30-minute slot.', 'LRC Ãƒâ€šÃ‚Â· writing@example.edu'],
    ['Mental Health and Wellness', 'University Wellness Center',
        'Psychological first aid, wellness check-ins and referral to a partner psychologist when needed.',
        'All enrolled students. Urgent cases seen the same day.', 'Wellness Center Ãƒâ€šÃ‚Â· wellness@example.edu'],
    ['Financial Aid and Scholarships', 'Office of Student Financial Assistance',
        'Emergency grants, tuition installment plans, scholarship and student assistantship applications.',
        'Students with financial difficulty. Requires an interview.', 'OSFA, Admin Building Ãƒâ€šÃ‚Â· osfa@example.edu'],
    ['University Health Services', 'University Clinic',
        'Medical consultation, medical certificates for excused absences, and referral to partner hospitals.',
        'All enrolled students.', 'University Clinic Ãƒâ€šÃ‚Â· clinic@example.edu'],
    ['Student Accessibility Services', 'Office of Student Affairs',
        'Reasonable accommodations for students with disabilities or long-term health conditions.',
        'Students with documented needs.', 'OSA Ãƒâ€šÃ‚Â· accessibility@example.edu'],
    ['Programming Lab Mentoring', 'College of Computing Studies',
        'Open lab hours with faculty mentors for programming exercises, lab activities and project debugging.',
        'Computing students (BSIT, BSCS).', 'CCS Lab 3 Ãƒâ€šÃ‚Â· labmentor@example.edu'],
];
for (var s = 0; s < SERVICES.length; s++) {
    upsert(P + 'support_svc', 'name', SERVICES[s][0], {
        office: SERVICES[s][1], description: SERVICES[s][2], eligibility: SERVICES[s][3],
        contact: SERVICES[s][4], active: 'true',
    });
}
gs.info('SERVICES upserted: ' + SERVICES.length);

// =====================================================================
// 3. Students, enrollments, attendance, assessments
// =====================================================================
var FIRST = ['Maria', 'Jose', 'Angelica', 'Mark', 'Kristine', 'John Paul', 'Mary Grace', 'Carlo', 'Jasmine', 'Miguel',
    'Patricia', 'Rafael', 'Camille', 'Joshua', 'Bea', 'Paolo', 'Nicole', 'Christian', 'Andrea', 'Gabriel',
    'Princess', 'Jerome', 'Rhea', 'Kenneth', 'Janelle', 'Ramon', 'Lovely', 'Vincent', 'Erika', 'Adrian',
    'Shiela', 'Bryan', 'Joanna', 'Francis', 'Danica', 'Lorenzo', 'Katrina', 'Emmanuel', 'Hazel', 'Renz'];
var LAST = ['Santos', 'Reyes', 'Cruz', 'Bautista', 'Ocampo', 'Garcia', 'Mendoza', 'Torres', 'Castillo', 'Flores',
    'Villanueva', 'Ramos', 'Castro', 'Rivera', 'Aquino', 'Navarro', 'Salazar', 'Mercado', 'Aguilar', 'Pascual',
    'Domingo', 'Gonzales', 'Fernandez', 'Manalo', 'Soriano', 'Valdez', 'Dizon', 'Gutierrez', 'Tolentino', 'Evangelista',
    'Cabrera', 'Panganiban', 'Lacson', 'Samonte', 'Magbanua', 'Macaraeg', 'Esguerra', 'Buenaventura', 'Sison', 'Lim'];

var ROSTERS = [
    { adviser: 'gabay.adviser.a', program: 'BS Information Technology', section: 'IT-2A',
        courses: ['IT 211', 'IT 212', 'IT 213', 'GE 105', 'GE 107'],
        mix: { stable: 18, declining: 8, sudden: 4 } },
    { adviser: 'gabay.adviser.b', program: 'BS Computer Science', section: 'CS-2A',
        courses: ['CS 211', 'CS 212', 'CS 213', 'GE 105', 'GE 107'],
        mix: { stable: 18, declining: 7, sudden: 5 } },
];

// Assessment plan per enrollment: week, type, title, max score
var ASSESSMENTS = [
    [1, 'quiz', 'Quiz 1', 20], [2, 'activity', 'Activity 1', 50], [3, 'quiz', 'Quiz 2', 20],
    [4, 'activity', 'Activity 2', 50], [5, 'quiz', 'Quiz 3', 20], [6, 'activity', 'Activity 3', 50],
    [7, 'quiz', 'Quiz 4', 20], [8, 'exam', 'Midterm Exam', 100],
];

function makeProfile(pattern) {
    if (pattern === 'stable') {
        return { pattern: pattern, p0: between(0.88, 0.98), p1: null, base: between(70, 93), drop: 0,
            m0: between(0, 0.08), m1: null, goneFrom: 99 };
    }
    if (pattern === 'declining') {
        return { pattern: pattern, p0: between(0.92, 0.98), p1: between(0.45, 0.65), base: between(78, 90),
            drop: between(22, 35), m0: 0.03, m1: between(0.35, 0.55), goneFrom: 99 };
    }
    // sudden absence: normal, then stops attending and submitting from week 5, 6 or 7
    return { pattern: pattern, p0: between(0.88, 0.97), p1: null, base: between(72, 90), drop: 0,
        m0: between(0, 0.06), m1: null, goneFrom: 5 + Math.floor(rnd() * 3) };
}
function at(pr, w) {
    var t = (w - 1) / (WEEKS - 1);
    return {
        gone: w >= pr.goneFrom,
        present: pr.p1 === null ? pr.p0 : pr.p0 + (pr.p1 - pr.p0) * t,
        score: pr.base - pr.drop * t,
        miss: pr.m1 === null ? pr.m0 : pr.m0 + (pr.m1 - pr.m0) * t,
    };
}

var faculty = userId('gabay.faculty');
var studentRole = new GlideRecord('sys_user_role');
studentRole.get('name', 'x_2252533_gabay.student');
var usedNames = { 'Juan|Dela Cruz': true };
var totals = { users: 0, student: 0, enrollment: 0, attendance: 0, assessment: 0 };
var stats = {}; // per pattern (plus Juan on his own), for the summary
function newStat() { return { n: 0, attEarly: [0, 0], attLate: [0, 0], scoreEarly: [0, 0], scoreLate: [0, 0], missed: 0 }; }
function bump(targets, key, value) {
    for (var b = 0; b < targets.length; b++) { targets[b][key][0] += value; targets[b][key][1]++; }
}
var seq = 0;

for (var r = 0; r < ROSTERS.length; r++) {
    var R = ROSTERS[r];
    var adviser = userId(R.adviser);
    if (!adviser) throw new Error('adviser user ' + R.adviser + ' not found; seed aborted');
    var patterns = [];
    for (var k in R.mix) for (var c = 0; c < R.mix[k]; c++) patterns.push(k);
    shuffle(patterns);
    if (r === 0) { // Juan goes first under Adviser A, always declining
        patterns.splice(patterns.indexOf('declining'), 1);
        patterns.unshift('declining');
    }

    for (var i = 0; i < patterns.length; i++) {
        seq++;
        var isJuan = (seq === 1);
        var first, last, uid;
        if (isJuan) {
            first = 'Juan'; last = 'Dela Cruz';
            uid = userId('gabay.student.juan');
            if (!uid) throw new Error('user gabay.student.juan not found; seed aborted');
        } else {
            do { first = pick(FIRST); last = pick(LAST); } while (usedNames[first + '|' + last]);
            usedNames[first + '|' + last] = true;
            var uname = USER_PREFIX + pad(seq, 4);
            upsert('sys_user', 'user_name', uname, {
                first_name: first, last_name: last, email: uname + '@example.com', active: 'true',
            });
            uid = userId(uname);
            totals.users++;
            if (studentRole.isValidRecord()) {
                var link = new GlideRecord('sys_user_has_role');
                link.addQuery('user', uid);
                link.addQuery('role', studentRole.getUniqueValue());
                link.query();
                if (!link.hasNext()) {
                    link.initialize(); link.setValue('user', uid); link.setValue('role', studentRole.getUniqueValue());
                    mustWrite(link.insert(), 'sys_user_has_role', link);
                }
            }
        }

        var pr = makeProfile(patterns[i]);
        if (isJuan) { pr.p0 = 0.97; pr.p1 = 0.45; pr.base = 86; pr.drop = 34; pr.m1 = 0.55; }

        var sid = insert('student', {
            student_id: ID_PREFIX + pad(seq, 4), user: uid, program: R.program, year_level: 2,
            section: R.section, adviser: adviser, ai_consent: (isJuan || rnd() < 0.85) ? 'true' : 'false',
            active: 'true',
        });
        totals.student++;

        var targets = [stats[pr.pattern] || (stats[pr.pattern] = newStat())];
        if (isJuan) targets.push(stats['Juan (GBY-0001)'] = newStat());

        for (var tn = 0; tn < targets.length; tn++) targets[tn].n++;

        var nCourses = rnd() < 0.5 ? 5 : 4;
        for (var ci = 0; ci < nCourses; ci++) {
            var eid = insert('enrollment', {
                student: sid, course_code: R.courses[ci], term: TERM, section: R.section, instructor: faculty,
            });
            totals.enrollment++;
            var skill = noise(4);
            var days = (ci % 2 === 0) ? [0, 2] : [1, 3]; // Mon/Wed or Tue/Thu

            for (var w = 1; w <= WEEKS; w++) {
                var x = at(pr, w);
                for (var d = 0; d < days.length; d++) {
                    var status;
                    if (x.gone) status = 'absent';
                    else {
                        var roll = rnd();
                        if (roll < x.present * 0.88) status = 'present';
                        else if (roll < x.present) status = 'late';
                        else status = rnd() < 0.15 ? 'excused' : 'absent';
                    }
                    insert('attendance', { enrollment: eid, class_date: ymd(addDays(weekMonday(w), days[d])), status: status });
                    totals.attendance++;
                    var attended = (status === 'present' || status === 'late') ? 1 : 0;
                    if (w <= 2) bump(targets, 'attEarly', attended);
                    if (w >= WEEKS - 1) bump(targets, 'attLate', attended);
                }
            }

            for (var a = 0; a < ASSESSMENTS.length; a++) {
                var A = ASSESSMENTS[a];
                var xw = at(pr, A[0]);
                var due = addDays(weekMonday(A[0]), 4); // Friday of that week
                var submitted = !xw.gone && (A[1] === 'exam' || rnd() >= xw.miss);
                var rec = { enrollment: eid, assessment_type: A[1], title: A[2], max_score: A[3],
                    due_date: ymd(due), submitted: submitted ? 'true' : 'false' };
                if (submitted) {
                    var pct = clamp(xw.score + skill + noise(7), 35, 100);
                    rec.score = Math.round(pct * A[3] / 100);
                    var on = addDays(due, -Math.floor(rnd() * 3));
                    rec.submitted_on = ymd(on) + ' ' + pad(8 + Math.floor(rnd() * 15)) + ':' + pad(Math.floor(rnd() * 60)) + ':00';
                    if (A[0] <= 3) bump(targets, 'scoreEarly', pct);
                    if (A[0] >= 6) bump(targets, 'scoreLate', pct);
                } else {
                    for (var tg = 0; tg < targets.length; tg++) targets[tg].missed++;
                }
                insert('assessment', rec);
                totals.assessment++;
            }
        }
    }
}

// =====================================================================
// 4. Summary
// =====================================================================
function pctOf(pair) { return pair[1] ? Math.round(100 * pair[0] / pair[1]) + '%' : '-'; }
function avgOf(pair) { return pair[1] ? Math.round(pair[0] / pair[1]) + '%' : '-'; }
gs.info('DATES week 1 starts ' + ymd(weekMonday(1)) + ', week 8 ends ' + ymd(lastFriday) + ', term "' + TERM + '"');
gs.info('CREATED ' + JSON.stringify(totals));
for (var p in stats) {
    var S = stats[p];
    gs.info('PATTERN ' + p + ': students=' + S.n +
        ' | attendance wk1-2 ' + pctOf(S.attEarly) + ' -> wk7-8 ' + pctOf(S.attLate) +
        ' | avg score wk1-3 ' + avgOf(S.scoreEarly) + ' -> wk6-8 ' + avgOf(S.scoreLate) +
        ' | missed submissions ' + S.missed);
}
