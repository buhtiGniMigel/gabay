// Generates AI case summaries for pending open cases in batches, one Gemini call per case, and reports
// which model answered each case. Used for the Phase 8 verification run and to resume after a quota reset.
//
//   node scripts/ai-batch.mjs --list                 READ-ONLY: pending open cases and their consent
//   node scripts/ai-batch.mjs --batches 10,10,4      process pending cases in that many batches
//   node scripts/ai-batch.mjs --wait-only            only wait for earlier runs to finish, then exit (no AI calls)
// Options: --auth (default pdi)
//
// Rules:
// - Only cases with AI status "pending" are touched (no force), so a duplicate copy of a script sent by
//   the CLI skips cases that are already done. Each run gets a fixed list of case numbers.
// - "retry" (all models busy or out of quota, HTTP 429/503, or a timeout): STOP everything. That case stays pending
//   (GabayAI only falls back after 3 busy attempts on the same case; each run makes at most one).
// - "queued" (GABAY's own 8-calls-a-minute budget): wait 65 s and continue the same batch.
// - Students without AI consent get the template, as designed (no Gemini call).
// - One run at a time: a run waits for any earlier run to finish, both on this computer (lock file
//   scripts/.ai-batch.lock) and on the PDI (no case may be 'processing' with a fresh GabayAI lock).
//   GabayAI's own per-case lock still protects against the queue worker and the Generate button.

import { spawnSync } from 'node:child_process'
import { openSync, closeSync, writeSync, readFileSync, unlinkSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const args = process.argv.slice(2)
const opt = { list: false, waitOnly: false, batches: '', auth: 'pdi' }
for (let i = 0; i < args.length; i++) {
    if (args[i] === '--list') opt.list = true
    else if (args[i] === '--wait-only') opt.waitOnly = true
    else if (args[i] === '--batches') opt.batches = args[++i] ?? ''
    else if (args[i] === '--auth') opt.auth = args[++i] ?? ''
    else { console.error('Unknown option: ' + args[i]); process.exit(2) }
}
if (!/^[A-Za-z0-9_-]{1,40}$/.test(opt.auth)) { console.error('Invalid --auth'); process.exit(2) }
if (!opt.list && !opt.waitOnly && !/^\d+(,\d+)*$/.test(opt.batches)) { console.error('--list or --batches 10,10,4'); process.exit(2) }

function exec(script, reason) {
    const r = spawnSync('npx', ['now-sdk', 'exec', '--auth', opt.auth, '--timeout', '900000', '--reason', `"${reason}"`], {
        input: script, encoding: 'utf8', shell: true, maxBuffer: 64 * 1024 * 1024,
    })
    const out = (r.stdout || '') + (r.stderr || '')
    if (r.status !== 0) { process.stderr.write(out); process.exit(r.status ?? 1) }
    return out.split(/\r?\n/).map((l) => (l.match(/(AIB\|.*)$/) || [])[1]).filter(Boolean)
}

const LIST = `
var c = new GlideRecord('x_2252533_gabay_at_risk_case');
c.addQuery('active', true); c.addQuery('ai_status', 'pending'); c.orderBy('number'); c.query();
while (c.next()) gs.info('AIB|' + c.getValue('number') + '|' + c.student.student_id + '|' + c.getValue('risk_level') +
    '|' + (c.student.ai_consent.toString() === 'true' || c.student.ai_consent.toString() === '1'));`

function processScript(numbers) {
    return `
var NUMS = ${JSON.stringify(numbers)};
var ai = new x_2252533_gabay.GabayAI();
for (var i = 0; i < NUMS.length; i++) {
    var c = new GlideRecord('x_2252533_gabay_at_risk_case');
    if (!c.get('number', NUMS[i])) { gs.info('AIB|' + NUMS[i] + '|missing|'); continue; }
    if (c.getValue('ai_status') !== 'pending') continue;
    var r = ai.run('case_summary', c.getUniqueValue(), {});
    var l = new GlideRecord('x_2252533_gabay_ai_log');
    l.addQuery('at_risk_case', c.getUniqueValue()); l.orderByDesc('sys_created_on'); l.setLimit(1); l.query();
    var model = '', lat = '';
    if (l.next()) { model = l.getValue('model') || ''; lat = l.getValue('latency_ms') || ''; }
    gs.info('AIB|' + NUMS[i] + '|' + c.student.student_id + '|' + r.status + '|' + model + '|' + lat + '|' + (r.message || '').replace(/[|\\n]/g, ' '));
    if (r.status === 'queued' || r.status === 'retry') break;
}`
}

const wait = (ms) => new Promise((res) => setTimeout(res, ms))

// ---- one run at a time
const LOCK = fileURLToPath(new URL('./.ai-batch.lock', import.meta.url))
const alive = (pid) => { try { process.kill(pid, 0); return true } catch (e) { return e.code === 'EPERM' } }
async function takeLocalLock() {
    for (let said = false; ;) {
        try {
            const fd = openSync(LOCK, 'wx') // fails if the file exists: atomic
            writeSync(fd, `${process.pid} ${new Date().toISOString()}`)
            closeSync(fd)
            process.on('exit', () => { try { if (readFileSync(LOCK, 'utf8').startsWith(process.pid + ' ')) unlinkSync(LOCK) } catch {} })
            for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(130))
            return
        } catch (e) {
            if (e.code !== 'EEXIST') throw e
            let pid = 0
            try { pid = parseInt(readFileSync(LOCK, 'utf8'), 10) } catch {}
            if (!pid || !alive(pid)) { try { unlinkSync(LOCK) } catch {} ; continue } // left by a crashed run
            if (!said) { console.log(`Waiting for an earlier ai-batch run (pid ${pid}) to finish...`); said = true }
            await wait(10000)
        }
    }
}

