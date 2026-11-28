// Compares docs/samples/*.csv with fingerprints printed by scripts/check-samples-vs-pdi.js (read-only).
//
//   now-sdk exec --file scripts/check-samples-vs-pdi.js --auth pdi > pdi-fingerprints.txt
//   node scripts/compare-samples.mjs pdi-fingerprints.txt
//
// Builds the same canonical text per student from the CSVs, hashes it with SHA-256 and reports every
// student whose fingerprint differs. Exit code 0 = all 60 match.

import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'samples');
const fpFile = process.argv[2];
if (!fpFile) { console.error('usage: node scripts/compare-samples.mjs <fingerprints file>'); process.exit(2); }

function parseCsv(text) {
    const rows = [];
    let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (q) {
            if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch;
        } else if (ch === '"') q = true;
        else if (ch === ',') { row.push(cell); cell = ''; }
        else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
        else if (ch !== '\r') cell += ch;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    const [h, ...data] = rows;
    return data.map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])));
}
const read = (prefix) => readdirSync(DIR).filter((f) => f.startsWith(prefix) && f.endsWith('.csv'))
    .flatMap((f) => parseCsv(readFileSync(join(DIR, f), 'utf8')));
const num = (v) => (v === '' || v === undefined ? '' : String(parseFloat(v)));

const S = {};
for (const r of read('roster-')) {
    const s = S[r.student_id] || (S[r.student_id] = { courses: [], att: [], asm: [] });
    s.roster = [r.student_id, r.first_name, r.last_name, r.email.toLowerCase(), r.program, num(r.year_level), r.section,
        r.adviser_email.toLowerCase(), r.ai_consent === 'Y' ? 'Y' : 'N'].join('|');
    s.courses.push(r.course_code + '|' + r.section);
}
for (const r of read('attendance-')) S[r.student_id].att.push([r.course_code, r.section, r.class_date, r.status].join('|'));
for (const r of read('assessments-')) {
    S[r.student_id].asm.push([r.course_code, r.section, r.type, r.title, r.submitted === 'Y' ? num(r.score) : '',
        num(r.max_score), r.due_date, r.submitted, r.submitted_on].join('|'));
}

const local = {};
for (const id in S) {
    const s = S[id];
    s.courses.sort(); s.att.sort(); s.asm.sort();
    const text = s.roster + '\n' + s.courses.join('\n') + '\n' + s.att.join('\n') + '\n' + s.asm.join('\n');
    local[id] = { hash: createHash('sha256').update(text, 'utf8').digest('hex'), roster: s.roster };
}

const pdi = {};
for (const line of readFileSync(fpFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/FP\|(GBY-\d+)\|([0-9a-fA-F]{64})\|(.*)$/);
    if (m) pdi[m[1]] = { hash: m[2].toLowerCase(), roster: m[3] };
    const o = line.match(/(ENR\|.*|TOTALS\|.*)$/);
    if (o) console.log('PDI ' + o[1]);
}

let bad = 0;
const ids = [...new Set([...Object.keys(local), ...Object.keys(pdi)])].sort();
for (const id of ids) {
    if (!pdi[id]) { bad++; console.log('ONLY IN SAMPLES ' + id); continue; }
    if (!local[id]) { bad++; console.log('ONLY IN PDI     ' + id); continue; }
    if (pdi[id].hash !== local[id].hash) {
        bad++;
        console.log('DIFFERENT       ' + id + (pdi[id].roster !== local[id].roster
            ? '\n  pdi:     ' + pdi[id].roster + '\n  samples: ' + local[id].roster : ' (roster same; records differ)'));
    }
}
console.log((ids.length - bad) + ' of ' + ids.length + ' students match' + (bad ? ', ' + bad + ' differ' : ''));
process.exit(bad ? 1 : 0);
