import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { adviser, counselor, faculty, gabay_admin } from './roles.now'

// Phase 7c: what the portal needs, and nothing more.
//
// Faculty: the "Raise a concern" student lookup reads Student rows through ACLs, so faculty get
// read access to students in their own classes, limited to ID, name (user) and section.
// The before-query rule (filterStudent) applies the same class limit to lists and lookups.
//
// Students and faculty get NO table ACLs on cases or referrals. The portal widgets read those
// rows server-side, filtered by the before-query rules (own self-referrals / own concerns /
// own sent referrals) and show only a short list of plain-language fields. Opening the tables
// directly (list, form, REST) still shows them nothing.

const T_STUDENT = 'x_2252533_gabay_student'

const FACULTY_TEACHES_STUDENT = `
var en = new GlideRecord('x_2252533_gabay_enrollment');
en.setWorkflow(false); // the enrollment query rule hides enrollments from faculty
en.addQuery('instructor', gs.getUserID());
en.addQuery('student', current.getUniqueValue());
en.setLimit(1);
en.query();
answer = en.hasNext();`

Acl({
    $id: Now.ID['acl_student_read_faculty'],
    type: 'record',
    table: T_STUDENT,
    operation: 'read',
    roles: [faculty],
    script: FACULTY_TEACHES_STUDENT,
    description: 'Faculty reads students enrolled in a class they teach (concern form lookup)',
})

// Field ACLs: once a field has its own ACL, the table.* ACL is no longer used for that field,
// so every role that already read these fields through table.* is listed again here.
const LOOKUP_ROLES = [gabay_admin, adviser, counselor, faculty]
const LOOKUP_DESC = 'Basic student field; faculty need it for the concern form lookup'
Acl({ $id: Now.ID['acl_student_read_student_id'], type: 'record', table: T_STUDENT, field: 'student_id', operation: 'read', roles: LOOKUP_ROLES, description: LOOKUP_DESC })
Acl({ $id: Now.ID['acl_student_read_user'], type: 'record', table: T_STUDENT, field: 'user', operation: 'read', roles: LOOKUP_ROLES, description: LOOKUP_DESC })
Acl({ $id: Now.ID['acl_student_read_section'], type: 'record', table: T_STUDENT, field: 'section', operation: 'read', roles: LOOKUP_ROLES, description: LOOKUP_DESC })
