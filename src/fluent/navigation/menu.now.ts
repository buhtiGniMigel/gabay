import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { adviser, counselor, faculty, program_head, gabay_admin } from '../security/roles.now'

// Navigator menu. The case modules carry the default sort: Priority (1 - Critical first), then
// Risk score high to low. A user's own sort choice on the list still overrides it, as usual.
const SORT = 'ORDERBYpriority^ORDERBYDESCrisk_score'

export const gabayMenu = ApplicationMenu({
    $id: Now.ID['menu_gabay'],
    title: 'GABAY',
    hint: 'AI-assisted student at-risk referral',
    description: 'At-risk cases, referrals and configuration for GABAY.',
    roles: [adviser, counselor, faculty, program_head, gabay_admin],
    active: true,
    order: 100,
})

export const moduleOpenCases = Record({
    $id: Now.ID['module_open_cases'],
    table: 'sys_app_module',
    data: {
        title: 'Open At-Risk Cases',
        application: gabayMenu,
        link_type: 'LIST',
        name: 'x_2252533_gabay_at_risk_case',
        filter: `active=true^${SORT}`,
        hint: 'Open cases, Critical first, then highest risk score',
        roles: ['x_2252533_gabay.adviser', 'x_2252533_gabay.admin'],
        active: true,
        order: 100,
    },
})

export const moduleAllCases = Record({
    $id: Now.ID['module_all_cases'],
    table: 'sys_app_module',
    data: {
        title: 'All At-Risk Cases',
        application: gabayMenu,
        link_type: 'LIST',
        name: 'x_2252533_gabay_at_risk_case',
        filter: SORT,
        hint: 'All cases, Critical first, then highest risk score',
        roles: ['x_2252533_gabay.adviser', 'x_2252533_gabay.admin'],
        active: true,
        order: 200,
    },
})

Record({
    $id: Now.ID['module_gabay_intake'], table: 'sys_app_module',
    data: { title: 'Unassigned intake', application: gabayMenu, link_type: 'LIST', name: 'x_2252533_gabay_at_risk_case',
        filter: 'active=true^assigned_toISEMPTY^ORDERBYDESCconcern_received_on', roles: ['x_2252533_gabay.admin'], active: true, order: 210 },
})

Record({
    $id: Now.ID['module_teaching_assignments'], table: 'sys_app_module',
    data: { title: 'Teaching Assignments', application: gabayMenu, link_type: 'LIST', name: 'x_2252533_gabay_teaching_assignment',
        roles: ['x_2252533_gabay.admin'], active: true, order: 220 },
})

Record({
    $id: Now.ID['module_counselor_open_referrals'], table: 'sys_app_module',
    data: { title: 'My Open Referrals', application: gabayMenu, link_type: 'LIST', name: 'x_2252533_gabay_referral',
        filter: 'active=true^sent_onISNOTEMPTY^assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^ORDERBYsent_on',
        roles: ['x_2252533_gabay.counselor'], active: true, order: 230 },
})

Record({
    $id: Now.ID['module_counselor_check_ins'], table: 'sys_app_module',
    data: { title: 'My Scheduled Check-ins', application: gabayMenu, link_type: 'LIST', name: 'x_2252533_gabay_referral',
        filter: 'active=true^sent_onISNOTEMPTY^next_check_in_onISNOTEMPTY^assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^ORDERBYnext_check_in_on',
        roles: ['x_2252533_gabay.counselor'], active: true, order: 240 },
})

Record({
    $id: Now.ID['module_counselor_due_check_ins'], table: 'sys_app_module',
    data: { title: 'My Due Check-ins', application: gabayMenu, link_type: 'LIST', name: 'x_2252533_gabay_referral',
        filter: 'active=true^sent_onISNOTEMPTY^next_check_in_onISNOTEMPTY^next_check_in_on<=javascript:gs.nowDateTime()^assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^ORDERBYnext_check_in_on',
        roles: ['x_2252533_gabay.counselor'], active: true, order: 250 },
})

