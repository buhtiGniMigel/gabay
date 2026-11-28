import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { adviser, program_head, gabay_admin } from '../security/roles.now'

// Navigator menu. The case modules carry the default sort: Priority (1 - Critical first), then
// Risk score high to low. A user's own sort choice on the list still overrides it, as usual.
const SORT = 'ORDERBYpriority^ORDERBYDESCrisk_score'

export const gabayMenu = ApplicationMenu({
    $id: Now.ID['menu_gabay'],
    title: 'GABAY',
    hint: 'AI-assisted student at-risk referral',
    description: 'At-risk cases, referrals and configuration for GABAY.',
    roles: [adviser, program_head, gabay_admin],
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
