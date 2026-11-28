import '@servicenow/sdk/global'
import { ScriptInclude, ScheduledScript } from '@servicenow/sdk/core'

// Phase 7a: nightly program-level counts for program heads (no student names or IDs).

ScriptInclude({
    $id: Now.ID['si_program_stats'],
    name: 'ProgramStats',
    apiName: 'x_2252533_gabay.ProgramStats',
    accessibleFrom: 'package_private',
    active: true,
    description: 'Counts students by risk level, cases and referrals per program, and writes one Program Stats row per program per day. Counts only.',
    script: Now.include('../../server/stats/ProgramStats.server.js'),
})

// 3:00 AM Manila: one hour after the (currently inactive) nightly risk scan, so it uses fresh snapshots
// once that scan is switched on. Active: it only reads GABAY tables and writes Program Stats.
ScheduledScript({
    $id: Now.ID['job_nightly_program_stats'],
    name: 'GABAY - Nightly program stats',
    active: true,
    frequency: 'daily',
    executionTime: { hours: 3, minutes: 0, seconds: 0 },
    timeZone: 'Asia/Manila',
    script: `new x_2252533_gabay.ProgramStats().run();`,
})
