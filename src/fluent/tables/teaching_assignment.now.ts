import '@servicenow/sdk/global'
import { Acl, Form, List, ReferenceColumn, StringColumn, Table, default_view } from '@servicenow/sdk/core'
import { gabay_admin } from '../security/roles.now'

const table = 'x_2252533_gabay_teaching_assignment'

export const x_2252533_gabay_teaching_assignment = Table({
    name: table,
    label: 'Teaching Assignment',
    display: 'course_code',
    audit: true,
    schema: {
        term: StringColumn({ label: 'Term', maxLength: 40, mandatory: true }),
        course_code: StringColumn({ label: 'Course code', maxLength: 40, mandatory: true }),
        section: StringColumn({ label: 'Section', maxLength: 40, mandatory: true }),
        instructor: ReferenceColumn({ label: 'Instructor', referenceTable: 'sys_user', mandatory: true, referenceQualCondition: 'active=true' }),
    },
    index: [{ name: 'gabay_teaching_section_unique', element: ['term', 'course_code', 'section'], unique: true }],
})

Form({ table: table, view: default_view, sections: [{ caption: 'Teaching Assignment', content: [{ layout: 'one-column', elements: [
    { field: 'term', type: 'table_field' }, { field: 'course_code', type: 'table_field' },
    { field: 'section', type: 'table_field' }, { field: 'instructor', type: 'table_field' },
] }] }] })
List({ table: table, view: default_view, columns: ['term', 'course_code', 'section', 'instructor'] })

Acl({ $id: Now.ID['acl_teaching_assignment_read'], type: 'record', table: table, operation: 'read', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_teaching_assignment_create'], type: 'record', table: table, operation: 'create', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_teaching_assignment_write'], type: 'record', table: table, operation: 'write', roles: [gabay_admin] })
Acl({ $id: Now.ID['acl_teaching_assignment_delete'], type: 'record', table: table, operation: 'delete', roles: [gabay_admin] })
