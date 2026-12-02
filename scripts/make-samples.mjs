// Phase 8: writes the GABAY sample upload files. ALL DATA IS FAKE.
// Runs locally with Node. It does not touch the PDI.
//
//   node scripts/make-samples.mjs                          # week 8 ends 2026-11-27 (the data now in the PDI)
//   node scripts/make-samples.mjs --week8-ends 2026-12-04  # shift every date to another Friday
//
// This is the old scripts/seed-data.js (Phase 3) turned into a file generator. It keeps the same random
// generator, the same seed number and the SAME ORDER OF RANDOM CALLS, so it produces the same 60
// students, patterns, scores, dates and AI consent flags, with Juan Dela Cruz as GBY-0001.
// Do not reorder or remove any rnd() call below, or every student after it changes.
//
// Output (docs/samples/):
//   roster-it-2a.csv, attendance-it-2a.csv, assessments-it-2a.csv   uploaded by Test Faculty
//   roster-cs-2a.csv, attendance-cs-2a.csv, assessments-cs-2a.csv   uploaded by Test Faculty B
//   bad-rows.csv   3 assessment rows that must be rejected, uploaded by Test Faculty
//   manifest.json  counts and the pattern of each student, for the "same 25 cases" check
//
// The 10 support services that seed-data.js also created now live in scripts/seed-services.js.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'samples');
const ID_PREFIX = 'GBY-';
const USER_PREFIX = 'gby.student.';
const WEEKS = 8;

// ---------- arguments ----------
let week8Ends = '2026-11-27';
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--week8-ends') week8Ends = argv[++i];
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(week8Ends || '')) throw new Error('--week8-ends must be yyyy-mm-dd');

// ---------- deterministic random numbers (Park-Miller), unchanged from seed-data.js ----------
let _seed = 20261128;
function rnd() { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; }
function between(a, b) { return a + (b - a) * rnd(); }
function noise(sd) { return (rnd() + rnd() + rnd() - 1.5) * 2 * sd; }
function pick(arr) { return arr[Math.floor(rnd() * arr.length)]; }
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
}
function clamp(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }

