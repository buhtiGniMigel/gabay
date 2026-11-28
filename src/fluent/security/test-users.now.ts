import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Fake test users for impersonation testing. No passwords are set, so nobody can log in as them;
// an admin uses "Impersonate User" instead. Emails use the reserved example.com domain.

export const adviserA = Record({
    $id: Now.ID['user_adviser_a'],
    table: 'sys_user',
    data: {
        user_name: 'gabay.adviser.a',
        first_name: 'Test Adviser',
        last_name: 'A',
        email: 'gabay.adviser.a@example.com',
        active: true,
    },
})

export const adviserB = Record({
    $id: Now.ID['user_adviser_b'],
    table: 'sys_user',
    data: {
        user_name: 'gabay.adviser.b',
        first_name: 'Test Adviser',
        last_name: 'B',
        email: 'gabay.adviser.b@example.com',
        active: true,
    },
})

export const counselorUser = Record({
    $id: Now.ID['user_counselor'],
    table: 'sys_user',
    data: {
        user_name: 'gabay.counselor',
        first_name: 'Test',
        last_name: 'Counselor',
        email: 'gabay.counselor@example.com',
        active: true,
    },
})

export const facultyUser = Record({
    $id: Now.ID['user_faculty'],
    table: 'sys_user',
    data: {
        user_name: 'gabay.faculty',
        first_name: 'Test',
        last_name: 'Faculty',
        email: 'gabay.faculty@example.com',
        active: true,
    },
})

// Phase 8: a second instructor, so each class has its own owner. Test Faculty uploads and teaches IT-2A;
// Test Faculty B uploads and teaches CS-2A. An upload for the other's section is rejected.
export const facultyUserB = Record({
    $id: Now.ID['user_faculty_b'],
    table: 'sys_user',
    data: {
        user_name: 'gabay.faculty.b',
        first_name: 'Test Faculty',
        last_name: 'B',
        email: 'gabay.faculty.b@example.com',
        active: true,
    },
})

export const studentJuan = Record({
    $id: Now.ID['user_student_juan'],
    table: 'sys_user',
    data: {
        user_name: 'gabay.student.juan',
        // Display name "Juan Dela Cruz" for the demo story; user_name still marks it as a test account.
        first_name: 'Juan',
        last_name: 'Dela Cruz',
        email: 'gabay.student.juan@example.com',
        active: true,
    },
})

export const programHeadUser = Record({
    $id: Now.ID['user_program_head'],
    table: 'sys_user',
    data: {
        user_name: 'gabay.program.head',
        first_name: 'Test Program',
        last_name: 'Head',
        email: 'gabay.program.head@example.com',
        active: true,
    },
})

export const adminUser = Record({
    $id: Now.ID['user_gabay_admin'],
    table: 'sys_user',
    data: {
        user_name: 'gabay.admin',
        first_name: 'Test GABAY',
        last_name: 'Admin',
        email: 'gabay.admin@example.com',
        active: true,
    },
})

// Role assignments are NOT defined here: ServiceNow does not install sys_user_has_role
// records from an application package (user-role grants are instance data, not app metadata).
// They are applied by scripts/assign-test-roles.js instead.
