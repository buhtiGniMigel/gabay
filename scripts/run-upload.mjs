// Uploads one file to GABAY on the PDI exactly as the portal page does (same GabayUpload code, same
// checks), but as a named test user and processed immediately, then prints the batch result and the
// rejected lines. Used for testing and for the Phase 8 verification run.
//
//   node scripts/run-upload.mjs --as gabay.faculty --type roster --file docs/samples/roster-it-2a.csv
//   node scripts/run-upload.mjs --as gabay.faculty.b --type attendance --file docs/samples/attendance-cs-2a.csv --term "TEST upload"
// Options: --term (default "1st Sem AY 2026-2027"), --auth (default pdi)
//
// The CLI sometimes sends a script twice; a one-time request ID makes the second copy do nothing.
// It writes data (users, students, enrollments, attendance, assessments, an Upload Batch) like a real upload.

import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename } from 'node:path';
import { randomUUID } from 'node:crypto';

const args = process.argv.slice(2);
const opt = { as: '', type: '', file: '', term: '1st Sem AY 2026-2027', auth: 'pdi' };
for (let i = 0; i < args.length; i++) {
    const k = args[i].replace(/^--/, '');
    if (!(k in opt)) { console.error('Unknown option: ' + args[i]); process.exit(2); }
    opt[k] = args[++i] ?? '';
}
if (!/^[a-z0-9._-]{1,60}$/i.test(opt.as)) { console.error('--as <user_name> is required'); process.exit(2); }
if (!['roster', 'attendance', 'assessment'].includes(opt.type)) { console.error('--type roster|attendance|assessment'); process.exit(2); }
if (!opt.file) { console.error('--file is required'); process.exit(2); }
if (!/^[A-Za-z0-9 ._-]{1,40}$/.test(opt.term)) { console.error('Invalid --term'); process.exit(2); }
if (!/^[A-Za-z0-9_-]{1,40}$/.test(opt.auth)) { console.error('Invalid --auth'); process.exit(2); }

const base64 = readFileSync(opt.file).toString('base64');
const script = `
var AS = ${JSON.stringify(opt.as)}, TYPE = ${JSON.stringify(opt.type)}, TERM = ${JSON.stringify(opt.term)};
var NAME = ${JSON.stringify(basename(opt.file))}, B64 = ${JSON.stringify(base64)}, REQ = ${JSON.stringify(randomUUID())};
var u = new GlideRecord('sys_user');
if (!u.get('user_name', AS)) { gs.info('RESULT user ' + AS + ' not found'); }
else {
    var up = new x_2252533_gabay.GabayUpload();
    var c = up.createBatch(TYPE, TERM, NAME, B64, u.getUniqueValue(), { queue: false, requestId: REQ });
    if (!c.ok) gs.info('RESULT not accepted: ' + c.error);
    else if (c.duplicate) gs.info('RESULT duplicate copy of this request; ' + c.number + ' is handled by the first copy');
    else {
        var t0 = new Date().getTime();
        up.process(c.batchId);
        var d = up.batchDetail(c.batchId, u.getUniqueValue());
        gs.info('RESULT ' + d.number + ' ' + d.status + ' in ' + Math.round((new Date().getTime() - t0) / 1000) + ' s: ' + d.message);
        var b = new GlideRecord('x_2252533_gabay_upload_batch');
        b.get(c.batchId);
        gs.info('RESULT loaded with: ' + b.getDisplayValue('method') + '; import set ' + b.getDisplayValue('import_set'));
        for (var i = 0; i < d.errors.length && i < 50; i++) gs.info('REJECTED line ' + d.errors[i].line + ' ' + d.errors[i].student_id + ': ' + d.errors[i].reason);
        if (d.errors.length > 50) gs.info('REJECTED ... and ' + (d.errors.length - 50) + ' more');
    }
}`;
const reason = `GABAY upload ${opt.type} ${basename(opt.file)} as ${opt.as} (${opt.term})`;
const r = spawnSync('npx', ['now-sdk', 'exec', '--auth', opt.auth, '--timeout', '1800000', '--reason', `"${reason}"`], {
    input: script, stdio: ['pipe', 'inherit', 'inherit'], shell: true,
});
process.exit(r.status ?? 1);
