import { gs, GlideRecord } from '@servicenow/glide'

// Before-query business rule logic. ACLs decide whether a user may see a row;
// these filters add the same restriction to the query itself, so lists, reports
// and counts only contain the user's rows (no "rows removed by security" gaps).
//
// They are skipped for GABAY admin / system admin and for non-interactive sessions
// (scheduled jobs and flows run as system and need every row). ACLs still apply
// to any non-interactive user session such as REST calls.

const ADMIN = 'x_2252533_gabay.admin'
const ADVISER = 'x_2252533_gabay.adviser'
const COUNSELOR = 'x_2252533_gabay.counselor'
const FACULTY = 'x_2252533_gabay.faculty'
const STUDENT = 'x_2252533_gabay.student'
const NONE = '-1' // a sys_id that never exists: matches nothing

type Condition = [field: string, operator: string, value: string]

function shouldFilter(): boolean {
    if (!gs.getSession().isInteractive()) return false
    // hasRole is also true for the platform 'admin' role
    return !gs.hasRole(ADMIN)
}

function isAdviser(): boolean {
    return gs.hasRole(ADVISER)
}

function isCounselor(): boolean {
    return gs.hasRole(COUNSELOR)
}

function isFaculty(): boolean {
    return gs.hasRole(FACULTY)
}

function isStudent(): boolean {
    return gs.hasRole(STUDENT)
}

// OR together every condition the user qualifies for. No conditions = no rows.
function applyOr(current: GlideRecord, conditions: Condition[]): void {
    if (conditions.length === 0) {
        current.addQuery('sys_id', NONE)
        return
    }
    const first = conditions[0]
    const qc = current.addQuery(first[0], first[1], first[2])
    for (let i = 1; i < conditions.length; i++) {
        const c = conditions[i]
        qc.addOrCondition(c[0], c[1], c[2])
    }
}

function idList(ids: string[]): string {
    return ids.length > 0 ? ids.join(',') : NONE
}

// Referrals assigned to the current counselor. setWorkflow(false) skips the
// referral query rule so this lookup cannot recurse.
function counselorReferrals(): GlideRecord {
    const ref = new GlideRecord('x_2252533_gabay_referral')
    ref.setWorkflow(false)
    ref.addQuery('assigned_to', gs.getUserID())
    ref.addNotNullQuery('sent_on') // drafts stay with the adviser (2-arg addQuery would mean "equals the text ISNOTEMPTY")
    ref.query()
    return ref
}

function counselorReferralIds(): string[] {
    const ids: string[] = []
    const ref = counselorReferrals()
    while (ref.next()) ids.push(ref.getUniqueValue())
    return ids
}

function counselorStudentIds(): string[] {
    const ids: string[] = []
    const ref = counselorReferrals()
    while (ref.next()) {
        const studentId = String(ref.getElement('at_risk_case.student'))
        if (studentId && ids.indexOf(studentId) < 0) ids.push(studentId)
    }
    return ids
}

function counselorCaseIds(): string[] {
    const ids: string[] = []
    const ref = counselorReferrals()
    while (ref.next()) {
        const caseId = ref.getValue('at_risk_case')
        if (caseId && ids.indexOf(caseId) < 0) ids.push(caseId)
    }
    return ids
}

// Shared notes on cases where the counselor holds a referral.
function counselorSharedNoteIds(): string[] {
    const ids: string[] = []
    const caseIds = counselorCaseIds()
    if (caseIds.length === 0) return ids
    const note = new GlideRecord('x_2252533_gabay_case_note')
    note.setWorkflow(false)
    note.addQuery('at_risk_case', 'IN', caseIds.join(','))
    note.addQuery('visibility', 'shared')
    note.query()
    while (note.next()) ids.push(note.getUniqueValue())
    return ids
}

