import '@servicenow/sdk/global'
import { Dashboard } from '@servicenow/sdk/core'

// Phase 7b: three Platform Analytics dashboards (par_dashboard), one per audience. Open them from
// the GABAY menu or Platform Analytics > Dashboards.
//
// Design brief (docs/phase7-plan.md): ServiceNow's native look, one accent color (blue), red / orange /
// yellow only for risk levels, titles that state the finding, sorted bars, at most 4 charts each,
// plain copy and helpful empty states.
//
// Program overview titles suggest an action (dashboard polish, 2026-11-28); the other two state the
// finding. Finding-style titles were written against PDI data on 2026-11-28. Re-read them before the demo
// (checklist in docs/phase7-plan.md): if the data no longer says it, change the title.
//
// Fluent files must be literal values (no helpers or spreads), so shared settings are repeated:
// - Colors are sys_report_color records that ship with every instance (named in comments).
// - Roles are the GABAY role sys_ids (named in comments; see src/fluent/security/roles.now.ts).
// - 'DYNAMIC90d1921e5f510100a9ad2572f2b477fe' is the platform's "Me" dynamic filter.
// - The program-chair dashboard reads Program Stats ONLY (counts, no student data). Keep it that way.

// ------------------------------------------------------------------ 1. Program chair (program_head): Program Stats only

