// Wrapper for scripts/score-snapshot.js (read-only). Saves the output lines to --out if given.
//   node scripts/score-snapshot.mjs --as-of 2026-11-28 --out docs/samples/before-wipe.txt
//   node scripts/score-snapshot.mjs --as-of 2026-11-28 --compare docs/samples/before-wipe.txt
// --compare prints every student whose dry-run score differs from the saved file, and compares the
// set of students with an open case. Optional: --auth <alias> (default pdi)
import { readFileSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const args = process.argv.slice(2)
const opt = { 'as-of': '', out: '', compare: '', auth: 'pdi' }
for (let i = 0; i < args.length; i++) {
    const k = args[i].replace(/^--/, '')
    if (!(k in opt)) { console.error('Unknown option: ' + args[i]); process.exit(2) }
    opt[k] = args[++i] ?? ''
}
if (opt['as-of'] && !/^\d{4}-\d{2}-\d{2}$/.test(opt['as-of'])) { console.error('--as-of yyyy-mm-dd'); process.exit(2) }
if (!/^[A-Za-z0-9_-]{1,40}$/.test(opt.auth)) { console.error('Invalid --auth'); process.exit(2) }

const here = dirname(fileURLToPath(import.meta.url))
const script = `var GABAY_AS_OF = ${JSON.stringify(opt['as-of'])};\n` + readFileSync(join(here, 'score-snapshot.js'), 'utf8')
const r = spawnSync('npx', ['now-sdk', 'exec', '--auth', opt.auth, '--reason', '"GABAY score snapshot (read-only)"'], {
    input: script, encoding: 'utf8', shell: true, maxBuffer: 64 * 1024 * 1024,
})
if (r.status !== 0) { process.stderr.write(r.stdout + r.stderr); process.exit(r.status ?? 1) }
const lines = r.stdout.split(/\r?\n/).map((l) => (l.match(/((?:ASOF|SCORE|OPENCASES|OPENCASE)\|.*)$/) || [])[1]).filter(Boolean)
if (opt.out) { writeFileSync(opt.out, lines.join('\n') + '\n'); console.log('saved ' + lines.length + ' lines to ' + opt.out) }
if (!opt.compare) { console.log(lines.filter((l) => !l.startsWith('SCORE|')).join('\n')); process.exit(0) }

const before = readFileSync(opt.compare, 'utf8').split(/\r?\n/).filter(Boolean)
const scores = (ls) => Object.fromEntries(ls.filter((l) => l.startsWith('SCORE|')).map((l) => [l.split('|')[1], l]))
const openSet = (ls) => ls.filter((l) => l.startsWith('OPENCASE|')).map((l) => l.split('|')[1]).sort()
const a = scores(before), b = scores(lines)
let diff = 0
for (const id of [...new Set([...Object.keys(a), ...Object.keys(b)])].sort()) {
    if (a[id] !== b[id]) { diff++; console.log('DIFF ' + id + '\n  before: ' + (a[id] || '-') + '\n  now:    ' + (b[id] || '-')) }
}
// "Same cases": the students flagged medium/high before (open OR closed case then) must be exactly the
// students with an open case now. Before the wipe one flagged student (GBY-0052) had a closed case.
const flagged = (ls) => ls.filter((l) => l.startsWith('SCORE|') && l.split('|')[2] !== 'low').map((l) => l.split('|')[1]).sort()
const oa = flagged(before), ob = openSet(lines)
console.log(before.find((l) => l.startsWith('ASOF|')) + '  (before)')
console.log(lines.find((l) => l.startsWith('ASOF|')) + '  (now)')
console.log('Scores: ' + (Object.keys(a).length - diff) + ' of ' + Object.keys(a).length + ' identical' + (diff ? ', ' + diff + ' differ' : ''))
console.log('Flagged before (medium/high): ' + oa.length + ', open cases now: ' + ob.length + '; same students: ' + (oa.join() === ob.join()))
if (oa.join() !== ob.join()) {
    console.log('  only before: ' + oa.filter((x) => !ob.includes(x)).join(', '))
    console.log('  only now:    ' + ob.filter((x) => !oa.includes(x)).join(', '))
}
process.exit(diff || oa.join() !== ob.join() ? 1 : 0)
