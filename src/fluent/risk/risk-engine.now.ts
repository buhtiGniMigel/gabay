import '@servicenow/sdk/global'
import { ScriptInclude, ScheduledScript, UiAction } from '@servicenow/sdk/core'
import { gabay_admin } from '../security/roles.now'

// The scoring logic. Rules come from the Config: Risk Rule table (seeded by scripts/seed-risk-rules.js),
// so admins tune thresholds and weights without touching code.
ScriptInclude({
    $id: Now.ID['si_risk_scoring_engine'],
    name: 'RiskScoringEngine',
    apiName: 'x_2252533_gabay.RiskScoringEngine',
    accessibleFrom: 'package_private',
    active: true,
    description: 'Scores each active student against the active Risk Rules, saves a daily Risk Snapshot and opens or updates At-Risk Cases.',
    script: Now.include('../../server/risk/RiskScoringEngine.server.js'),
})

// Nightly scan at 2:00 AM Manila time. Creates or updates cases.
// Inactive until the dry run is approved; switched on in the same phase.
ScheduledScript({
    $id: Now.ID['job_nightly_risk_scan'],
    name: 'GABAY - Nightly risk scan',
    active: false,
    frequency: 'daily',
    executionTime: { hours: 2, minutes: 0, seconds: 0 },
    timeZone: 'Asia/Manila',
    script: `new x_2252533_gabay.RiskScoringEngine().runScan({ createCases: true });`,
})

// Demo button on the At-Risk Case list: runs the same scan immediately.
UiAction({
    $id: Now.ID['ua_run_risk_scan_now'],
    table: 'x_2252533_gabay_at_risk_case',
    name: 'Run risk scan now',
    actionName: 'gabay_run_risk_scan',
    hint: 'Score every active student now and open or update At-Risk Cases (same as the nightly job)',
    active: true,
    roles: [gabay_admin],
    list: { showBannerButton: true, style: 'primary' },
    script: `var r = new x_2252533_gabay.RiskScoringEngine().runScan({ createCases: true });
gs.addInfoMessage('Risk scan done for ' + r.students + ' students as of ' + r.asOf + ': high ' + r.high +
    ', medium ' + r.medium + ', low ' + r.low + '. Cases created: ' + r.casesCreated +
    ', updated: ' + r.casesUpdated + '.');
if (r.failures) gs.addErrorMessage(r.failures + ' record write(s) failed; see the system log.');
action.setRedirectURL('x_2252533_gabay_at_risk_case_list.do');`,
    order: 100,
})