export const programChairDashboard = Dashboard({
    $id: Now.ID['dash_program_chair'],
    name: 'GABAY - Program overview',
    description: 'Program-level counts for program chairs. Built from Program Stats only: no student names, IDs or case details.',
    permissions: [
        {
            $id: Now.ID['dash_program_chair_perm_head'],
            role: '016109ea0fea44cd9f0a47b41924522e' /* x_2252533_gabay.program_head */,
            canRead: true,
        },
        {
            $id: Now.ID['dash_program_chair_perm_admin'],
            role: 'afeb4e450029472f86f00ffcdd653cb7' /* x_2252533_gabay.admin */,
            canRead: true,
            canWrite: true,
            canShare: true,
        },
    ],
    tabs: [
        {
            $id: Now.ID['dash_program_chair_tab'],
            name: 'Overview',
            widgets: [
                // One line of context. Layout: intro, a row of 4 number tiles, then 2 rows of 2 charts.
                {
                    $id: Now.ID['dash_pc_intro'],
                    component: 'rich-text',
                    height: 3,
                    width: 48,
                    position: { x: 0, y: 0 },
                    componentProps: {
                        html: '<p>Counts only, all programs, refreshed nightly at 3:00 AM Manila time. Advisers handle individual students.</p>',
                    },
                },

                // ---------------------------------------------------------- Top row: 4 single-score tiles
                {
                    $id: Now.ID['dash_pc_tile_high'],
                    component: 'single-score',
                    name: 'High-risk students',
                    height: 7,
                    width: 12,
                    position: { x: 0, y: 3 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'High-risk students',
                        description: 'Active students whose latest risk level is high, all programs, as of last night.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No numbers yet',
                        emptyStateContent: 'The nightly "GABAY - Nightly program stats" job writes these numbers at 3:00 AM. If this stays empty, ask a GABAY admin to run it.',
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_program_stat',
                                filterQuery: 'is_latest=true',
                                id: 'ds_pc_tile_high',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_pc_tile_high',
                                id: 'm_pc_tile_high',
                                label: 'High-risk students',
                                aggregateFunction: 'SUM',
                                aggregateField: 'risk_high',
                                axisId: 'primary',
                            },
                        ],
                    },
                },
                {
                    $id: Now.ID['dash_pc_awaiting'],
                    component: 'single-score',
                    name: 'Cases waiting for an adviser',
                    height: 7,
                    width: 12,
                    position: { x: 12, y: 3 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Cases waiting for an adviser',
                        description: 'Open cases with no adviser decision yet, all programs, as of last night.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No numbers yet',
                        emptyStateContent: 'The nightly "GABAY - Nightly program stats" job writes these numbers at 3:00 AM. If this stays empty, ask a GABAY admin to run it.',
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_program_stat',
                                filterQuery: 'is_latest=true',
                                id: 'ds_pc_awaiting',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_pc_awaiting',
                                id: 'm_pc_awaiting',
                                label: 'Waiting for review',
                                aggregateFunction: 'SUM',
                                aggregateField: 'cases_awaiting_review',
                                axisId: 'primary',
                            },
                        ],
                    },
                },
                {
                    // median_review_days_all holds the same all-programs median on every latest row, so AVG
                    // returns it exactly (an average of per-program medians would not be a median).
                    $id: Now.ID['dash_pc_tile_review'],
                    component: 'single-score',
                    name: 'Median days to adviser review',
                    height: 7,
                    width: 12,
                    position: { x: 24, y: 3 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Median days to adviser review',
                        description: 'Days from a case opening to the adviser\'s first decision, median over all reviewed cases, all programs.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No reviewed cases yet',
                        emptyStateContent: 'This fills in once an adviser confirms, dismisses or asks for more information on a case.',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_program_stat',
                                filterQuery: 'is_latest=true^median_review_days_allISNOTEMPTY',
                                id: 'ds_pc_tile_review',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_pc_tile_review',
                                id: 'm_pc_tile_review',
                                label: 'Median days',
                                aggregateFunction: 'AVG',
                                aggregateField: 'median_review_days_all',
                                axisId: 'primary',
                            },
                        ],
                    },
                },
                {
                    $id: Now.ID['dash_pc_tile_resolved'],
                    component: 'single-score',
                    name: 'Referrals resolved',
                    height: 7,
                    width: 12,
                    position: { x: 36, y: 3 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Referrals resolved',
                        description: 'Referrals a counselor closed as resolved, all programs, all time.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No numbers yet',
                        emptyStateContent: 'The nightly "GABAY - Nightly program stats" job writes these numbers at 3:00 AM. If this stays empty, ask a GABAY admin to run it.',
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_program_stat',
                                filterQuery: 'is_latest=true',
                                id: 'ds_pc_tile_resolved',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_pc_tile_resolved',
                                id: 'm_pc_tile_resolved',
                                label: 'Resolved',
                                aggregateFunction: 'SUM',
                                aggregateField: 'outcome_resolved',
                                axisId: 'primary',
                            },
                        ],
                    },
                },

                // ---------------------------------------------------------- Charts (4, the design-brief maximum)
                {
                    $id: Now.ID['dash_pc_risk'],
                    component: 'horizontal-bar',
                    name: 'Students by risk level per program',
                    height: 16,
                    width: 24,
                    position: { x: 0, y: 10 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Plan outreach for the programs with the most high-risk students',
                        description: 'Active students by their latest risk level, per program, as of last night. Longest bar first.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No risk levels yet',
                        emptyStateContent: 'Risk levels appear after the first risk scan and the next nightly stats run.',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_program_stat',
                                filterQuery: 'is_latest=true',
                                id: 'ds_pc_risk',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    { dataSource: 'ds_pc_risk', groupByField: 'program', isChoice: false },
                                ],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_pc_risk',
                                id: 'm_pc_high',
                                label: 'High',
                                aggregateFunction: 'SUM',
                                aggregateField: 'risk_high',
                                axisId: 'primary',
                            },
                            {
                                dataSource: 'ds_pc_risk',
                                id: 'm_pc_medium',
                                label: 'Medium',
                                aggregateFunction: 'SUM',
                                aggregateField: 'risk_medium',
                                axisId: 'primary',
                            },
                            {
                                dataSource: 'ds_pc_risk',
                                id: 'm_pc_low',
                                label: 'Low',
                                aggregateFunction: 'SUM',
                                aggregateField: 'risk_low',
                                axisId: 'primary',
                            },
                        ],
                        chartVariation: 'stacked',
                        showLegend: true,
                        legendPosition: 'bottom',
                        showDataLabels: true,
                        colorConfig: {
                            type: 'singleColor',
                            values: [
                                {
                                    color: '4fc5987977212110f5f16e7f6b5a99a9' /* risk high, red #E42338 */,
                                    metric: 'm_pc_high',
                                },
                                {
                                    color: 'c53589b3d7332100fa6c0c12ce610318' /* risk medium, orange #ff9416 */,
                                    metric: 'm_pc_medium',
                                },
                                {
                                    color: 'ce56c9b3d7332100fa6c0c12ce610334' /* risk low, yellow #ffca1f */,
                                    metric: 'm_pc_low',
                                },
                            ],
                        },
                    },
                },
                {
                    // One line per program. Past weeks come from ProgramStats.backfillFromSnapshots (weekly
                    // points); from then on the nightly job adds one point per day. One row per program per
                    // date, so SUM per date and program is that row's value.
                    $id: Now.ID['dash_pc_high_trend'],
                    component: 'line',
                    name: 'High-risk students per program over the term',
                    height: 16,
                    width: 24,
                    position: { x: 24, y: 10 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Ask advisers about any program whose line is climbing',
                        description: 'High-risk students per program over the term. Weekly points before nightly stats began, daily after.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No history yet',
                        emptyStateContent: 'Past weeks are rebuilt from the weekly risk snapshots by a GABAY admin (scripts/backfill-program-history.js). After that, one point is added every night.',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_program_stat',
                                filterQuery: "risk_highISNOTEMPTY^term=javascript:gs.getProperty('x_2252533_gabay.active_term','1st Sem AY 2026-2027')",
                                id: 'ds_pc_high_trend',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    { dataSource: 'ds_pc_high_trend', groupByField: 'program', isChoice: false },
                                ],
                                maxNumberOfGroups: 'ALL',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_pc_high_trend',
                                id: 'm_pc_high_trend',
                                label: 'High-risk students',
                                aggregateFunction: 'SUM',
                                aggregateField: 'risk_high',
                                axisId: 'primary',
                            },
                        ],
                        trendBy: {
                            trendByFrequency: 'date',
                            trendByFields: [
                                { field: 'stat_date', metric: 'm_pc_high_trend' },
                            ],
                        },
                        showLegend: true,
                        legendPosition: 'bottom',
                        showMarkers: true,
                    },
                },
                {
                    $id: Now.ID['dash_pc_opened'],
                    component: 'line',
                    name: 'Cases opened per week',
                    height: 14,
                    width: 24,
                    position: { x: 0, y: 26 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'When new cases spike, check that advisers have time to review them',
                        description: 'Each point is the number of cases opened in the 7 days up to that date, all programs.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No history yet',
                        emptyStateContent: 'This line grows by one point each night. Check back after a few nightly runs.',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_program_stat',
                                filterQuery: "term=javascript:gs.getProperty('x_2252533_gabay.active_term','1st Sem AY 2026-2027')",
                                id: 'ds_pc_opened',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_pc_opened',
                                id: 'm_pc_opened',
                                label: 'Cases opened in the past 7 days',
                                aggregateFunction: 'SUM',
                                aggregateField: 'cases_opened_7d',
                                axisId: 'primary',
                            },
                        ],
                        trendBy: {
                            trendByFrequency: 'date',
                            trendByFields: [
                                { field: 'stat_date', metric: 'm_pc_opened' },
                            ],
                        },
                        showLegend: false,
                        showMarkers: true,
                        colorConfig: {
                            type: 'singleColor',
                            values: [
                                {
                                    color: '173a6ff2795b0510f87732c4f7a025fd' /* accent #0079CC */,
                                    metric: 'm_pc_opened',
                                },
                            ],
                        },
                    },
                },
                {
                    $id: Now.ID['dash_pc_outcomes'],
                    component: 'horizontal-bar',
                    name: 'Referral outcomes',
                    height: 14,
                    width: 24,
                    position: { x: 24, y: 26 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Follow up where referrals end in no-shows or are declined',
                        description: 'Outcomes counselors recorded on referrals, per program, all time.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No outcomes yet',
                        emptyStateContent: 'Outcomes appear after a counselor closes a referral as resolved, ongoing, declined or no show.',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_program_stat',
                                filterQuery: 'is_latest=true',
                                id: 'ds_pc_outcomes',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    { dataSource: 'ds_pc_outcomes', groupByField: 'program', isChoice: false },
                                ],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_pc_outcomes',
                                id: 'm_pc_resolved',
                                label: 'Resolved',
                                aggregateFunction: 'SUM',
                                aggregateField: 'outcome_resolved',
                                axisId: 'primary',
                            },
                            {
                                dataSource: 'ds_pc_outcomes',
                                id: 'm_pc_ongoing',
                                label: 'Ongoing',
                                aggregateFunction: 'SUM',
                                aggregateField: 'outcome_ongoing',
                                axisId: 'primary',
                            },
                            {
                                dataSource: 'ds_pc_outcomes',
                                id: 'm_pc_declined',
                                label: 'Declined by student',
                                aggregateFunction: 'SUM',
                                aggregateField: 'outcome_declined',
                                axisId: 'primary',
                            },
                            {
                                dataSource: 'ds_pc_outcomes',
                                id: 'm_pc_no_show',
                                label: 'No show',
                                aggregateFunction: 'SUM',
                                aggregateField: 'outcome_no_show',
                                axisId: 'primary',
                            },
                        ],
                        chartVariation: 'stacked',
                        showLegend: true,
                        legendPosition: 'bottom',
                        colorConfig: {
                            type: 'singleColor',
                            values: [
                                {
                                    color: 'd110b7ba795b0510f87732c4f7a0257e' /* accent dark #005C9B */,
                                    metric: 'm_pc_resolved',
                                },
                                {
                                    color: '173a6ff2795b0510f87732c4f7a025fd' /* accent #0079CC */,
                                    metric: 'm_pc_ongoing',
                                },
                                {
                                    color: '68b96336795b0510f87732c4f7a02522' /* accent light #5EABDF */,
                                    metric: 'm_pc_declined',
                                },
                                {
                                    color: 'cb086372795b0510f87732c4f7a02570' /* accent lightest #BDDCF2 */,
                                    metric: 'm_pc_no_show',
                                },
                            ],
                        },
                    },
                },
            ],
        },
    ],
})

