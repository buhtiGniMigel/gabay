import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import {
    filterStudent,
    filterByStudentAdviser,
    filterCase,
    filterByEnrollmentAdviser,
    filterReferral,
    filterCheckInEvent,
    filterCaseNote,
} from '../../server/security/query-filters'

// Before-query business rules: row-level filtering for lists, reports and counts.
// The matching ACLs (acl-*.now.ts) enforce the same rules on each individual record.

BusinessRule({
    $id: Now.ID['br_query_student'],
    name: 'GABAY - Restrict Student query',
    table: 'x_2252533_gabay_student',
    when: 'before',
    action: ['query'],
    order: 100,
    script: filterStudent,
})

BusinessRule({
    $id: Now.ID['br_query_enrollment'],
    name: 'GABAY - Restrict Enrollment query',
    table: 'x_2252533_gabay_enrollment',
    when: 'before',
    action: ['query'],
    order: 100,
    script: filterByStudentAdviser,
})

BusinessRule({
    $id: Now.ID['br_query_attendance'],
    name: 'GABAY - Restrict Attendance query',
    table: 'x_2252533_gabay_attendance',
    when: 'before',
    action: ['query'],
    order: 100,
    script: filterByEnrollmentAdviser,
})

BusinessRule({
    $id: Now.ID['br_query_assessment'],
    name: 'GABAY - Restrict Assessment query',
    table: 'x_2252533_gabay_assessment',
    when: 'before',
    action: ['query'],
    order: 100,
    script: filterByEnrollmentAdviser,
})

BusinessRule({
    $id: Now.ID['br_query_snapshot'],
    name: 'GABAY - Restrict Risk Snapshot query',
    table: 'x_2252533_gabay_risk_snapshot',
    when: 'before',
    action: ['query'],
    order: 100,
    script: filterByStudentAdviser,
})

BusinessRule({
    $id: Now.ID['br_query_case'],
    name: 'GABAY - Restrict At-Risk Case query',
    table: 'x_2252533_gabay_at_risk_case',
    when: 'before',
    action: ['query'],
    order: 100,
    script: filterCase,
})

BusinessRule({
    $id: Now.ID['br_query_referral'],
    name: 'GABAY - Restrict Referral query',
    table: 'x_2252533_gabay_referral',
    when: 'before',
    action: ['query'],
    order: 100,
    script: filterReferral,
})

BusinessRule({
    $id: Now.ID['br_query_case_note'],
    name: 'GABAY - Restrict Case Note query',
    table: 'x_2252533_gabay_case_note',
    when: 'before',
    action: ['query'],
    order: 100,
    script: filterCaseNote,
})

BusinessRule({
    $id: Now.ID['br_query_check_in_event'], name: 'GABAY - Restrict Check-in Timeline query',
    table: 'x_2252533_gabay_check_in_event', when: 'before', action: ['query'], order: 100,
    script: filterCheckInEvent,
})
