import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { adviser, gabay_admin } from '../security/roles.now'

// Navigator menu. The case modules carry the default sort: Priority (1 - Critical first), then
// Risk score high to low. A user's own sort choice on the list still overrides it, as usual.
const SORT = 'ORDERBYpriority^ORDERBYDESCrisk_score'

export const gabayMenu = ApplicationMenu({
    $id: Now.ID['menu_gabay'],
    title: 'GABAY',
    hint: 'AI-assisted student at-risk referral',
    description: 'At-risk cases, referrals and configuration for GABAY.',
    roles: [adviser, gabay_admin],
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
