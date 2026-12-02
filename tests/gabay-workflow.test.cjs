const { readFileSync } = require('node:fs')
const { resolve } = require('node:path')
const { runInNewContext } = require('node:vm')
const assert = require('node:assert/strict')
const { test } = require('node:test')

function loadScript(path, name, globals = {}) {
    const context = { Class: { create: () => function () { this.initialize() } }, ...globals }
    runInNewContext(readFileSync(resolve(__dirname, '../src/server', path), 'utf8'), context)
    return context[name]
}

test('roster-only students and students without active rules are unscored', () => {
    const Engine = loadScript('risk/RiskScoringEngine.server.js', 'RiskScoringEngine')
    const engine = Object.create(Engine.prototype)
    engine.rules = [{ name: 'Low attendance', indicator: 'attendance_rate', operator: 'lt', threshold: 80, weight: 30 }]
    const date = '2026-12-02'
    const attendance = [
        { date: '2026-12-01', status: 'absent' },
        { date: date, status: 'present' },
        { date: date, status: 'excused' },
    ]
    const rosterOnly = engine._score(engine._indicators({ att: [], asm: [] }, date))
    assert.equal(rosterOnly.level, 'insufficient')
    assert.equal(rosterOnly.score, null)
    const eligible = engine._indicators({ att: attendance, asm: [{ due: date, submitted: false }] }, date)
    assert.equal(eligible.attendance_count, 2)
    assert.equal(eligible.assessment_count, 1)
    assert.equal(engine._score(eligible).level, 'medium')
    engine.rules = []
    assert.equal(engine._score(eligible).level, 'insufficient')
})

test('a same-score correction refreshes evidence and invalidates the prior summary', () => {
    const fields = {
        latest_snapshot: 'snapshot', risk_level: 'medium', risk_score: '30', priority: '3',
        risk_evidence: 'Earlier numbers', description: 'Original case intake', ai_status: 'generated', ai_summary_log: 'old-log',
    }
    const current = {
        addQuery: () => ({ addOrCondition() {} }), orderByDesc() {}, setLimit() {}, query() {}, next: () => true,
        getValue: (name) => fields[name], setValue: (name, value) => { fields[name] = String(value) }, update: () => 'case',
    }
    const Engine = loadScript('risk/RiskScoringEngine.server.js', 'RiskScoringEngine', {
        GlideRecord: function () { return current },
        GlideDateTime: function () { this.getValue = () => '2026-12-02 00:00:00' },
    })
    const engine = Object.create(Engine.prototype)
    engine.term = 'Test term'
    const indicators = { attendance_rate: 75, avg_score_pct: 90, missed_submissions: 0, trend: 'stable', attendance_count: 4, assessment_count: 2 }
    const result = { score: 30, level: 'medium', text: 'Low attendance' }
    assert.equal(engine._syncCase({ id: 'student' }, 'snapshot', '2026-12-02', indicators, result), 'updated')
    assert.match(fields.risk_evidence, /Attendance rate: 75/)
    assert.equal(fields.description, 'Original case intake')
    assert.equal(fields.ai_status, 'pending')
    assert.equal(fields.ai_summary_log, '')
    assert.equal(engine._syncCase({ id: 'student' }, 'snapshot', '2026-12-02', indicators, result), 'unchanged')
})

test('course coverage distinguishes usable evidence, missing sources, and future records', () => {
    const Engine = loadScript('risk/RiskScoringEngine.server.js', 'RiskScoringEngine')
    const engine = Object.create(Engine.prototype)
    const course = { enrolled: 3, classes: [
        { id: 'math', code: 'MATH101', section: 'A' }, { id: 'bio', code: 'BIO101', section: 'B' }, { id: 'eng', code: 'ENG101', section: 'C' },
    ], att: [
        { enrollment: 'math', date: '2026-12-02', status: 'present' },
        { enrollment: 'bio', date: '2026-12-03', status: 'present' },
        { enrollment: 'eng', date: '2026-12-02', status: 'excused' },
    ], asm: [{ enrollment: 'bio', due: '2026-12-02', submitted: false }] }
    const ind = engine._indicators(course, '2026-12-02')
    assert.equal(ind.attendance_classes, 1)
    assert.equal(ind.assessment_classes, 1)
    assert.match(ind.course_evidence_coverage, /BIO101 \(B\) — No attendance records used \| Due assessments used 1/)
    assert.match(ind.course_evidence_coverage, /ENG101 \(C\) — No attendance records used \| No due assessments used/)
    assert.match(ind.course_evidence_coverage, /MATH101 \(A\) — Attendance records used 1 \(latest 2026-12-02\) \| No due assessments used/)
})

