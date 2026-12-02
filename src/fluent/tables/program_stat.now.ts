import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    DateColumn,
    DateTimeColumn,
    IntegerColumn,
    DecimalColumn,
    BooleanColumn,
    Form,
    List,
    default_view,
} from '@servicenow/sdk/core'

export const x_2252533_gabay_program_stat_run = Table({
    name: 'x_2252533_gabay_program_stat_run', label: 'Program Stats Run',
    schema: { run_key: StringColumn({ label: 'Publication lock', maxLength: 20, mandatory: true }) },
    index: [{ name: 'gabay_program_stat_run_unique', element: ['run_key'], unique: true }],
})

// Phase 7a: one row per program per day, written by the nightly "GABAY - Nightly program stats" job.
// Counts only. On purpose there is NO reference to a student, case, referral or user and no free text,
// so a program head who can read this table learns nothing about any single student.
// Source of the program-chair dashboard (Phase 7b).
export const x_2252533_gabay_program_stat = Table({
    name: 'x_2252533_gabay_program_stat',
    label: 'Program Stats',
    display: 'program',
    schema: {
        stat_date: DateColumn({ label: 'Stats date (Manila)', mandatory: true }),
        term: StringColumn({ label: 'Term', maxLength: 40 }),
        program: StringColumn({ label: 'Program', maxLength: 100, mandatory: true }),
        computed_on: DateTimeColumn({ label: 'Computed on' }),
        // Phase 7b: true only on each program's newest row, so dashboards can show "now" without a date filter.
        is_latest: BooleanColumn({ label: 'Latest', default: false }),
        // Dashboard polish: true on past rows rebuilt from weekly Risk Snapshots (ProgramStats.backfillFromSnapshots).
        // Those rows carry only the student counts and cases opened in the 7 days before; other counts stay empty.
        from_snapshots: BooleanColumn({ label: 'Rebuilt from snapshot history', default: false }),

        // Students (latest Risk Snapshot of each active student)
        active_students: IntegerColumn({ label: 'Active students', min: 0 }),
        risk_high: IntegerColumn({ label: 'Risk: high', min: 0 }),
        risk_medium: IntegerColumn({ label: 'Risk: medium', min: 0 }),
        risk_low: IntegerColumn({ label: 'Risk: low', min: 0 }),
        not_scored: IntegerColumn({ label: 'Not scored yet', min: 0 }),
        declining: IntegerColumn({ label: 'Declining trend', min: 0 }),

        // At-Risk Cases
        cases_open: IntegerColumn({ label: 'Cases open', min: 0 }),
        cases_awaiting_review: IntegerColumn({ label: 'Cases awaiting adviser review', min: 0 }),
        cases_needs_info: IntegerColumn({ label: 'Cases needing more info', min: 0 }),
        cases_opened_7d: IntegerColumn({ label: 'Cases opened, last 7 days', min: 0 }),
        cases_confirmed: IntegerColumn({ label: 'Cases confirmed (all time)', min: 0 }),
        cases_dismissed: IntegerColumn({ label: 'Cases dismissed (all time)', min: 0 }),
        // Phase 7b: case opened -> adviser's first decision (Decided on), over all reviewed cases.
        cases_reviewed: IntegerColumn({ label: 'Cases reviewed (all time)', min: 0 }),
        median_review_days: DecimalColumn({ label: 'Median days to adviser review' }),
        // Same value on every row of a day: the median over all programs' reviewed cases (a median of
        // medians would be wrong). The dashboard tile averages it over the latest rows, which returns it exactly.
        median_review_days_all: DecimalColumn({ label: 'Median days to adviser review (all programs)' }),

        // Referrals (sent to a counselor)
        referrals_open: IntegerColumn({ label: 'Referrals open', min: 0 }),
        referrals_overdue: IntegerColumn({ label: 'Referrals past follow-up due', min: 0 }),
        check_ins_due: IntegerColumn({ label: 'Check-ins due', min: 0 }),
        awaiting_first_contact: IntegerColumn({ label: 'Awaiting first contact', min: 0 }),
        median_first_contact_hours: DecimalColumn({ label: 'Median hours to first contact' }),
        support_delivered: IntegerColumn({ label: 'Referrals with documented support', min: 0 }),
        closed_without_support: IntegerColumn({ label: 'Resolved without support', min: 0 }),
        outcome_resolved: IntegerColumn({ label: 'Outcome: resolved', min: 0 }),
        outcome_ongoing: IntegerColumn({ label: 'Outcome: ongoing', min: 0 }),
        outcome_declined: IntegerColumn({ label: 'Outcome: declined by student', min: 0 }),
        outcome_no_show: IntegerColumn({ label: 'Outcome: no show', min: 0 }),
    },
    index: [{ name: 'gabay_program_term_day_unique', element: ['term', 'program', 'stat_date'], unique: true }],
})

List({
    table: 'x_2252533_gabay_program_stat', view: default_view,
    columns: ['program', 'term', 'stat_date', 'computed_on', 'cases_open', 'awaiting_first_contact', 'check_ins_due', 'support_delivered'],
})

Form({
    table: 'x_2252533_gabay_program_stat',
    view: default_view,
    sections: [
        {
            caption: 'Program Stats',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'program', type: 'table_field' },
                        { field: 'stat_date', type: 'table_field' },
                        { field: 'term', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'computed_on', type: 'table_field' },
                        { field: 'is_latest', type: 'table_field' },
                        { field: 'from_snapshots', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Students',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'active_students', type: 'table_field' },
                        { field: 'risk_high', type: 'table_field' },
                        { field: 'risk_medium', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'risk_low', type: 'table_field' },
                        { field: 'not_scored', type: 'table_field' },
                        { field: 'declining', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Cases',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'cases_open', type: 'table_field' },
                        { field: 'cases_awaiting_review', type: 'table_field' },
                        { field: 'cases_needs_info', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'cases_opened_7d', type: 'table_field' },
                        { field: 'cases_confirmed', type: 'table_field' },
                        { field: 'cases_dismissed', type: 'table_field' },
                        { field: 'cases_reviewed', type: 'table_field' },
                        { field: 'median_review_days', type: 'table_field' },
                        { field: 'median_review_days_all', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Referrals',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'referrals_open', type: 'table_field' },
                        { field: 'referrals_overdue', type: 'table_field' },
                        { field: 'awaiting_first_contact', type: 'table_field' },
                        { field: 'median_first_contact_hours', type: 'table_field' },
                        { field: 'check_ins_due', type: 'table_field' },
                        { field: 'outcome_resolved', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'outcome_ongoing', type: 'table_field' },
                        { field: 'outcome_declined', type: 'table_field' },
                        { field: 'outcome_no_show', type: 'table_field' },
                        { field: 'support_delivered', type: 'table_field' },
                        { field: 'closed_without_support', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