const PROCESSING = `
var cut = new GlideDateTime(); cut.addSeconds(-300);
var c = new GlideRecord('x_2252533_gabay_at_risk_case');
c.addQuery('ai_status', 'processing'); c.addQuery('ai_locked_on', '>=', cut.getValue()); c.query();
while (c.next()) gs.info('AIB|' + c.getValue('number') + '|' + c.getValue('ai_locked_on'));`

async function waitForPdi() {
    for (let i = 0; ; i++) {
        const busy = exec(PROCESSING, 'GABAY AI batch: check for running AI calls (read-only)')
        if (!busy.length) return
        if (i === 0) console.log(`Waiting: ${busy.length} case(s) being generated on the PDI right now (${busy.map((b) => b.split('|')[1]).join(', ')})...`)
        if (i >= 24) { console.error('Still busy after 6 minutes; stopping. Run again later.'); process.exit(4) }
        await wait(15000)
    }
}

if (!opt.list) {
    await takeLocalLock()
    await waitForPdi()
    if (opt.waitOnly) { console.log('No earlier run is active (wait-only: nothing processed).'); process.exit(0) }
}

const pending = exec(LIST, 'GABAY AI batch: list pending cases (read-only)').map((l) => l.split('|'))
if (opt.list) {
    for (const p of pending) console.log(`${p[1]}  ${p[2]}  ${p[3]}  consent=${p[4]}`)
    console.log(`${pending.length} pending`)
    process.exit(0)
}

const sizes = opt.batches.split(',').map(Number)
let idx = 0
for (let b = 0; b < sizes.length && idx < pending.length; b++) {
    const nums = pending.slice(idx, idx + sizes[b]).map((p) => p[1])
    idx += nums.length
    console.log(`\n=== Batch ${b + 1}: ${nums.length} case(s) ${nums[0]} .. ${nums[nums.length - 1]} ===`)
    for (let pass = 1; ; pass++) {
        const res = exec(processScript(nums), `GABAY AI batch ${b + 1} pass ${pass}`).map((l) => l.split('|'))
        for (const r of res) console.log(`${r[1]}  ${r[2]}  ${r[3]}  model=${r[4] || '-'}  ${r[5] ? r[5] + ' ms' : ''}  ${r[3] === 'generated' ? '' : r[6] || ''}`)
        const last = res[res.length - 1]
        if (last && last[3] === 'retry') {
            const left = exec(LIST, 'GABAY AI batch: count pending (read-only)').length
            console.log(`\nSTOPPED: all models busy, out of quota or timed out at ${last[1]}. ${left} case(s) still pending. Resume after the quota resets.`)
            process.exit(3)
        }
        if (last && last[3] === 'queued') { console.log('(8-a-minute budget used; waiting 65 s)'); await wait(65000); continue }
        break
    }
}
const left = exec(LIST, 'GABAY AI batch: count pending (read-only)').length
console.log(`\nDone. ${left} case(s) still pending.`)