test('a successful closure stays closed across scan dates until the evidence changes', () => {
    let closedEvidence = ''
    let latestFields = {}
    const current = {
        addQuery: () => ({ addOrCondition() {} }), orderByDesc() {}, setLimit() {}, query() {}, next: () => false,
        initialize() {}, setValue: (name, value) => { latestFields[name] = value }, insert: () => 'new-case',
    }
    const closed = {
        addQuery() {}, orderByDesc() {}, setLimit() {}, query() {}, next: () => !!closedEvidence,
        getValue: (name) => ({ state: '3', risk_evidence: closedEvidence })[name],
    }
    const records = [current, closed, { addQuery() {}, setLimit() {}, query() {}, hasNext: () => false }]
    let count = 0
    const Engine = loadScript('risk/RiskScoringEngine.server.js', 'RiskScoringEngine', {
        GlideRecord: function () { return records[count++] },
    })
    const engine = Object.create(Engine.prototype)
    engine.term = 'Test term'
    const student = { id: 'student' }
    const indicators = { attendance_rate: 75, avg_score_pct: 90, missed_submissions: 0, trend: 'stable', attendance_count: 4, assessment_count: 2 }
    const result = { score: 30, level: 'medium', text: 'Low attendance' }
    assert.equal(engine._syncCase(student, 'first', '2026-12-01', indicators, result), 'created')
    closedEvidence = latestFields.risk_evidence
    count = 0
    assert.equal(engine._syncCase(student, 'next-day', '2026-12-02', { ...indicators, enrolled_classes: 2 }, result), 'none')
    count = 0
    latestFields = {}
    assert.equal(engine._syncCase(student, 'new-evidence', '2026-12-03', { ...indicators, attendance_rate: 65 }, result), 'created')
    assert.match(latestFields.risk_evidence, /Attendance rate: 65/)
})

test('counselor check-in actions keep a work note and clear only the saved check-in', () => {
    const fields = { active: '1', sent_on: '2026-12-01 00:00:00', assigned_to: 'counselor', next_check_in_on: '2026-12-02 00:00:00', share_next_check_in: '1' }
    const referral = {
        get: () => true, canWrite: () => true, getValue: (key) => fields[key],
        setValue: (key, value) => { fields[key] = value }, update: () => 'referral',
    }
    const Lifecycle = loadScript('lifecycle/GabayLifecycle.server.js', 'GabayLifecycle', {
        GlideRecord: function () { return referral }, GlideDateTime: function () { this.getValue = () => '2026-12-02 01:00:00' },
        gs: { hasRole: (role) => role === 'x_2252533_gabay.counselor', getUserID: () => 'counselor' },
    })
    const lifecycle = new Lifecycle()
    const submitted = { getUniqueValue: () => 'referral', getValue: () => '2026-12-02 00:00:00' }
    assert.equal(lifecycle.recordCounselorAction(submitted, 'acknowledge'), '')
    assert.equal(fields.referral_acknowledged_on, '2026-12-02 01:00:00')
    assert.match(lifecycle.recordCounselorAction({ ...submitted, getValue: () => '2026-12-01 00:00:00' }, 'complete'), /Refresh/)
    assert.equal(lifecycle.recordCounselorAction(submitted, 'missed'), '')
    assert.equal(fields.next_check_in_on, '')
    assert.equal(fields.share_next_check_in, false)
    assert.match(referral.work_notes, /Check-in missed.*2026-12-02 00:00:00 UTC/)
})

