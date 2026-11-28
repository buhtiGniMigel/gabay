// Wrapper for scripts/cleanup-test-term.js (now-sdk exec cannot pass arguments to a script).
//   node scripts/wipe-seed.mjs             PREVIEW (read-only)
//   node scripts/wipe-seed.mjs --confirm   delete the test-term upload records
// Optional: --auth <alias> (default pdi)

import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const args = process.argv.slice(2)
let confirm = false
let auth = 'pdi'
for (let i = 0; i < args.length; i++) {
    if (args[i] === '--confirm') confirm = true
    else if (args[i] === '--auth') auth = args[++i] ?? ''
    else { console.error(`Unknown option: ${args[i]}`); process.exit(2) }
}
if (!/^[A-Za-z0-9_-]{1,40}$/.test(auth)) { console.error('Invalid --auth value'); process.exit(2) }

const here = dirname(fileURLToPath(import.meta.url))
const script = `var GABAY_CONFIRM = ${confirm};\n` + readFileSync(join(here, 'cleanup-test-term.js'), 'utf8')
const reason = confirm ? 'GABAY Phase 8: remove TEST upload term records' : 'GABAY Phase 8: test-term cleanup preview (read-only)'
const result = spawnSync('npx', ['now-sdk', 'exec', '--auth', auth, '--timeout', '1800000', '--reason', `"${reason}"`], {
    input: script,
    stdio: ['pipe', 'inherit', 'inherit'],
    shell: true,
})
process.exit(result.status ?? 1)
