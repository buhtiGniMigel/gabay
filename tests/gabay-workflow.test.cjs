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
