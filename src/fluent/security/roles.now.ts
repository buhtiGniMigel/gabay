import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Six GABAY personas. Each role only grants what that job needs (see ACL files).

export const adviser = Role({
    name: 'x_2252533_gabay.adviser',
    description: 'Reviews flagged cases for their own advisees, confirms or dismisses, picks interventions.',
})

export const counselor = Role({
    name: 'x_2252533_gabay.counselor',
    description: 'Works referrals assigned to them; sees basic info of those students and shared case notes only.',
})

export const faculty = Role({
    name: 'x_2252533_gabay.faculty',
    description: 'Raises concerns about students in their classes (portal access added in a later phase).',
})

export const student = Role({
    name: 'x_2252533_gabay.student',
    description: 'Views own support plan and self-refers (portal access added in a later phase). Never sees risk scores.',
})

export const program_head = Role({
    name: 'x_2252533_gabay.program_head',
    description: 'Monitors aggregated trends on dashboards. No access to individual case or note records.',
})

export const gabay_admin = Role({
    name: 'x_2252533_gabay.admin',
    description: 'Data steward: imports records, tunes risk rules and prompts. Full access to GABAY data.',
})
