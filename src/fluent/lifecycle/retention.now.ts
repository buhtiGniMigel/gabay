import '@servicenow/sdk/global'
import { ScheduledScript, ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['si_gabay_retention'], name: 'GabayRetention', apiName: 'x_2252533_gabay.GabayRetention',
    accessibleFrom: 'package_private', active: true,
    description: 'Recovers unclaimed uploads and expires content while preserving audit summaries.',
    script: Now.include('../../server/maintenance/GabayRetention.server.js'),
})

ScheduledScript({
    $id: Now.ID['job_gabay_retention'], name: 'GABAY - Apply content retention', active: true,
    frequency: 'daily', executionTime: { hours: 4, minutes: 0, seconds: 0 }, timeZone: 'Asia/Manila',
    script: `new x_2252533_gabay.GabayRetention().run();`,
})