test('check-in history records scheduling, rescheduling, outcomes, and closure once each', () => {
    const entries = []
    const Lifecycle = loadScript('lifecycle/GabayLifecycle.server.js', 'GabayLifecycle', {
        GlideRecord: function () {
            const fields = {}
            return { initialize() {}, setValue: (key, value) => { fields[key] = value }, insert: () => entries.push(fields) }
        },
        gs: { getUserID: () => 'counselor' },
    })
    const lifecycle = new Lifecycle()
    const saved = (date, active = '1', check_in_result = '') => ({
        getUniqueValue: () => 'referral', getValue: (key) => ({ next_check_in_on: date, active, check_in_result })[key],
    })
    const a = '2026-12-04 00:00:00'
    const b = '2026-12-05 00:00:00'
    lifecycle.recordCheckInChange(saved(a), saved(''))
    lifecycle.recordCheckInChange(saved(b), saved(a))
    lifecycle.recordCheckInChange(saved('', '1', 'completed'), saved(b))
    lifecycle.recordCheckInChange(saved('', '1', 'missed'), saved(a))
    lifecycle.recordCheckInChange(saved(b, '0'), saved(b))
    lifecycle.recordCheckInChange(saved(b, '0'), saved(b, '0'))
    assert.deepEqual(entries.map((entry) => entry.event_type), ['scheduled', 'rescheduled', 'completed', 'missed', 'cancelled'])
    assert.equal(entries[1].previous_time, a)
    assert.equal(entries[1].scheduled_time, b)
    assert.equal(entries[2].scheduled_time, b)
})

test('the adviser queue scopes results and shows elapsed time for the oldest sent referral', () => {
    const data = {}
    const criteria = []
    let reads = 0
    runInNewContext(readFileSync(resolve(__dirname, '../src/fluent/portal/referral-queue/server.js'), 'utf8'), {
        data,
        gs: { hasRole: (role) => role === 'x_2252533_gabay.adviser', getUserID: () => 'adviser' },
        GlideDateTime: function (date = '2026-12-03T12:00:00Z') { this.getNumericValue = () => Date.parse(date) },
        GlideRecordSecure: function () {
            return {
                addQuery: (...args) => criteria.push(args), addNotNullQuery: (name) => criteria.push([name, 'not-null']),
                addNullQuery: (name) => criteria.push([name, 'null']), orderBy() {}, setLimit() {}, query() {},
                next: () => reads++ === 0, getUniqueValue: () => 'referral', getDisplayValue: () => '',
                getValue: (key) => ({ number: 'GRF001', sent_on: '2026-12-02T10:00:00Z', referral_acknowledged_on: 'known' })[key],
            }
        },
    })
    assert.deepEqual(criteria, [['active', true], ['sent_on', 'not-null'], ['first_contact_on', 'null'], ['at_risk_case.student.adviser', 'adviser']])
    assert.equal(data.referrals[0].waiting, '1d 2h')
    assert.equal(data.referrals[0].status, 'Acknowledged')
})

test('the adviser queue does not load referral data for other roles', () => {
    const data = {}
    runInNewContext(readFileSync(resolve(__dirname, '../src/fluent/portal/referral-queue/server.js'), 'utf8'), {
        data, gs: { hasRole: (role) => role === 'x_2252533_gabay.student' },
        GlideRecordSecure: function () { assert.fail('The student session must not query this queue') },
    })
    assert.equal(data.canView, false)
    assert.equal(data.referrals.length, 0)
})