// ---------- dates ----------
function pad(n, w) { let s = String(n); while (s.length < (w || 2)) s = '0' + s; return s; }
function ymd(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
function addDays(d, n) { return new Date(d.getTime() + n * 86400000); }
const [fy, fm, fd] = week8Ends.split('-').map(Number);
const lastFriday = new Date(Date.UTC(fy, fm - 1, fd));
if (lastFriday.getUTCDay() !== 5) throw new Error(week8Ends + ' is not a Friday');
function weekMonday(w) { return addDays(lastFriday, -4 - 7 * (WEEKS - w)); }

// ---------- data, unchanged from seed-data.js ----------
const FIRST = ['Maria', 'Jose', 'Angelica', 'Mark', 'Kristine', 'John Paul', 'Mary Grace', 'Carlo', 'Jasmine', 'Miguel',
    'Patricia', 'Rafael', 'Camille', 'Joshua', 'Bea', 'Paolo', 'Nicole', 'Christian', 'Andrea', 'Gabriel',
    'Princess', 'Jerome', 'Rhea', 'Kenneth', 'Janelle', 'Ramon', 'Lovely', 'Vincent', 'Erika', 'Adrian',
    'Shiela', 'Bryan', 'Joanna', 'Francis', 'Danica', 'Lorenzo', 'Katrina', 'Emmanuel', 'Hazel', 'Renz'];
const LAST = ['Santos', 'Reyes', 'Cruz', 'Bautista', 'Ocampo', 'Garcia', 'Mendoza', 'Torres', 'Castillo', 'Flores',
    'Villanueva', 'Ramos', 'Castro', 'Rivera', 'Aquino', 'Navarro', 'Salazar', 'Mercado', 'Aguilar', 'Pascual',
    'Domingo', 'Gonzales', 'Fernandez', 'Manalo', 'Soriano', 'Valdez', 'Dizon', 'Gutierrez', 'Tolentino', 'Evangelista',
    'Cabrera', 'Panganiban', 'Lacson', 'Samonte', 'Magbanua', 'Macaraeg', 'Esguerra', 'Buenaventura', 'Sison', 'Lim'];

const ROSTERS = [
    { file: 'it-2a', adviser: 'gabay.adviser.a@example.com', program: 'BS Information Technology', section: 'IT-2A',
        courses: ['IT 211', 'IT 212', 'IT 213', 'GE 105', 'GE 107'],
        mix: { stable: 18, declining: 8, sudden: 4 } },
    { file: 'cs-2a', adviser: 'gabay.adviser.b@example.com', program: 'BS Computer Science', section: 'CS-2A',
        courses: ['CS 211', 'CS 212', 'CS 213', 'GE 105', 'GE 107'],
        mix: { stable: 18, declining: 7, sudden: 5 } },
];

// Assessment plan per enrollment: week, type, title, max score
const ASSESSMENTS = [
    [1, 'quiz', 'Quiz 1', 20], [2, 'activity', 'Activity 1', 50], [3, 'quiz', 'Quiz 2', 20],
    [4, 'activity', 'Activity 2', 50], [5, 'quiz', 'Quiz 3', 20], [6, 'activity', 'Activity 3', 50],
    [7, 'quiz', 'Quiz 4', 20], [8, 'exam', 'Midterm Exam', 100],
];

function makeProfile(pattern) {
    if (pattern === 'stable') {
        return { pattern, p0: between(0.88, 0.98), p1: null, base: between(70, 93), drop: 0,
            m0: between(0, 0.08), m1: null, goneFrom: 99 };
    }
    if (pattern === 'declining') {
        return { pattern, p0: between(0.92, 0.98), p1: between(0.45, 0.65), base: between(78, 90),
            drop: between(22, 35), m0: 0.03, m1: between(0.35, 0.55), goneFrom: 99 };
    }
    return { pattern, p0: between(0.88, 0.97), p1: null, base: between(72, 90), drop: 0,
        m0: between(0, 0.06), m1: null, goneFrom: 5 + Math.floor(rnd() * 3) };
}
function at(pr, w) {
    const t = (w - 1) / (WEEKS - 1);
    return {
        gone: w >= pr.goneFrom,
        present: pr.p1 === null ? pr.p0 : pr.p0 + (pr.p1 - pr.p0) * t,
        score: pr.base - pr.drop * t,
        miss: pr.m1 === null ? pr.m0 : pr.m0 + (pr.m1 - pr.m0) * t,
    };
}

// ---------- CSV ----------
function cell(v) {
    const s = v === null || v === undefined ? '' : String(v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function csv(header, rows) {
    return [header, ...rows.map((r) => header.map((h) => h === 'assessment_id' ? demoAssessmentId(r.title) : r[h]))]
        .map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}
function demoAssessmentId(title) {
    return 'demo-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
const H_ROSTER = ['student_id', 'course_code', 'section'];
const H_ATT = ['student_id', 'course_code', 'section', 'class_date', 'status'];
const H_ASM = ['student_id', 'course_code', 'section', 'assessment_id', 'type', 'title', 'score', 'max_score', 'due_date', 'submitted',
    'submitted_on'];

// ---------- generate (same loop and rnd() order as seed-data.js) ----------
const usedNames = { 'Juan|Dela Cruz': true };
const files = {};
const manifest = { week8_ends: week8Ends, week1_starts: ymd(weekMonday(1)), students: [], totals: {} };
let seq = 0;

for (let r = 0; r < ROSTERS.length; r++) {
    const R = ROSTERS[r];
    const roster = [], att = [], asm = [];
    const patterns = [];
    for (const k in R.mix) for (let c = 0; c < R.mix[k]; c++) patterns.push(k);
    shuffle(patterns);
    if (r === 0) {
        patterns.splice(patterns.indexOf('declining'), 1);
        patterns.unshift('declining');
    }

    for (let i = 0; i < patterns.length; i++) {
        seq++;
        const isJuan = (seq === 1);
        let first, last, email;
        if (isJuan) {
            first = 'Juan'; last = 'Dela Cruz'; email = 'gabay.student.juan@example.com';
        } else {
            do { first = pick(FIRST); last = pick(LAST); } while (usedNames[first + '|' + last]);
            usedNames[first + '|' + last] = true;
            email = USER_PREFIX + pad(seq, 4) + '@example.com';
        }

        const pr = makeProfile(patterns[i]);
        if (isJuan) { pr.p0 = 0.97; pr.p1 = 0.45; pr.base = 86; pr.drop = 34; pr.m1 = 0.55; }

        const studentId = ID_PREFIX + pad(seq, 4);
        const consent = (isJuan || rnd() < 0.85) ? 'Y' : 'N'; // same short-circuit as the seed: Juan uses no rnd()
        manifest.students.push({ student_id: studentId, name: first + ' ' + last, section: R.section,
            pattern: pr.pattern, ai_consent: consent });

        const nCourses = rnd() < 0.5 ? 5 : 4;
        for (let ci = 0; ci < nCourses; ci++) {
            const course = R.courses[ci];
            roster.push({ student_id: studentId, first_name: first, last_name: last, email, program: R.program,
                year_level: 2, course_code: course, section: R.section, adviser_email: R.adviser, ai_consent: consent });
            const skill = noise(4);
            const days = (ci % 2 === 0) ? [0, 2] : [1, 3];

            for (let w = 1; w <= WEEKS; w++) {
                const x = at(pr, w);
                for (let d = 0; d < days.length; d++) {
                    let status;
                    if (x.gone) status = 'absent';
                    else {
                        const roll = rnd();
                        if (roll < x.present * 0.88) status = 'present';
                        else if (roll < x.present) status = 'late';
                        else status = rnd() < 0.15 ? 'excused' : 'absent';
                    }
                    att.push({ student_id: studentId, course_code: course, section: R.section,
                        class_date: ymd(addDays(weekMonday(w), days[d])), status });
                }
            }

            for (let a = 0; a < ASSESSMENTS.length; a++) {
                const A = ASSESSMENTS[a];
                const xw = at(pr, A[0]);
                const due = addDays(weekMonday(A[0]), 4);
                const submitted = !xw.gone && (A[1] === 'exam' || rnd() >= xw.miss);
                const rec = { student_id: studentId, course_code: course, section: R.section, type: A[1],
                    title: A[2], score: '', max_score: A[3], due_date: ymd(due), submitted: submitted ? 'Y' : 'N',
                    submitted_on: '' };
                if (submitted) {
                    const pct = clamp(xw.score + skill + noise(7), 35, 100);
                    rec.score = Math.round(pct * A[3] / 100);
                    const on = addDays(due, -Math.floor(rnd() * 3));
                    rec.submitted_on = ymd(on) + ' ' + pad(8 + Math.floor(rnd() * 15)) + ':' + pad(Math.floor(rnd() * 60)) + ':00';
                }
                asm.push(rec);
            }
        }
    }
    files['roster-' + R.file + '.csv'] = csv(H_ROSTER, roster);
    files['attendance-' + R.file + '.csv'] = csv(H_ATT, att);
    files['assessments-' + R.file + '.csv'] = csv(H_ASM, asm);
    manifest.totals[R.section] = { roster_rows: roster.length, attendance_rows: att.length, assessment_rows: asm.length };
}

// ---------- bad rows: uploaded by Test Faculty (owner of IT-2A, not CS-2A) ----------
const quiz4Due = ymd(addDays(weekMonday(7), 4));
const cs = manifest.students.find((s) => s.section === 'CS-2A');
files['bad-rows.csv'] = csv(H_ASM, [
    // 1. unknown student
    { student_id: 'GBY-9999', course_code: 'IT 211', section: 'IT-2A', type: 'quiz', title: 'Quiz 4', score: 15,
        max_score: 20, due_date: quiz4Due, submitted: 'Y', submitted_on: quiz4Due + ' 09:00:00' },
    // 2. score over max (Juan)
    { student_id: 'GBY-0001', course_code: 'IT 211', section: 'IT-2A', type: 'quiz', title: 'Quiz 4', score: 25,
        max_score: 20, due_date: quiz4Due, submitted: 'Y', submitted_on: quiz4Due + ' 09:00:00' },
    // 3. another instructor's section (CS-2A belongs to Test Faculty B)
    { student_id: cs.student_id, course_code: 'CS 211', section: 'CS-2A', type: 'quiz', title: 'Quiz 4', score: 18,
        max_score: 20, due_date: quiz4Due, submitted: 'Y', submitted_on: quiz4Due + ' 09:00:00' },
]);

// ---------- write ----------
mkdirSync(OUT, { recursive: true });
for (const name in files) writeFileSync(join(OUT, name), files[name], 'utf8');
const byPattern = {};
for (const s of manifest.students) byPattern[s.pattern] = (byPattern[s.pattern] || 0) + 1;
manifest.patterns = byPattern;
manifest.no_consent = manifest.students.filter((s) => s.ai_consent === 'N').map((s) => s.student_id);
writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log('week 1 starts ' + manifest.week1_starts + ', week 8 ends ' + week8Ends);
console.log('students ' + manifest.students.length + ' ' + JSON.stringify(byPattern));
console.log('no AI consent (' + manifest.no_consent.length + '): ' + manifest.no_consent.join(', '));
console.log('rows ' + JSON.stringify(manifest.totals));
console.log('wrote ' + Object.keys(files).length + ' CSV files + manifest.json to docs/samples/');
