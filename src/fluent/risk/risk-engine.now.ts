import '@servicenow/sdk/global'
import { ScriptInclude, ScheduledScript, UiAction, Acl } from '@servicenow/sdk/core'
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
// Client-side on purpose: a server-side list banner action is treated as acting on selected rows
// ("No records selected"). The browser calls GabayAjax.runRiskScan, then reloads the list.
UiAction({
    $id: Now.ID['ua_run_risk_scan_now'],
    table: 'x_2252533_gabay_at_risk_case',
    name: 'Run risk scan now',
    actionName: 'gabay_run_risk_scan',
    hint: 'Score every active student now and open or update At-Risk Cases (same as the nightly job)',
    active: true,
    roles: [gabay_admin],
    list: { showBannerButton: true, style: 'primary' },
    client: { isClient: true, isUi11Compatible: true, isUi16Compatible: true, onClick: 'gabayRunRiskScan()' },
    script: `function gabayRunRiskScan() {
    if (!confirm('Run the risk scan for all active students now?')) return false;
    var ga = new GlideAjax('x_2252533_gabay.GabayAjax');
    ga.addParam('sysparm_name', 'runRiskScan');
    ga.getXMLAnswer(function (answer) {
        alert(answer || 'Risk scan finished.');
        window.location.reload();
    });
    return false;
}`,
    order: 100,
})

// Phase 8: rebuild weekly risk history from the uploaded dates (no cases, no AI). Same pattern as above.
UiAction({
    $id: Now.ID['ua_rebuild_risk_history'],
    table: 'x_2252533_gabay_at_risk_case',
    name: 'Rebuild risk history',
    actionName: 'gabay_rebuild_risk_history',
    hint: 'Recreate weekly risk snapshots from the uploaded class dates, so trends work right after an upload. Opens no cases.',
    active: true,
    roles: [gabay_admin],
    list: { showBannerButton: true },
    client: { isClient: true, isUi11Compatible: true, isUi16Compatible: true, onClick: 'gabayRebuildRiskHistory()' },
    script: `function gabayRebuildRiskHistory() {
    if (!confirm('Rebuild weekly risk history from the uploaded dates? This opens no cases and does not call the AI.')) return false;
    var ga = new GlideAjax('x_2252533_gabay.GabayAjax');
    ga.addParam('sysparm_name', 'rebuildRiskHistory');
    ga.getXMLAnswer(function (answer) {
        alert(answer || 'Risk history rebuilt.');
        window.location.reload();
    });
    return false;
}`,
    order: 110,
})

// Server side of the buttons, callable from the browser by GABAY admins only.
ScriptInclude({
    $id: Now.ID['si_gabay_ajax'],
    name: 'GabayAjax',
    apiName: 'x_2252533_gabay.GabayAjax',
    accessibleFrom: 'package_private',
    clientCallable: true,
    active: true,
    description: 'GlideAjax entry points for GABAY UI buttons (Run risk scan now, Rebuild risk history).',
    // Inline (not a .server.js file): the SDK linter rejects `global.` in server modules, and a scoped
    // client-callable include must extend global.AbstractAjaxProcessor.
    script: `var GabayAjax = Class.create();
GabayAjax.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
    // Called by the "Run risk scan now" list banner button.
    runRiskScan: function () {
        if (!gs.hasRole('x_2252533_gabay.admin')) return 'Only GABAY admins can run the risk scan.';
        var r = new RiskScoringEngine().runScan({ createCases: true });
        return 'Risk scan done for ' + r.students + ' students as of ' + r.asOf + ': high ' + r.high + ', medium ' +
            r.medium + ', low ' + r.low + '. Cases created: ' + r.casesCreated + ', updated: ' + r.casesUpdated + '.' +
            (r.failures ? ' WARNING: ' + r.failures + ' record write(s) failed; see the system log.' : '');
    },

    // Called by the "Rebuild risk history" list banner button (Phase 8).
    rebuildRiskHistory: function () {
        if (!gs.hasRole('x_2252533_gabay.admin')) return 'Only GABAY admins can rebuild risk history.';
        return new RiskScoringEngine().rebuildHistory().message;
    },

    type: 'GabayAjax',
});`,
})
Acl({
    $id: Now.ID['acl_gabay_ajax_execute'],
    type: 'client_callable_script_include',
    name: 'x_2252533_gabay.GabayAjax',
    operation: 'execute',
    roles: [gabay_admin],
    description: 'Only GABAY admins may call GabayAjax from the browser',
})