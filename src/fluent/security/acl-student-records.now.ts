import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { adviser, counselor, gabay_admin } from './roles.now'

// Row-level ACLs for the source tables: Student, Enrollment, Attendance, Assessment, Risk Snapshot.
// Rule of thumb: GABAY admin sees everything; an adviser sees only their own advisees;
// a counselor sees basic Student info only for students with a referral assigned to them.
// Only GABAY admin (or system scripts) create, change or delete these records.

const ADVISER_OF_STUDENT = "answer = String(current.adviser) == gs.getUserID();"
const ADVISER_VIA_STUDENT = "answer = String(current.student.adviser) == gs.getUserID();"
const ADVISER_VIA_ENROLLMENT = "answer = String(current.enrollment.student.adviser) == gs.getUserID();"
const COUNSELOR_HAS_REFERRAL_FOR_STUDENT = `
var ref = new GlideRecord('x_2252533_gabay_referral');
ref.addQuery('assigned_to', gs.getUserID());
ref.addQuery('sent_on', 'ISNOTEMPTY'); // only referrals the adviser has sent
ref.addQuery('at_risk_case.student', current.getUniqueValue());
ref.setLimit(1);
ref.query();
answer = ref.hasNext();`

// ---------- Student ----------
const T_STUDENT = 'x_2252533_gabay_student'
Acl({ $id: Now.ID['acl_student_read_admin'], type: 'record', table: T_STUDENT, operation: 'read', roles: [gabay_admin], description: 'GABAY admin reads all students' })
Acl({ $id: Now.ID['acl_student_read_adviser'], type: 'record', table: T_STUDENT, operation: 'read', roles: [adviser], script: ADVISER_OF_STUDENT, description: 'Adviser reads own advisees only' })
Acl({ $id: Now.ID['acl_student_read_counselor'], type: 'record', table: T_STUDENT, operation: 'read', roles: [counselor], script: COUNSELOR_HAS_REFERRAL_FOR_STUDENT, description: 'Counselor reads students who have a referral assigned to them' })
Acl({ $id: Now.ID['acl_student_read_fields'], type: 'record', table: T_STUDENT, field: '*', operation: 'read', roles: [gabay_admin, adviser, counselor], description: 'Basic student fields' })
Acl({ $id: Now.ID['acl_student_read_ai_consent'], type: 'record', table: T_STUDENT, field: 'ai_consent', operation: 'read', roles: [gabay_admin, adviser], description: 'AI consent is not basic info: hidden from counselors' })
// Phase 7b: the risk pointer is for advisers and admins, not counselors (same rule as ai_consent)
Acl({ $id: Now.ID['acl_student_read_latest_snap'], type: 'record', table: T_STUDENT, field: 'latest_snapshot', operation: 'read', roles: [gabay_admin, adviser], description: 'Risk snapshot pointer: hidden from counselors' })
Acl({ $id: Now.ID['acl_student_write'], type: 'record', table: T_STUDENT, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_student_write_fields'], type: 'record', table: T_STUDENT, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_student_create'], type: 'record', table: T_STUDENT, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_student_create_fields'], type: 'record', table: T_STUDENT, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_student_delete'], type: 'record', table: T_STUDENT, operation: 'delete', roles: [gabay_admin] })

// ---------- Enrollment ----------
const T_ENROLLMENT = 'x_2252533_gabay_enrollment'
Acl({ $id: Now.ID['acl_enrollment_read_admin'], type: 'record', table: T_ENROLLMENT, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_enrollment_read_adviser'], type: 'record', table: T_ENROLLMENT, operation: 'read', roles: [adviser], script: ADVISER_VIA_STUDENT, description: 'Adviser reads enrollments of own advisees' })
Acl({ $id: Now.ID['acl_enrollment_read_fields'], type: 'record', table: T_ENROLLMENT, field: '*', operation: 'read', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_enrollment_write'], type: 'record', table: T_ENROLLMENT, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_enrollment_write_fields'], type: 'record', table: T_ENROLLMENT, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_enrollment_create'], type: 'record', table: T_ENROLLMENT, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_enrollment_create_fields'], type: 'record', table: T_ENROLLMENT, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_enrollment_delete'], type: 'record', table: T_ENROLLMENT, operation: 'delete', roles: [gabay_admin] })

// ---------- Attendance ----------
const T_ATTENDANCE = 'x_2252533_gabay_attendance'
Acl({ $id: Now.ID['acl_attendance_read_admin'], type: 'record', table: T_ATTENDANCE, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_attendance_read_adviser'], type: 'record', table: T_ATTENDANCE, operation: 'read', roles: [adviser], script: ADVISER_VIA_ENROLLMENT, description: 'Adviser reads attendance of own advisees' })
Acl({ $id: Now.ID['acl_attendance_read_fields'], type: 'record', table: T_ATTENDANCE, field: '*', operation: 'read', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_attendance_write'], type: 'record', table: T_ATTENDANCE, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_attendance_write_fields'], type: 'record', table: T_ATTENDANCE, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_attendance_create'], type: 'record', table: T_ATTENDANCE, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_attendance_create_fields'], type: 'record', table: T_ATTENDANCE, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_attendance_delete'], type: 'record', table: T_ATTENDANCE, operation: 'delete', roles: [gabay_admin] })

// ---------- Assessment ----------
const T_ASSESSMENT = 'x_2252533_gabay_assessment'
Acl({ $id: Now.ID['acl_assessment_read_admin'], type: 'record', table: T_ASSESSMENT, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_assessment_read_adviser'], type: 'record', table: T_ASSESSMENT, operation: 'read', roles: [adviser], script: ADVISER_VIA_ENROLLMENT, description: 'Adviser reads assessments of own advisees' })
Acl({ $id: Now.ID['acl_assessment_read_fields'], type: 'record', table: T_ASSESSMENT, field: '*', operation: 'read', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_assessment_write'], type: 'record', table: T_ASSESSMENT, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_assessment_write_fields'], type: 'record', table: T_ASSESSMENT, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_assessment_create'], type: 'record', table: T_ASSESSMENT, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_assessment_create_fields'], type: 'record', table: T_ASSESSMENT, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_assessment_delete'], type: 'record', table: T_ASSESSMENT, operation: 'delete', roles: [gabay_admin] })

// ---------- Risk Snapshot ----------
const T_SNAPSHOT = 'x_2252533_gabay_risk_snapshot'
Acl({ $id: Now.ID['acl_snapshot_read_admin'], type: 'record', table: T_SNAPSHOT, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_snapshot_read_adviser'], type: 'record', table: T_SNAPSHOT, operation: 'read', roles: [adviser], script: ADVISER_VIA_STUDENT, description: 'Adviser reads snapshots of own advisees' })
Acl({ $id: Now.ID['acl_snapshot_read_fields'], type: 'record', table: T_SNAPSHOT, field: '*', operation: 'read', roles: [gabay_admin, adviser] })
Acl({ $id: Now.ID['acl_snapshot_write'], type: 'record', table: T_SNAPSHOT, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_snapshot_write_fields'], type: 'record', table: T_SNAPSHOT, field: '*', operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_snapshot_create'], type: 'record', table: T_SNAPSHOT, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_snapshot_create_fields'], type: 'record', table: T_SNAPSHOT, field: '*', operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_snapshot_delete'], type: 'record', table: T_SNAPSHOT, operation: 'delete', roles: [gabay_admin] })