// ------------------------------------------------------------------ 2. Adviser: own cases, overdue follow-ups, declining advisees

export const adviserDashboard = Dashboard({
    $id: Now.ID['dash_adviser'],
    name: 'GABAY - My caseload',
    description: 'For advisers: your open cases, follow-ups past due, and advisees whose latest trend is declining.',
    permissions: [
        {
            $id: Now.ID['dash_adviser_perm_adviser'],
            role: 'ee8575b53f7e41f59f6f4e46efa0a395' /* x_2252533_gabay.adviser */,
            canRead: true,
        },
        {
            $id: Now.ID['dash_adviser_perm_admin'],
            role: 'afeb4e450029472f86f00ffcdd653cb7' /* x_2252533_gabay.admin */,
            canRead: true,
            canWrite: true,
            canShare: true,
        },
    ],
    tabs: [
        {
            $id: Now.ID['dash_adviser_tab'],
            name: 'My caseload',
            widgets: [
                {
                    $id: Now.ID['dash_adv_waiting'],
                    component: 'single-score',
                    name: 'Cases waiting on your decision',
                    height: 10,
                    width: 12,
                    position: { x: 0, y: 0 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Cases waiting on your decision',
                        description: 'Open cases assigned to you with no decision yet.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'You are all caught up',
                        emptyStateContent: 'No open case is waiting on you right now.',
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_at_risk_case',
                                filterQuery: 'active=true^assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^adviser_decisionISEMPTY',
                                id: 'ds_adv_waiting',
                            },
                        ],
                        metrics: [
                            { dataSource: 'ds_adv_waiting', id: 'm_adv_waiting', aggregateFunction: 'COUNT', axisId: 'primary' },
                        ],
                    },
                },
                {
                    $id: Now.ID['dash_adv_state'],
                    component: 'horizontal-bar',
                    name: 'My open cases by state',
                    height: 10,
                    width: 36,
                    position: { x: 12, y: 0 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Where your open cases stand',
                        description: 'Open cases assigned to you, by state. Select a bar to open the list.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No open cases',
                        emptyStateContent: 'When the risk scan opens a case for one of your advisees, it will show up here.',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_at_risk_case',
                                filterQuery: 'active=true^assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe',
                                id: 'ds_adv_state',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    { dataSource: 'ds_adv_state', groupByField: 'state', isChoice: true },
                                ],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [
                            { dataSource: 'ds_adv_state', id: 'm_adv_state', aggregateFunction: 'COUNT', axisId: 'primary' },
                        ],
                        showLegend: false,
                        showDataLabels: true,
                        colorConfig: {
                            type: 'singleColor',
                            values: [
                                {
                                    color: '173a6ff2795b0510f87732c4f7a025fd' /* accent #0079CC */,
                                    metric: 'm_adv_state',
                                },
                            ],
                        },
                    },
                },
                {
                    $id: Now.ID['dash_adv_overdue'],
                    component: 'list-simple',
                    name: 'Follow-ups past due',
                    height: 12,
                    width: 48,
                    position: { x: 0, y: 10 },
                    componentProps: {
                        listTitle: 'Follow-ups past their due date',
                        table: 'x_2252533_gabay_referral',
                        query: 'active=true^sent_onISNOTEMPTY^due_date<javascript:gs.nowDateTime()^at_risk_case.assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^ORDERBYdue_date',
                        fixedQuery: '',
                        columns: 'number,at_risk_case,service,assigned_to,due_date',
                        limit: 20,
                        maxColumns: 5,
                        showBorder: true,
                        hideInlineEditing: true,
                        wordWrap: false,
                    },
                },
                {
                    $id: Now.ID['dash_adv_declining'],
                    component: 'list-simple',
                    name: 'Advisees with a declining trend',
                    height: 12,
                    width: 48,
                    position: { x: 0, y: 22 },
                    componentProps: {
                        listTitle: 'Your advisees whose grades or attendance are slipping',
                        table: 'x_2252533_gabay_student',
                        query: 'active=true^adviserDYNAMIC90d1921e5f510100a9ad2572f2b477fe^latest_snapshot.trend=declining^ORDERBYDESClatest_snapshot.risk_score',
                        fixedQuery: '',
                        columns: 'student_id,user,program,year_level,latest_snapshot.risk_level,latest_snapshot.risk_score',
                        limit: 20,
                        maxColumns: 6,
                        showBorder: true,
                        hideInlineEditing: true,
                        wordWrap: false,
                    },
                },
            ],
        },
    ],
})