test('upload preview records validation results without importing attendance', () => {
    const Upload = loadScript('upload/GabayUpload.server.js', 'GabayUpload', {
        gs: { getProperty: (_key, fallback) => fallback },
        GlideRecord: function () { throw new Error('Preview must not create an import set') },
    })
    const upload = new Upload()
    const fields = { upload_type: 'attendance', uploaded_by: 'faculty', term: Upload.activeTerm(), validation_only: '1' }
    const batch = { getValue: (key) => fields[key], setValue: (key, value) => { fields[key] = value } }
    upload._ownsClaim = () => true
    upload.canUpload = () => true
    upload._readFile = () => ({ rows: [{ line: 2 }, { line: 3 }] })
    upload._context = () => ({})
    upload._checkAttendance = (rows, _ctx, result) => {
        result.rows.push(rows[0])
        result.errors.push({ line: rows[1].line })
    }
    const logged = []
    upload._saveError = (_batch, error) => logged.push(error.line)
    upload._finish = (record, status, message) => { record.setValue('status', status); record.setValue('message', message) }
    assert.equal(upload._process(batch).status, 'partial')
    assert.deepEqual(logged, [3])
    assert.equal(fields.rows_total, 2)
    assert.equal(fields.rows_rejected, 1)
    assert.match(fields.message, /1 lines passed validation/)
})

test('a partial new-day stats run leaves successful draft rows unpublished', () => {
    const writes = []
    const records = {
        enrollment: [{ student: 'student-a' }, { student: 'student-b' }],
        student: [{ sys_id: 'student-a', program: 'Program A' }, { sys_id: 'student-b', program: 'Program B' }],
    }
    const Stats = loadScript('stats/ProgramStats.server.js', 'ProgramStats', {
        GlideRecord: function (tableName) {
            const table = tableName.replace('x_2252533_gabay_', '')
            const rows = records[table] || []
            const draft = {}
            let index = -1
            return {
                addQuery() {}, addNotNullQuery() {}, orderByDesc() {}, setLimit() {}, query() {}, initialize() {},
                next: () => ++index < rows.length, getValue: (field) => rows[index][field],
                getUniqueValue: () => rows[index].sys_id, setValue: (field, value) => { draft[field] = value },
                insert: () => { writes.push(draft); return writes.length === 1 ? 'first-stats-row' : null },
                getLastErrorMessage: () => 'Simulated write failure',
                updateMultiple: () => assert.fail('A partial run must not publish current rows'),
            }
        },
        GlideDateTime: function () { this.getValue = () => '2026-12-02 01:00:00'; this.addSeconds = () => {} },
        RiskScoringEngine: { activeTerm: () => 'Test term' },
        gs: { info() {}, error() {} },
    })
    const stats = new Stats()
    stats._today = () => '2026-12-02'
    assert.equal(stats._run('Test term', '2026-12-02', false).failures, 1)
    assert.deepEqual(writes.map((row) => row.is_latest), [false, false])
})

test('a same-day reporting rerun leaves published rows untouched', () => {
    const queries = []
    const Stats = loadScript('stats/ProgramStats.server.js', 'ProgramStats', {
        GlideRecord: function (table) {
            assert.equal(table, 'x_2252533_gabay_program_stat')
            return { addQuery: (...fields) => queries.push(fields), setLimit() {}, query() {}, hasNext: () => true }
        },
        RiskScoringEngine: { activeTerm: () => 'Test term' }, gs: { info() {} },
    })
    const stats = new Stats()
    stats._today = () => '2026-12-02'
    stats._run = () => assert.fail('Must not recalculate published rows')
    assert.equal(stats.run().skipped, true)
    assert.deepEqual(queries, [['term', 'Test term'], ['stat_date', '2026-12-02'], ['is_latest', true]])
})

test('only a GABAY admin can close an interrupted upload', () => {
    const Upload = loadScript('upload/GabayUpload.server.js', 'GabayUpload', {
        gs: { getUserID: () => 'faculty' }, GlideRecord: function () { assert.fail('Must not load the upload') },
    })
    const upload = new Upload()
    upload.isAdmin = () => false
    assert.equal(upload.closeStalledBatch('batch').ok, false)
})

