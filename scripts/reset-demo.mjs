// Wrapper for scripts/reset-demo.js. now-sdk exec cannot pass arguments to a script, so this
// prepends the options as variables and pipes the script to `now-sdk exec` on stdin.
//
//   node scripts/reset-demo.mjs --student GBY-0001 --preview
//   node scripts/reset-demo.mjs --student GBY-0001
//   node scripts/reset-demo.mjs [--preview]
// Optional: --auth <alias> (default pdi)

import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const args = process.argv.slice(2)
let student = ''
let preview = false
let auth = 'pdi'
for (let i = 0; i < args.length; i++) {
    if (args[i] === '--student') student = args[++i] ?? ''
    else if (args[i] === '--preview') preview = true
    else if (args[i] === '--auth') auth = args[++i] ?? ''
    else { console.error(`Unknown option: ${args[i]}`); process.exit(2) }
}
// Strict formats: these values are written into the script and the command line.
if (student && !/^[A-Za-z0-9-]{1,40}$/.test(student)) { console.error('Invalid --student value'); process.exit(2) }
if (!/^[A-Za-z0-9_-]{1,40}$/.test(auth)) { console.error('Invalid --auth value'); process.exit(2) }

const here = dirname(fileURLToPath(import.meta.url))
const body = readFileSync(join(here, 'reset-demo.js'), 'utf8')
const script = `var GABAY_STUDENT = ${JSON.stringify(student)};\nvar GABAY_PREVIEW = ${preview};\n` + body

const reason = `GABAY demo reset${preview ? ' preview' : ''} (${student || 'all students'})`
const result = spawnSync('npx', ['now-sdk', 'exec', '--auth', auth, '--reason', `"${reason}"`], {
    input: script,
    stdio: ['pipe', 'inherit', 'inherit'],
    shell: true,
})
process.exit(result.status ?? 1)