// ------------------------------------------------------------------ 3. AI governance (GABAY admin): AI Log

export const aiGovernanceDashboard = Dashboard({
    $id: Now.ID['dash_ai_governance'],
    name: 'GABAY - AI governance',
    description: 'For GABAY admins: how often the AI runs, how advisers act on its drafts, how often it falls back, and how fast it answers. From the AI Log.',
    permissions: [
        {
            $id: Now.ID['dash_ai_perm_admin'],
            role: 'afeb4e450029472f86f00ffcdd653cb7' /* x_2252533_gabay.admin */,
            canRead: true,
            canWrite: true,
            canShare: true,
        },
    ],
    tabs: [
        {
            $id: Now.ID['dash_ai_tab'],
            name: 'AI governance',
            widgets: [
                {
                    $id: Now.ID['dash_ai_intro'],
                    component: 'rich-text',
                    height: 7,
                    width: 36,
                    position: { x: 0, y: 0 },
                    componentProps: {
                        html: '<p><strong>Is the AI helping advisers?</strong></p><p>Every AI call is logged with what was sent (names and IDs removed), what came back, and what the adviser did with it. "Accepted" means the adviser used the suggestion as is; "Edited" means they changed it first.</p>',
                    },
                },
                {
                    $id: Now.ID['dash_ai_latency'],
                    component: 'single-score',
                    name: 'Average response time',
                    height: 7,
                    width: 12,
                    position: { x: 36, y: 0 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Successful AI calls answer in a few seconds',
                        description: 'Average response time of successful calls, in milliseconds.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No successful calls yet',
                        emptyStateContent: 'This appears after the first AI summary is generated.',
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_ai_log',
                                filterQuery: 'status=success',
                                id: 'ds_ai_latency',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_ai_latency',
                                id: 'm_ai_latency',
                                label: 'Average response (ms)',
                                aggregateFunction: 'AVG',
                                aggregateField: 'latency_ms',
                                axisId: 'primary',
                            },
                        ],
                    },
                },
                {
                    $id: Now.ID['dash_ai_per_day'],
                    component: 'column',
                    name: 'AI calls per day',
                    height: 14,
                    width: 48,
                    position: { x: 0, y: 7 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'So far the AI has run on test days, not daily work',
                        description: 'AI calls per day, all features.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No AI calls yet',
                        emptyStateContent: 'Calls appear when an adviser opens a new case summary or a referral note is drafted.',
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: 'x_2252533_gabay_ai_log',
                                filterQuery: '',
                                id: 'ds_ai_per_day',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_ai_per_day',
                                id: 'm_ai_per_day',
                                label: 'AI calls',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        trendBy: {
                            trendByFrequency: 'date',
                            trendByFields: [
                                { field: 'sys_created_on', metric: 'm_ai_per_day' },
                            ],
                        },
                        showLegend: false,
                        showDataLabels: true,
                        colorConfig: {
                            type: 'singleColor',
                            values: [
                                {
                                    color: '173a6ff2795b0510f87732c4f7a025fd' /* accent #0079CC */,
                                    metric: 'm_ai_per_day',
                                },
                            ],
                        },
                    },
                },
                {
                    $id: Now.ID['dash_ai_action'],
                    component: 'horizontal-bar',
                    name: 'Adviser feedback on case summaries',
                    height: 14,
                    width: 24,
                    position: { x: 0, y: 21 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'Adviser feedback on case summaries',
                        description: 'Counts explicit feedback on summaries. Choosing a suggested service is recorded separately on the case.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No summary feedback yet',
                        emptyStateContent: 'Advisers can record feedback after reviewing a case summary.',
                        dataSources: [
                            { sourceType: 'table', tableOrViewName: 'x_2252533_gabay_ai_log', filterQuery: 'feature=case_summary^feedback_recorded_onISNOTEMPTY', id: 'ds_ai_action' },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    { dataSource: 'ds_ai_action', groupByField: 'user_action', isChoice: true },
                                ],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_ai_action',
                                id: 'm_ai_action',
                                label: 'AI drafts',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        showLegend: false,
                        showDataLabels: true,
                        colorConfig: {
                            type: 'singleColor',
                            values: [
                                {
                                    color: '173a6ff2795b0510f87732c4f7a025fd' /* accent #0079CC */,
                                    metric: 'm_ai_action',
                                },
                            ],
                        },
                    },
                },
                {
                    $id: Now.ID['dash_ai_status'],
                    component: 'horizontal-bar',
                    name: 'AI call results',
                    height: 14,
                    width: 24,
                    position: { x: 24, y: 21 },
                    componentProps: {
                        showHeader: true,
                        headerTitle: 'About 3 in 4 AI calls succeed; the rest used the template or failed',
                        description: 'Result of each AI call. Fallback means the rule-based template was used instead.',
                        wrapTitle: true,
                        showBorder: true,
                        showExportOptions: false,
                        enableCustomEmptyState: true,
                        emptyStateHeading: 'No AI calls yet',
                        emptyStateContent: 'Results appear after the first AI call.',
                        dataSources: [
                            { sourceType: 'table', tableOrViewName: 'x_2252533_gabay_ai_log', filterQuery: '', id: 'ds_ai_status' },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    { dataSource: 'ds_ai_status', groupByField: 'status', isChoice: true },
                                ],
                                maxNumberOfGroups: 'ALL',
                                sortBy: 'value',
                                sortByOrder: 'desc',
                            },
                        ],
                        metrics: [
                            {
                                dataSource: 'ds_ai_status',
                                id: 'm_ai_status',
                                label: 'AI calls',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        showLegend: false,
                        showDataLabels: true,
                        colorConfig: {
                            type: 'singleColor',
                            values: [
                                {
                                    color: '173a6ff2795b0510f87732c4f7a025fd' /* accent #0079CC */,
                                    metric: 'm_ai_status',
                                },
                            ],
                        },
                    },
                },
            ],
        },
    ],
})