test('an administrator closes a stale upload only if its saved claim still matches', () => {
    const fields = { status: 'processing', processing_token: 'claim', sys_updated_on: '2026-12-02 00:00:00', sys_mod_count: '3' }
    const queries = []
    const updates = {}
    let reads = 0
    const Upload = loadScript('upload/GabayUpload.server.js', 'GabayUpload', {
        gs: { getUserID: () => 'admin' },
        GlideDateTime: function () {
            this.addSeconds = () => { this.cutoff = true }
            this.getValue = () => this.cutoff ? '2026-12-02 00:30:00' : '2026-12-02 01:00:00'
        },
        GlideRecord: function () {
            if (reads++ === 0) return { get: () => true, getValue: (key) => fields[key] }
            return {
                addQuery: (...criteria) => queries.push(criteria),
                setValue: (key, value) => { updates[key] = value },
                updateMultiple: () => Object.assign(fields, updates),
            }
        },
    })
    const upload = new Upload()
    upload.isAdmin = () => true
    assert.equal(upload.closeStalledBatch('batch').ok, true)
    assert.deepEqual(queries, [['sys_id', 'batch'], ['status', 'processing'], ['processing_token', 'claim'],
        ['sys_updated_on', '2026-12-02 00:00:00'], ['sys_mod_count', '3']])
    assert.equal(fields.status, 'failed')
    assert.equal(fields.finished_on, '2026-12-02 01:00:00')
})

test('an adviser can send a written note when AI is pending', () => {
    const fields = { active: '1', ai_status: 'pending', assigned_to: 'counselor' }
    const referral = {
        get: () => true, canWrite: () => true, getValue: (key) => fields[key],
        setValue: (key, value) => { fields[key] = value }, update: () => 'referral',
        assigned_to: { getDisplayValue: () => 'Test counselor' }, at_risk_case: { getRefRecord: () => ({}) },
    }
    const Lifecycle = loadScript('lifecycle/GabayLifecycle.server.js', 'GabayLifecycle', {
        GlideRecord: function () { return referral },
        GlideDateTime: function () { this.getValue = () => '2026-12-02 00:00:00' },
        gs: { getUserDisplayName: () => 'Test adviser' },
    })
    const lifecycle = new Lifecycle()
    lifecycle._canManageCase = () => true
    lifecycle.validCounselor = (id) => id === 'counselor'
    lifecycle.nextFollowUp = () => '2026-12-09 00:00:00'
    const submitted = { getUniqueValue: () => 'referral', getValue: () => '  ' }
    assert.equal(lifecycle.sendToCounselor(submitted).ok, false)
    submitted.getValue = () => 'Please arrange a check-in.'
    assert.equal(lifecycle.sendToCounselor(submitted).ok, true)
    assert.equal(fields.final_note, 'Please arrange a check-in.')
    assert.equal(fields.ai_status, 'manual')
    assert.equal(fields.due_date, '2026-12-09 00:00:00')
})

test('a follow-up links a new referral to the unsuccessful referral and keeps its outcome', () => {
    const created = {}
    const referral = {
        initialize() {}, setValue: (key, value) => { created[key] = value }, insert: () => 'second-referral',
    }
    const Lifecycle = loadScript('lifecycle/GabayLifecycle.server.js', 'GabayLifecycle', { GlideRecord: function () { return referral } })
    const lifecycle = new Lifecycle()
    lifecycle.validCounselor = (id) => id === 'test-counselor'
    const oldReferral = { id: 'first-referral', outcome: 'no_show' }
    lifecycle._lastFailedReferral = () => oldReferral.id
    const record = { getUniqueValue: () => 'case', getValue: () => 'GCS1' }
    const service = {
        isValidRecord: () => true, getUniqueValue: () => 'another-service',
        getValue: (key) => ({ active: '1', counselor: 'test-counselor' })[key],
    }
    const submitted = { getValue: () => '', selected_service: { getRefRecord: () => service } }
    assert.equal(lifecycle._applyFollowUp(record, submitted, false).ok, false)
    submitted.getValue = () => 'Student asked to try a different service.'
    assert.equal(lifecycle._applyFollowUp(record, submitted, false).ok, true)
    assert.equal(created.previous_referral, 'first-referral')
    assert.equal(created.service, 'another-service')
    assert.equal(oldReferral.outcome, 'no_show')
})