// Phase 7c (portal). Students in any class the current faculty member teaches.
// setWorkflow(false) skips the enrollment query rule, which gives faculty no enrollment rows.
function facultyStudentIds(): string[] {
    const ids: string[] = []
    const term = gs.getProperty('x_2252533_gabay.active_term', '1st Sem AY 2026-2027')
    const assignments = new GlideRecord('x_2252533_gabay_teaching_assignment')
    assignments.addQuery('term', term)
    assignments.addQuery('instructor', gs.getUserID())
    assignments.query()
    const sections: string[] = []
    while (assignments.next()) sections.push(JSON.stringify([assignments.getValue('course_code'), assignments.getValue('section')]))
    if (!sections.length) return ids
    const en = new GlideRecord('x_2252533_gabay_enrollment')
    en.setWorkflow(false)
    en.addQuery('term', term)
    en.query()
    while (en.next()) {
        const studentId = en.getValue('student')
        const section = JSON.stringify([en.getValue('course_code'), en.getValue('section')])
        if (studentId && sections.indexOf(section) >= 0 && ids.indexOf(studentId) < 0) ids.push(studentId)
    }
    return ids
}

// Phase 7c (portal). The current student's referrals, once the adviser has sent them.
function studentReferralIds(): string[] {
    const ids: string[] = []
    const ref = new GlideRecord('x_2252533_gabay_referral')
    ref.setWorkflow(false)
    ref.addQuery('at_risk_case.student.user', gs.getUserID())
    ref.addNotNullQuery('sent_on')
    ref.query()
    while (ref.next()) ids.push(ref.getUniqueValue())
    return ids
}

// ---------- one exported function per table ----------

export function filterStudent(current: GlideRecord): void {
    if (!shouldFilter()) return
    const c: Condition[] = []
    if (isAdviser()) c.push(['adviser', '=', gs.getUserID()])
    if (isCounselor()) c.push(['sys_id', 'IN', idList(counselorStudentIds())])
    if (isFaculty()) c.push(['sys_id', 'IN', idList(facultyStudentIds())])
    if (isStudent()) c.push(['user', '=', gs.getUserID()])
    applyOr(current, c)
}

export function filterByStudentAdviser(current: GlideRecord): void {
    // Enrollment, Risk Snapshot: rows whose student is the adviser's advisee
    if (!shouldFilter()) return
    const c: Condition[] = []
    if (isAdviser()) c.push(['student.adviser', '=', gs.getUserID()])
    applyOr(current, c)
}

export function filterCase(current: GlideRecord): void {
    // At-Risk Case. Advisers: their advisees' cases. Faculty and students (portal): only the
    // cases they opened themselves, i.e. concerns they raised and their own self-referrals.
    if (!shouldFilter()) return
    const c: Condition[] = []
    if (isAdviser()) c.push(['student.adviser', '=', gs.getUserID()])
    if (isFaculty() || isStudent()) c.push(['opened_by', '=', gs.getUserID()])
    applyOr(current, c)
}

export function filterByEnrollmentAdviser(current: GlideRecord): void {
    // Attendance, Assessment
    if (!shouldFilter()) return
    const c: Condition[] = []
    if (isAdviser()) c.push(['enrollment.student.adviser', '=', gs.getUserID()])
    applyOr(current, c)
}

export function filterReferral(current: GlideRecord): void {
    if (!shouldFilter()) return
    const c: Condition[] = []
    if (isAdviser()) c.push(['at_risk_case.student.adviser', '=', gs.getUserID()])
    if (isCounselor()) c.push(['sys_id', 'IN', idList(counselorReferralIds())])
    if (isStudent()) c.push(['sys_id', 'IN', idList(studentReferralIds())])
    applyOr(current, c)
}

export function filterCheckInEvent(current: GlideRecord): void {
    if (!shouldFilter()) return
    const conditions: Condition[] = []
    if (isAdviser()) conditions.push(['referral.at_risk_case.student.adviser', '=', gs.getUserID()])
    if (isCounselor()) conditions.push(['referral', 'IN', idList(counselorReferralIds())])
    applyOr(current, conditions)
}

export function filterCaseNote(current: GlideRecord): void {
    if (!shouldFilter()) return
    const c: Condition[] = []
    if (isAdviser()) c.push(['at_risk_case.student.adviser', '=', gs.getUserID()])
    if (isCounselor()) c.push(['sys_id', 'IN', idList(counselorSharedNoteIds())])
    // Portal: a student or faculty member's own concern added to a case that was already open
    if (isFaculty() || isStudent()) c.push(['author', '=', gs.getUserID()])
    applyOr(current, c)
}