Record({
    $id: Now.ID['module_referrals_awaiting_contact'], table: 'sys_app_module',
    data: { title: 'Referrals Awaiting First Contact', application: gabayMenu, link_type: 'DIRECT',
        query: '/sp?id=x_2252533_gabay_referral_queue',
        roles: ['x_2252533_gabay.adviser', 'x_2252533_gabay.admin'], active: true, order: 260 },
})

// Phase 7a: program-level counts. The only GABAY module a program head sees.
export const moduleProgramStats = Record({
    $id: Now.ID['module_program_stats'],
    table: 'sys_app_module',
    data: {
        title: 'Program Stats',
        application: gabayMenu,
        link_type: 'LIST',
        name: 'x_2252533_gabay_program_stat',
        filter: 'ORDERBYDESCstat_date^ORDERBYprogram',
        hint: 'Daily counts per program (no student names or IDs)',
        roles: ['x_2252533_gabay.program_head', 'x_2252533_gabay.admin'],
        active: true,
        order: 900,
    },
})

Record({
    $id: Now.ID['module_upload_class_records'], table: 'sys_app_module',
    data: {
        title: 'Upload Class Records', application: gabayMenu, link_type: 'DIRECT',
        query: '/sp?id=x_2252533_gabay_upload',
        hint: 'Download templates, preview validation, and upload rosters, attendance, and assessments',
        roles: ['x_2252533_gabay.faculty', 'x_2252533_gabay.admin'], active: true, order: 790,
    },
})

// Administrative history of uploads, including totals and rejected lines.
export const moduleUploadBatches = Record({
    $id: Now.ID['module_upload_batches'],
    table: 'sys_app_module',
    data: {
        title: 'Upload Batches',
        application: gabayMenu,
        link_type: 'LIST',
        name: 'x_2252533_gabay_upload_batch',
        filter: 'ORDERBYDESCsys_created_on',
        hint: 'Class roster, attendance and assessment uploads: status, totals and rejected lines',
        roles: ['x_2252533_gabay.admin'],
        active: true,
        order: 800,
    },
})

// Phase 7b: one link per dashboard (Platform Analytics). Dashboard permissions decide who can open it;
// the module roles only decide who sees the link. Sys_ids are the par_dashboard records in
// src/fluent/dashboards/dashboards.now.ts (see src/fluent/generated/keys.ts).
const DASHBOARD_URL = '/now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/'

export const moduleProgramDashboard = Record({
    $id: Now.ID['module_dash_program'],
    table: 'sys_app_module',
    data: {
        title: 'Program Overview Dashboard',
        application: gabayMenu,
        link_type: 'DIRECT',
        query: `${DASHBOARD_URL}0a7a0bf273824e769119f807e0e17599`,
        hint: 'Risk levels, new cases, review time and referral outcomes per program (counts only)',
        roles: ['x_2252533_gabay.program_head', 'x_2252533_gabay.admin'],
        active: true,
        order: 50,
    },
})

export const moduleAdviserDashboard = Record({
    $id: Now.ID['module_dash_adviser'],
    table: 'sys_app_module',
    data: {
        title: 'My Caseload Dashboard',
        application: gabayMenu,
        link_type: 'DIRECT',
        query: `${DASHBOARD_URL}6414e4b77fb048579ed2548193f36abd`,
        hint: 'Your open cases, follow-ups past due and advisees whose trend is declining',
        roles: ['x_2252533_gabay.adviser', 'x_2252533_gabay.admin'],
        active: true,
        order: 60,
    },
})

export const moduleAiDashboard = Record({
    $id: Now.ID['module_dash_ai'],
    table: 'sys_app_module',
    data: {
        title: 'AI Governance Dashboard',
        application: gabayMenu,
        link_type: 'DIRECT',
        query: `${DASHBOARD_URL}78329dbbfdfc485d8a4fef2d8c1b18af`,
        hint: 'AI calls per day, adviser actions on AI drafts, fallback rate and response time',
        roles: ['x_2252533_gabay.admin'],
        active: true,
        order: 70,
    },
})