test('summary feedback is attached to the displayed draft instead of inferred from service choice', () => {
    const fields = { ai_status: 'generated', ai_summary_log: 'shown-log', summary_feedback: 'needs_correction', suggested_service_selection: 'yes' }
    const Lifecycle = loadScript('lifecycle/GabayLifecycle.server.js', 'GabayLifecycle')
    const lifecycle = new Lifecycle()
    lifecycle._recordUserAction = (...args) => {
        assert.deepEqual(args, ['shown-log', 'case', 'case_summary', 'needs_correction', true])
        return true
    }
    const record = { getUniqueValue: () => 'case', getValue: (name) => fields[name] }
    assert.equal(lifecycle.recordSummaryFeedback(record), true)
    fields.ai_status = 'pending'
    assert.equal(lifecycle.recordSummaryFeedback(record), false)
})

test('stale evidence and an unavailable comparison window are distinguishable', () => {
    const Engine = loadScript('risk/RiskScoringEngine.server.js', 'RiskScoringEngine')
    const engine = Object.create(Engine.prototype)
    engine.rules = [{ name: 'Low attendance', indicator: 'attendance_rate', operator: 'lt', threshold: 80, weight: 30 }]
    const student = {
        att: [{ date: '2026-10-01', status: 'absent' }, { date: '2026-10-03', status: 'absent' }],
        asm: [{ due: '2026-10-04', submitted: false }],
    }
    const old = engine._indicators(student, '2026-12-02')
    assert.equal(old.trend, 'unknown')
    assert.equal(engine._score(old).level, 'stale')
    assert.equal(engine._score(old).score, null)
    student.asm = []
    const current = engine._indicators(student, '2026-10-05')
    assert.equal(engine._score(current).review, true)
    assert.equal(engine._score(current).level, 'insufficient')
})

test('a late submission counts only after its local submission day', () => {
    const Engine = loadScript('risk/RiskScoringEngine.server.js', 'RiskScoringEngine')
    const engine = Object.create(Engine.prototype)
    const student = { att: [], asm: [{ due: '2026-12-01', submitted: true, submitted_on: '2026-12-02 16:30:00', score: 18, max: 20 }] }
    assert.equal(engine._indicators(student, '2026-12-02').missed_submissions, 1)
    assert.equal(engine._indicators(student, '2026-12-03').avg_score_pct, 90)
})

test('faculty rosters stage only approved enrollments', () => {
    const Upload = loadScript('upload/GabayUpload.server.js', 'GabayUpload')
    const up = new Upload()
    const values = { student_id: 'GBY-0001', course_code: 'IT 211', section: 'IT-2A', ai_consent: 'Y', program: 'Untrusted program' }
    const ctx = { students: { 'GBY-0001': { id: 'student', user: 'account' } }, owners: { 'IT 211|IT-2A': 'faculty' }, uploader: 'faculty' }
    const result = { rows: [], errors: [] }
    up._checkRoster([{ values, line: 2, raw: '' }], ctx, result)
    assert.equal(result.rows[0].fields.student_ref, 'student')
    assert.equal(result.rows[0].fields.ai_consent, undefined)
    assert.equal(result.rows[0].fields.program, undefined)
    ctx.owners = {}
    up._checkRoster([{ values, line: 3, raw: '' }], ctx, result)
    assert.match(result.errors[0].reason, /No approved teaching assignment/)
})

test('AI rejects unsupported figures and renders trusted attendance in the displayed summary', () => {
    const AI = loadScript('ai/GabayAI.server.js', 'GabayAI')
    const ai = new AI()
    const ctx = { services: [], rules: [], payload: { as_of: '2026-12-02', current: { attendance_rate_pct: 40, avg_score_pct: 90, missed_submissions: 2, trend: 'unknown' } } }
    const incorrect = ai._validate(JSON.stringify({ summary: 'Attendance was 99 percent according to the case evidence.' }), ctx)
    assert.match(incorrect.error, /do not match/)
    assert.match(ai._evidenceSummary(ctx, 'Attendance was 90 percent.'), /Attendance was 40%/)
})

