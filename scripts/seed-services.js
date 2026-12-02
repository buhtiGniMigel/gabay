// The 10 campus Support Services (configuration, not student data). ALL DATA IS FAKE.
// Moved out of the old scripts/seed-data.js in Phase 8. Student data now comes only from uploads.
//
// Run in the GABAY scope (only needed on a fresh instance):
//   now-sdk exec --file scripts/seed-services.js --auth pdi
//
// Matched by name and updated in place, so sys_ids (and every referral pointing at them) stay stable.
// Counselors are set separately by scripts/set-service-counselors.js.

var P = 'x_2252533_gabay_';

var SERVICES = [
    ['Peer Tutoring', 'Learning Resource Center',
        'One-on-one or small-group tutoring by trained senior students in programming, math and general education courses.',
        'All enrolled students. Referral or walk-in.', 'LRC, 2nd floor Library · tutoring@example.edu'],
    ['Guidance and Counseling', 'Guidance Office',
        'Individual counseling for personal, family, emotional and adjustment concerns by licensed guidance counselors.',
        'All enrolled students. Confidential.', 'Guidance Office, Student Center · guidance@example.edu'],
    ['Academic Advising', 'Office of the Program Chair',
        'Help with study load, subject sequencing, retention status, shifting and leave-of-absence options.',
        'All enrolled students.', 'College of Computing Studies · advising@example.edu'],
    ['Study Skills Workshop', 'Learning Resource Center',
        'Short workshops on time management, note-taking, exam preparation and avoiding procrastination.',
        'All enrolled students. Scheduled every two weeks.', 'LRC · workshops@example.edu'],
    ['Writing Center', 'Learning Resource Center',
        'Feedback on essays, reports and technical documentation; help with citation and academic integrity.',
        'All enrolled students. Book a 30-minute slot.', 'LRC · writing@example.edu'],
    ['Mental Health and Wellness', 'University Wellness Center',
        'Psychological first aid, wellness check-ins and referral to a partner psychologist when needed.',
        'All enrolled students. Urgent cases seen the same day.', 'Wellness Center · wellness@example.edu'],
    ['Financial Aid and Scholarships', 'Office of Student Financial Assistance',
        'Emergency grants, tuition installment plans, scholarship and student assistantship applications.',
        'Students with financial difficulty. Requires an interview.', 'OSFA, Admin Building · osfa@example.edu'],
    ['University Health Services', 'University Clinic',
        'Medical consultation, medical certificates for excused absences, and referral to partner hospitals.',
        'All enrolled students.', 'University Clinic · clinic@example.edu'],
    ['Student Accessibility Services', 'Office of Student Affairs',
        'Reasonable accommodations for students with disabilities or long-term health conditions.',
        'Students with documented needs.', 'OSA · accessibility@example.edu'],
    ['Programming Lab Mentoring', 'College of Computing Studies',
        'Open lab hours with faculty mentors for programming exercises, lab activities and project debugging.',
        'Computing students (BSIT, BSCS).', 'CCS Lab 3 · labmentor@example.edu'],
];

var created = 0, updated = 0;
for (var s = 0; s < SERVICES.length; s++) {
    var gr = new GlideRecord(P + 'support_svc');
    var exists = gr.get('name', SERVICES[s][0]);
    if (!exists) { gr.initialize(); gr.setValue('name', SERVICES[s][0]); }
    gr.setValue('office', SERVICES[s][1]);
    gr.setValue('description', SERVICES[s][2]);
    gr.setValue('eligibility', SERVICES[s][3]);
    gr.setValue('contact', SERVICES[s][4]);
    gr.setValue('active', 'true');
    var id = exists ? gr.update() : gr.insert();
    if (!id) throw new Error('write failed for service ' + SERVICES[s][0] + ': ' + gr.getLastErrorMessage());
    if (exists) updated++; else created++;
}
gs.info('SERVICES created ' + created + ', updated ' + updated);
