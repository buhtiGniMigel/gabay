// Phase 8: builds the three GABAY upload templates (.xlsx) and the script include that serves them.
// Runs locally with Node; does not touch the PDI. Re-run after changing a column or an instruction:
//
//   node scripts/make-templates.mjs
//
// Writes:
//   docs/templates/gabay-roster-template.xlsx, -attendance-, -assessments-   (sheet 1 = columns + one
//       example row, sheet 2 = Instructions; every cell is text so Excel does not reformat dates or IDs)
//   src/server/upload/GabayTemplates.server.js   the same files as base64, so the portal page can offer
//       them as downloads (Fluent cannot attach files to records). Then build and deploy as usual.
//
// The example rows use student ID EXAMPLE-001, which GabayUpload always rejects ("delete the example row").

import ExcelJS from 'exceljs';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs', 'templates');

const COMMON_RULES = [
    'Keep the first row (the column names) exactly as it is. Column order does not matter; extra columns are ignored.',
    'Delete the example row (student ID EXAMPLE-001) before you upload. It is always rejected.',
    'Upload the file on the GABAY portal page "Upload class records". Pick the template and the term there.',
    'Save as .xlsx or .csv. Only the first sheet is read; this Instructions sheet is ignored.',
    'You can upload the same file again after fixing rejected lines: accepted lines are updated, never duplicated.',
    'Faculty can only upload for sections they teach. GABAY admins can upload for any section.',
    'Use fake data only while GABAY is a capstone demo. Never real student records.',
];

const TEMPLATES = [
    {
        key: 'roster', file: 'gabay-roster-template.xlsx', title: 'Class roster',
        columns: [
            ['student_id', 'Required. The school student ID, up to 40 letters, numbers, dot, dash or underscore.'],
            ['course_code', 'Required, e.g. IT 211. One line per student per course.'],
            ['section', 'Required, e.g. IT-2A.'],
        ],
        example: ['EXAMPLE-001', 'IT 211', 'IT-2A'],
        rules: [
            'Upload the roster first. Attendance and assessments only attach to students on a roster for that course and section.',
            'A GABAY admin must register students and approve teaching assignments first.',
            'The roster records enrollments only. Manage student information and consent through the registrar.',
        ],
    },
    {
        key: 'attendance', file: 'gabay-attendance-template.xlsx', title: 'Attendance',
        columns: [
            ['student_id', 'Required. Must already be on your roster for this course and section.'],
            ['course_code', 'Required.'],
            ['section', 'Required.'],
            ['class_date', 'Required. yyyy-mm-dd, e.g. 2026-10-05. Not in the future, and inside the term.'],
            ['status', 'Required. present, late, absent or excused.'],
        ],
        example: ['EXAMPLE-001', 'IT 211', 'IT-2A', '2026-10-05', 'present'],
        rules: [
            'One line per student per class meeting. Uploading the same student, course, section and date again updates the status.',
            'Excused absences do not count against the student\'s attendance rate.',
        ],
    },
    {
        key: 'assessment', file: 'gabay-assessments-template.xlsx', title: 'Assessments',
        columns: [
            ['student_id', 'Required. Must already be on your roster for this course and section.'],
            ['course_code', 'Required.'],
            ['section', 'Required.'],
            ['assessment_id', 'Required. Stable ID from the gradebook, up to 64 letters, numbers, dots, dashes or underscores. Keep the same ID when renaming or correcting an assessment.'],
            ['type', 'Required. quiz, exam, project or activity.'],
            ['title', 'Required, up to 100 characters, e.g. Quiz 1.'],
            ['score', 'Required when submitted is Y: a number from 0 to max_score. Leave blank when submitted is N.'],
            ['max_score', 'Required. A number above 0.'],
            ['due_date', 'Required. yyyy-mm-dd, inside the term.'],
            ['submitted', 'Required. Y or N.'],
            ['submitted_on', 'Required when submitted is Y. yyyy-mm-dd hh:mm in Philippine time, e.g. 2026-10-08 21:30. Not in the future.'],
        ],
        example: ['EXAMPLE-001', 'IT 211', 'IT-2A', 'demo-quiz-1', 'quiz', 'Quiz 1', '15', '20', '2026-10-09', 'Y', '2026-10-08 21:30'],
        rules: [
            'One line per student per assessment. A missed submission is a line with submitted = N and a blank score.',
        ],
    },
];

async function build(t) {
    const wb = new ExcelJS.Workbook();
    wb.creator = 'GABAY';
    wb.created = new Date(Date.UTC(2026, 10, 29));
    wb.modified = wb.created;

    const ws = wb.addWorksheet('Template');
    ws.columns = t.columns.map(([name]) => ({ header: name, key: name, width: Math.max(14, name.length + 4), style: { numFmt: '@' } }));
    ws.addRow(t.example);
    ws.getRow(1).font = { bold: true };
    ws.views = [{ state: 'frozen', ySplit: 1 }];
    // Text format on the whole column, so typed dates and IDs like 0012 stay as typed
    for (let c = 1; c <= t.columns.length; c++) {
        ws.getColumn(c).numFmt = '@';
        for (let r = 1; r <= 2; r++) ws.getCell(r, c).value = String(ws.getCell(r, c).value ?? '');
    }

    const ins = wb.addWorksheet('Instructions');
    ins.getColumn(1).width = 18;
    ins.getColumn(2).width = 110;
    ins.addRow(['GABAY ' + t.title.toLowerCase() + ' template']).font = { bold: true, size: 14 };
    ins.addRow([]);
    ins.addRow(['Column', 'What to put in it']).font = { bold: true };
    for (const [name, text] of t.columns) ins.addRow([name, text]);
    ins.addRow([]);
    ins.addRow(['Rules']).font = { bold: true };
    for (const rule of t.rules.concat(COMMON_RULES)) ins.addRow(['', rule]);
    ins.eachRow((row) => { row.alignment = { wrapText: true, vertical: 'top' }; });

    return Buffer.from(await wb.xlsx.writeBuffer());
}

mkdirSync(OUT, { recursive: true });
const served = {};
for (const t of TEMPLATES) {
    const buf = await build(t);
    writeFileSync(join(OUT, t.file), buf);
    served[t.key] = { fileName: t.file, base64: buf.toString('base64') };
    console.log('wrote docs/templates/' + t.file + ' (' + buf.length + ' bytes)');
}

const js = `// GENERATED by scripts/make-templates.mjs. Do not edit by hand; edit the generator and re-run it.
// The three GABAY upload templates (.xlsx) as base64, served by the portal page "Upload class records".
//   new x_2252533_gabay.GabayTemplates().get('roster')  // { fileName, contentType, base64 } or null
var GabayTemplates = Class.create();

GabayTemplates.FILES = ${JSON.stringify(served, null, 4)};

GabayTemplates.prototype = {
    initialize: function () {},

    get: function (key) {
        var f = GabayTemplates.FILES[key];
        if (!f) return null;
        return { fileName: f.fileName, contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', base64: f.base64 };
    },

    type: 'GabayTemplates',
};
`;
writeFileSync(join(ROOT, 'src', 'server', 'upload', 'GabayTemplates.server.js'), js, 'utf8');
console.log('wrote src/server/upload/GabayTemplates.server.js');