test('a case retry leaves the referral queue eligible in the same worker run', () => {
    const AI = loadScript('ai/GabayAI.server.js', 'GabayAI', { gs: { info() {} } })
    const ai = new AI()
    const calls = []
    ai._queuedIds = (table) => table === 'at_risk_case' ? ['case-1', 'case-2'] : ['referral-1']
    ai.generateCaseSummary = (id) => { calls.push(id); return { status: 'retry' } }
    ai.generateReferralNote = (id) => { calls.push(id); return { status: 'generated' } }
    assert.equal(ai.processQueue().processed, 2)
    assert.deepEqual(calls.sort(), ['case-1', 'referral-1'])
})

test('a recorded referral outcome cannot be cleared', () => {
    const Lifecycle = loadScript('lifecycle/GabayLifecycle.server.js', 'GabayLifecycle')
    const lifecycle = new Lifecycle()
    const current = { getValue: (key) => (key === 'sent_on' ? '2026-12-02 00:00:00' : '') }
    const previous = { getValue: () => 'ongoing' }
    assert.match(lifecycle.applyOutcome(current, previous), /cannot be cleared/)
})

test('intervention dates and planned check-in ownership are checked on the referral', () => {
    const Lifecycle = loadScript('lifecycle/GabayLifecycle.server.js', 'GabayLifecycle', {
        GlideDateTime: function () { this.getValue = () => '2026-12-02 12:00:00' },
    })
    const lifecycle = new Lifecycle()
    lifecycle.validCounselor = (id) => id === 'test-counselor'
    const stored = { sent_on: '2026-12-01 00:00:00', assigned_to: 'test-counselor' }
    const record = (values) => ({ getValue: (field) => values[field] })
    const validate = (changes) => lifecycle.validateIntervention(record({ ...stored, ...changes }), record(stored))
    assert.match(validate({ sent_on: '', first_contact_on: '2026-12-02 10:00:00' }), /after the referral is sent/)
    assert.match(validate({ first_contact_on: '2026-11-30 12:00:00' }), /between the referral send time and now/)
    assert.match(validate({ intervention_delivered_on: '2026-12-02 11:00:00' }), /Record first contact/)
    assert.match(validate({ next_check_in_on: '2026-12-02 11:00:00' }), /future time/)
    assert.match(validate({ next_check_in_on: '2026-12-03 11:00:00', assigned_to: '' }), /active GABAY counselor/)
    assert.equal(validate({ first_contact_on: '2026-12-02 10:00:00', next_check_in_on: '2026-12-03 11:00:00' }), '')
})

test('a newly resolved referral documents the intervention or the reason no support was delivered', () => {
    const Lifecycle = loadScript('lifecycle/GabayLifecycle.server.js', 'GabayLifecycle', {
        GlideDateTime: function () { this.getValue = () => '2026-12-02 12:00:00' },
    })
    const lifecycle = new Lifecycle()
    const stored = { sent_on: '2026-12-01 00:00:00', outcome: 'ongoing' }
    const record = (values) => ({ getValue: (field) => values[field] })
    const validate = (changes) => lifecycle.validateIntervention(record({ ...stored, outcome: 'resolved', ...changes }), record(stored))
    assert.match(validate({}), /Choose a resolution basis/)
    assert.match(validate({ resolution_basis: 'support_delivered' }), /Record the support delivered/)
    assert.equal(validate({
        resolution_basis: 'support_delivered', first_contact_on: '2026-12-01 09:00:00',
        intervention_delivered_on: '2026-12-01 10:00:00', intervention_summary: 'Completed a tutoring session.',
    }), '')
    assert.match(validate({ resolution_basis: 'no_support_needed' }), /Explain in Outcome notes/)
    assert.equal(validate({ resolution_basis: 'no_support_needed', outcome_notes: 'Student confirmed they no longer need support.' }), '')
    const legacy = record({ sent_on: stored.sent_on, outcome: 'resolved' })
    assert.equal(lifecycle.validateIntervention(legacy, legacy), '')
})
