import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_assessment_create: {
                        table: 'sys_security_acl'
                        id: '9bb7f86ba0c046eb92a0b7c07620ead2'
                    }
                    acl_assessment_create_fields: {
                        table: 'sys_security_acl'
                        id: 'e8233d3fc7394784a23f75aff741e54b'
                    }
                    acl_assessment_delete: {
                        table: 'sys_security_acl'
                        id: '9e3c8eaf065845a899a7f156bac572b2'
                    }
                    acl_assessment_read_admin: {
                        table: 'sys_security_acl'
                        id: 'c41b8ab6e7d043e0971fed1682c4a886'
                    }
                    acl_assessment_read_adviser: {
                        table: 'sys_security_acl'
                        id: 'f3db52ad4c064c0bb09462c593ab6ad2'
                    }
                    acl_assessment_read_fields: {
                        table: 'sys_security_acl'
                        id: '2e91ab01aa184e5e901ee1c0962c0f2f'
                    }
                    acl_assessment_write: {
                        table: 'sys_security_acl'
                        id: 'db6ec92938e947558615ad4d6399f565'
                    }
                    acl_assessment_write_fields: {
                        table: 'sys_security_acl'
                        id: 'd06a6649d57a4e8d82d0b78df9cca7a8'
                    }
                    acl_attendance_create: {
                        table: 'sys_security_acl'
                        id: '9d46de455a1a47d492d11638f8cc4e91'
                    }
                    acl_attendance_create_fields: {
                        table: 'sys_security_acl'
                        id: '00bee2dfb1534c749309884626c6c4f2'
                    }
                    acl_attendance_delete: {
                        table: 'sys_security_acl'
                        id: '3639b194e44f46c2bb096d699bcd7e02'
                    }
                    acl_attendance_read_admin: {
                        table: 'sys_security_acl'
                        id: 'fc9937ad8b004705998854a8965e1f7a'
                    }
                    acl_attendance_read_adviser: {
                        table: 'sys_security_acl'
                        id: '4ddd19e90c9045ae9b4c86ad337019b1'
                    }
                    acl_attendance_read_fields: {
                        table: 'sys_security_acl'
                        id: '2c4fe6f7bbe5468c85af56f1da232bff'
                    }
                    acl_attendance_write: {
                        table: 'sys_security_acl'
                        id: '8b76d6a397974bdc9564832fc9d22131'
                    }
                    acl_attendance_write_fields: {
                        table: 'sys_security_acl'
                        id: '7a019432d0ff4f13b98c6367f6ee00bc'
                    }
                    acl_case_ai_busy_attempts_write: {
                        table: 'sys_security_acl'
                        id: 'e62286b431514c3aa236cc7b753ab0de'
                    }
                    acl_case_ai_lock_token_write: {
                        table: 'sys_security_acl'
                        id: '99e421101b974675bb6009690820d51c'
                    }
                    acl_case_ai_locked_on_write: {
                        table: 'sys_security_acl'
                        id: '61f6efa31d9245d795194b686dc29868'
                    }
                    acl_case_ai_recs_write: {
                        table: 'sys_security_acl'
                        id: 'ff2e20bd00274b0bbf162a036e61fc1f'
                    }
                    acl_case_ai_status_write: {
                        table: 'sys_security_acl'
                        id: 'f36c14bdcce04621887ee62596ecaf4a'
                    }
                    acl_case_ai_summary_write: {
                        table: 'sys_security_acl'
                        id: '675dff4e290c4ec98e873d1aa44e9530'
                    }
                    acl_case_create: {
                        table: 'sys_security_acl'
                        id: '8957cbc739d94616bc681e74e55f7182'
                    }
                    acl_case_create_fields: {
                        table: 'sys_security_acl'
                        id: 'f0d10d6fae3343e78eee736b7b9dae4f'
                    }
                    acl_case_decided_on_write: {
                        table: 'sys_security_acl'
                        id: 'ec34578eac1f439f8d56f99dc5f8514d'
                    }
                    acl_case_delete: {
                        table: 'sys_security_acl'
                        id: '24dd244931bc4181974c1817e832b8f1'
                    }
                    acl_case_journal_read: {
                        table: 'sys_security_acl'
                        id: '320eea3cb30949899a0230e4975e5238'
                    }
                    acl_case_read_admin: {
                        table: 'sys_security_acl'
                        id: '8928aa83212f4f589f97340f29aa530c'
                    }
                    acl_case_read_adviser: {
                        table: 'sys_security_acl'
                        id: 'c16074c46a4e45b8bb4ceb64569c316d'
                    }
                    acl_case_read_fields: {
                        table: 'sys_security_acl'
                        id: '6d3bdffafd1c46b9bbbfdc6fbca5ff7d'
                    }
                    acl_case_work_notes_read: {
                        table: 'sys_security_acl'
                        id: '7e10d3b28a914724b65b51f8a4337c2c'
                    }
                    acl_case_work_notes_write: {
                        table: 'sys_security_acl'
                        id: '9210a4d23f534e3bbc35649bb033f10e'
                    }
                    acl_case_write_admin: {
                        table: 'sys_security_acl'
                        id: '42b29621dddc4080972f438e40114a70'
                    }
                    acl_case_write_adviser: {
                        table: 'sys_security_acl'
                        id: '2165c97cd2e54469be2429ae8c094b7f'
                    }
                    acl_case_write_fields: {
                        table: 'sys_security_acl'
                        id: '196479bfc9c0440181faa34787d51450'
                    }
                    acl_enrollment_create: {
                        table: 'sys_security_acl'
                        id: 'adcc0fc9cd094331830f205cc46a0c6c'
                    }
                    acl_enrollment_create_fields: {
                        table: 'sys_security_acl'
                        id: 'b6d22596d92b4590aad08d899d5eb51d'
                    }
                    acl_enrollment_delete: {
                        table: 'sys_security_acl'
                        id: '36891d8b48ba416da322b8156e51afe6'
                    }
                    acl_enrollment_read_admin: {
                        table: 'sys_security_acl'
                        id: '58fe5aa2a23a4d998590425473416da0'
                    }
                    acl_enrollment_read_adviser: {
                        table: 'sys_security_acl'
                        id: 'fda9d3483b3748a88812cd6e49016698'
                    }
                    acl_enrollment_read_fields: {
                        table: 'sys_security_acl'
                        id: '471382428e7a4dd0b8cf200177b47506'
                    }
                    acl_enrollment_write: {
                        table: 'sys_security_acl'
                        id: 'a8a289b8bc6c4ef49f00f9019ca9bfee'
                    }
                    acl_enrollment_write_fields: {
                        table: 'sys_security_acl'
                        id: '7a57f7c6ad1c48a0a5b3597c65d76ab4'
                    }
                    acl_gabay_ajax_execute: {
                        table: 'sys_security_acl'
                        id: 'da1ba758051b4646b66e124578c1c8f6'
                    }
                    acl_imp_assessment_create: {
                        table: 'sys_security_acl'
                        id: 'c3224a56923347c29f0f8aec74fc582c'
                    }
                    acl_imp_assessment_delete: {
                        table: 'sys_security_acl'
                        id: '908307d79b04430887ad5f70be31adaf'
                    }
                    acl_imp_assessment_read: {
                        table: 'sys_security_acl'
                        id: '9252f028ebac42539004aa1264af5931'
                    }
                    acl_imp_assessment_write: {
                        table: 'sys_security_acl'
                        id: '0cd4808cd2534bc6b6a9b04122bcb4a1'
                    }
                    acl_imp_attendance_create: {
                        table: 'sys_security_acl'
                        id: '906a49d22a0440af9d6cffedddf0de8a'
                    }
                    acl_imp_attendance_delete: {
                        table: 'sys_security_acl'
                        id: '677cf63993304f8d9e837307b680e83d'
                    }
                    acl_imp_attendance_read: {
                        table: 'sys_security_acl'
                        id: 'c4637862298f4ac18a49ce7b24de83ad'
                    }
                    acl_imp_attendance_write: {
                        table: 'sys_security_acl'
                        id: 'ab4c00b46c4e425ebab23e3954615e8e'
                    }
                    acl_imp_roster_create: {
                        table: 'sys_security_acl'
                        id: '7c122bab6c794ad3a2a2cd1eb8cf3db9'
                    }
                    acl_imp_roster_delete: {
                        table: 'sys_security_acl'
                        id: '322bb4defb2045bdb0a08382d94f808d'
                    }
                    acl_imp_roster_read: {
                        table: 'sys_security_acl'
                        id: 'f32c10d310a74a8fa93e4b24a0a1285f'
                    }
                    acl_imp_roster_write: {
                        table: 'sys_security_acl'
                        id: '74b230c9fa8e4b3eb1af6d340c590b1e'
                    }
                    acl_log_create: {
                        table: 'sys_security_acl'
                        id: '3e1d1cc5eaa441b9b3a11df90bc04718'
                    }
                    acl_log_create_fields: {
                        table: 'sys_security_acl'
                        id: 'f9be5e425abb4c598e5f6fa396073368'
                    }
                    acl_log_delete: {
                        table: 'sys_security_acl'
                        id: '18d3898d8f364d80bde27ce837630f86'
                    }
                    acl_log_read: {
                        table: 'sys_security_acl'
                        id: '2f9345d0ca144d6390830090549dfb64'
                    }
                    acl_log_read_fields: {
                        table: 'sys_security_acl'
                        id: '03129c92da1642ad878114f2a07e4d76'
                    }
                    acl_log_write: {
                        table: 'sys_security_acl'
                        id: '48bdf688c4bd47b1b8c345ef02371012'
                    }
                    acl_log_write_fields: {
                        table: 'sys_security_acl'
                        id: '0f2b8cb3354e49ab8ef64c9fbd01721e'
                    }
                    acl_note_create: {
                        table: 'sys_security_acl'
                        id: 'f1adda1213b840c19360bce006bec868'
                    }
                    acl_note_create_fields: {
                        table: 'sys_security_acl'
                        id: 'ffffe7099d8345e79f788606b8776d78'
                    }
                    acl_note_delete: {
                        table: 'sys_security_acl'
                        id: '9dca848b56a840a9ab10c2feabddf07e'
                    }
                    acl_note_read_admin: {
                        table: 'sys_security_acl'
                        id: 'c821db1ddcfd46219f5bf3c37e19ddaf'
                    }
                    acl_note_read_adviser: {
                        table: 'sys_security_acl'
                        id: '70f2374b7c2d4332a6cf5f3402ddfe34'
                    }
                    acl_note_read_counselor: {
                        table: 'sys_security_acl'
                        id: '1aa1d88533db4cb28655bb50779bba24'
                    }
                    acl_note_read_fields: {
                        table: 'sys_security_acl'
                        id: 'bce5daa0b0b14947ad07391e2e9c16c4'
                    }
                    acl_note_write_admin: {
                        table: 'sys_security_acl'
                        id: 'd227173f2ff94e408376286f231f3662'
                    }
                    acl_note_write_adviser: {
                        table: 'sys_security_acl'
                        id: '4e67ecf657064d5da06c209c7633f744'
                    }
                    acl_note_write_fields: {
                        table: 'sys_security_acl'
                        id: '0d0fca12adea40339c18b779f5839c94'
                    }
                    acl_prompt_create: {
                        table: 'sys_security_acl'
                        id: 'af1ac07dcdbb4401938b8ac7450f53d6'
                    }
                    acl_prompt_create_fields: {
                        table: 'sys_security_acl'
                        id: 'fa76ed996bcd49efb5047ad02638a36a'
                    }
                    acl_prompt_delete: {
                        table: 'sys_security_acl'
                        id: '2e63e0d5f03b46d2bdecc4336be2b9af'
                    }
                    acl_prompt_read: {
                        table: 'sys_security_acl'
                        id: 'addf2e7fdfe14997a62a8d02da8ef973'
                    }
                    acl_prompt_read_fields: {
                        table: 'sys_security_acl'
                        id: '32302a6c1998404f96494b13ae7aa19b'
                    }
                    acl_prompt_write: {
                        table: 'sys_security_acl'
                        id: '2f8aa6d8eb914a48944f2a57da290d16'
                    }
                    acl_prompt_write_fields: {
                        table: 'sys_security_acl'
                        id: '1aff00932bb941a6b6b080daf4a92425'
                    }
                    acl_ref_ai_draft_write: {
                        table: 'sys_security_acl'
                        id: 'b054c00d3f014c1fbc8c84b4617a3399'
                    }
                    acl_ref_ai_status_write: {
                        table: 'sys_security_acl'
                        id: '993b67c4fc28426096409da03cbdb380'
                    }
                    acl_ref_assigned_to_write: {
                        table: 'sys_security_acl'
                        id: 'f170791515d6494aa4a8677762b0f95d'
                    }
                    acl_ref_case_write: {
                        table: 'sys_security_acl'
                        id: '58f5bf1e0f014232a144c65180809c41'
                    }
                    acl_ref_create: {
                        table: 'sys_security_acl'
                        id: 'a63de6f8755048f29e6d50dc29f7e3d1'
                    }
                    acl_ref_create_fields: {
                        table: 'sys_security_acl'
                        id: '8762b4b4b92e4b1aa201502f6150364b'
                    }
                    acl_ref_delete: {
                        table: 'sys_security_acl'
                        id: '5b4b7e42b5e4446d931090f5ffe6d593'
                    }
                    acl_ref_final_note_write: {
                        table: 'sys_security_acl'
                        id: 'f6394ea1903d425098298690f427b7aa'
                    }
                    acl_ref_journal_read: {
                        table: 'sys_security_acl'
                        id: 'a63378481e384a82b6d2eef853f3530e'
                    }
                    acl_ref_read_admin: {
                        table: 'sys_security_acl'
                        id: '0b7f03b0469341158a65e7d2dd580721'
                    }
                    acl_ref_read_adviser: {
                        table: 'sys_security_acl'
                        id: '940cfed39ed84fe0ac89e9ed6e66f420'
                    }
                    acl_ref_read_counselor: {
                        table: 'sys_security_acl'
                        id: 'cb48ddbcca984fb7952137695e89042a'
                    }
                    acl_ref_read_fields: {
                        table: 'sys_security_acl'
                        id: '6f0530e182ed482d89961e01df05fcc0'
                    }
                    acl_ref_sent_on_write: {
                        table: 'sys_security_acl'
                        id: '4f33317f75c543639d0b3bd1668b5bf5'
                    }
                    acl_ref_service_write: {
                        table: 'sys_security_acl'
                        id: '4073ca382c334cec9c857662ae634323'
                    }
                    acl_ref_work_notes_read: {
                        table: 'sys_security_acl'
                        id: '7b04c2d841644497949658ee3c52bf35'
                    }
                    acl_ref_work_notes_write: {
                        table: 'sys_security_acl'
                        id: '5e7e297dcbdb4fb79eb4cd7ff0893c77'
                    }
                    acl_ref_write_admin: {
                        table: 'sys_security_acl'
                        id: 'd1188fe62daa4b2ab6e04fe10d39df8c'
                    }
                    acl_ref_write_adviser: {
                        table: 'sys_security_acl'
                        id: '1b629843f0a14ab98504edc25ef4098d'
                    }
                    acl_ref_write_counselor: {
                        table: 'sys_security_acl'
                        id: 'd83883b2473946abb2c263ae924d96b7'
                    }
                    acl_ref_write_fields: {
                        table: 'sys_security_acl'
                        id: 'f2fd303df4304774a5891b7c4fcaacc4'
                    }
                    acl_rule_create: {
                        table: 'sys_security_acl'
                        id: 'd0dd3f33140c445fa7aaae244d4492b9'
                    }
                    acl_rule_create_fields: {
                        table: 'sys_security_acl'
                        id: '7e55b5e84e3c46bd8bae3bbbaca4cb66'
                    }
                    acl_rule_delete: {
                        table: 'sys_security_acl'
                        id: 'a40279cae5794f63b5bc4ffdac0634a7'
                    }
                    acl_rule_read: {
                        table: 'sys_security_acl'
                        id: 'd167c6dab2a244859683c12feaa57a57'
                    }
                    acl_rule_read_fields: {
                        table: 'sys_security_acl'
                        id: 'abbbddd1af3d4ecebd1ac327eedf524c'
                    }
                    acl_rule_write: {
                        table: 'sys_security_acl'
                        id: 'ab07b70e839545e0803cd2e06baf3a5a'
                    }
                    acl_rule_write_fields: {
                        table: 'sys_security_acl'
                        id: 'f5297b3ae10c4c2caab7fd0020ca7b4e'
                    }
                    acl_snapshot_create: {
                        table: 'sys_security_acl'
                        id: 'ff6f2fcce55646eb9ec99778e41d1d86'
                    }
                    acl_snapshot_create_fields: {
                        table: 'sys_security_acl'
                        id: '361b1ec4a92144bf9ab15ae02d903f92'
                    }
                    acl_snapshot_delete: {
                        table: 'sys_security_acl'
                        id: 'f18a961b02d74ec59a9eed1def35c7d2'
                    }
                    acl_snapshot_read_admin: {
                        table: 'sys_security_acl'
                        id: '8540cd36e94a442c8b83339f1ff25d87'
                    }
                    acl_snapshot_read_adviser: {
                        table: 'sys_security_acl'
                        id: 'b4938692d26846b59822fce08eaf2720'
                    }
                    acl_snapshot_read_fields: {
                        table: 'sys_security_acl'
                        id: '7a0a405dd6b147d2b4f2cff704469f31'
                    }
                    acl_snapshot_write: {
                        table: 'sys_security_acl'
                        id: 'c1101d4557524264b4f55f48dad6db23'
                    }
                    acl_snapshot_write_fields: {
                        table: 'sys_security_acl'
                        id: '80930ae2d81f484f804cce109b2cb1b6'
                    }
                    acl_stat_create: {
                        table: 'sys_security_acl'
                        id: 'cc3a3f30d7dd47348af16b5886f5d517'
                    }
                    acl_stat_create_fields: {
                        table: 'sys_security_acl'
                        id: '373c5ea89d64447093f58db195e38e8f'
                    }
                    acl_stat_delete: {
                        table: 'sys_security_acl'
                        id: '8f8af49b10bd4343a5800c0792b3655c'
                    }
                    acl_stat_read: {
                        table: 'sys_security_acl'
                        id: 'dab4c1863d924e5fba41829cdafa210f'
                    }
                    acl_stat_read_fields: {
                        table: 'sys_security_acl'
                        id: '6c50ef5a7a374ab5908f3cad7cbbc064'
                    }
                    acl_stat_write: {
                        table: 'sys_security_acl'
                        id: 'fdd6b5510f55486ca11ea0b23372849a'
                    }
                    acl_stat_write_fields: {
                        table: 'sys_security_acl'
                        id: '9b22483c2f5244c6911a0d48cafd1c73'
                    }
                    acl_student_create: {
                        table: 'sys_security_acl'
                        id: 'aa29641b73d446cbaffe47e70465a657'
                    }
                    acl_student_create_fields: {
                        table: 'sys_security_acl'
                        id: '02f6b432ad234453bf7897cc913c4333'
                    }
                    acl_student_delete: {
                        table: 'sys_security_acl'
                        id: '8f8b68c5613346c195b09c02ce2b806b'
                    }
                    acl_student_read_admin: {
                        table: 'sys_security_acl'
                        id: 'e7d21ce547b64251b6a71dc9d3c8bfef'
                    }
                    acl_student_read_adviser: {
                        table: 'sys_security_acl'
                        id: 'c6466ca54ec54aa08b3e76570412de8c'
                    }
                    acl_student_read_ai_consent: {
                        table: 'sys_security_acl'
                        id: '54d1c00b9d474db5a61d93e02544099b'
                    }
                    acl_student_read_counselor: {
                        table: 'sys_security_acl'
                        id: '58b9f3d316bd48758ce15b4122877832'
                    }
                    acl_student_read_faculty: {
                        table: 'sys_security_acl'
                        id: '7d37f465aee74c5f9940a41ec12ed123'
                    }
                    acl_student_read_fields: {
                        table: 'sys_security_acl'
                        id: '67e93a95683040ad8bcb181fa91d8f09'
                    }
                    acl_student_read_latest_snap: {
                        table: 'sys_security_acl'
                        id: '4c9a06d0ac6346228b98f61b7b2754cf'
                    }
                    acl_student_read_section: {
                        table: 'sys_security_acl'
                        id: '5ced7e31701844e491a6eb09b992ebf3'
                    }
                    acl_student_read_student_id: {
                        table: 'sys_security_acl'
                        id: '91217826cf504d0d81f781ed413dab46'
                    }
                    acl_student_read_user: {
                        table: 'sys_security_acl'
                        id: '1dfb93e083094b11b0e73627b6565207'
                    }
                    acl_student_write: {
                        table: 'sys_security_acl'
                        id: 'c4c3877635f94245aa8f4f14862e6ddb'
                    }
                    acl_student_write_fields: {
                        table: 'sys_security_acl'
                        id: '88ff238b8b1e44b790a192fb9e474e02'
                    }
                    acl_svc_create: {
                        table: 'sys_security_acl'
                        id: '538ffae831834a94987becca416c9e8c'
                    }
                    acl_svc_create_fields: {
                        table: 'sys_security_acl'
                        id: '8a7a7aeda8764c34a4448939b45d596a'
                    }
                    acl_svc_delete: {
                        table: 'sys_security_acl'
                        id: '0bcd48dfab1a4d398f24ae75b209376d'
                    }
                    acl_svc_read: {
                        table: 'sys_security_acl'
                        id: 'f2a00eade2c84b93af8d3af60f296edb'
                    }
                    acl_svc_read_fields: {
                        table: 'sys_security_acl'
                        id: '8d709631c30141279a663928eb2354a8'
                    }
                    acl_svc_write: {
                        table: 'sys_security_acl'
                        id: 'f3ecaff127004b8a8e0d7a7f2e8a6a93'
                    }
                    acl_svc_write_fields: {
                        table: 'sys_security_acl'
                        id: '8137270251c845258348a5a0418da346'
                    }
                    acl_upb_create: {
                        table: 'sys_security_acl'
                        id: '9682390dd3a34730b16e6cd3fa5b2a2a'
                    }
                    acl_upb_create_fields: {
                        table: 'sys_security_acl'
                        id: '9885f015677a4c03bdd69bfdc6cbb6df'
                    }
                    acl_upb_delete: {
                        table: 'sys_security_acl'
                        id: '0969eca6b8d748a2bb8793ee5f5eaa62'
                    }
                    acl_upb_read_admin: {
                        table: 'sys_security_acl'
                        id: 'a0a877cdba8c45f9b7ad3aac01856d95'
                    }
                    acl_upb_read_faculty: {
                        table: 'sys_security_acl'
                        id: '88c10c57fa5a4aa49108426beb5fa5f1'
                    }
                    acl_upb_read_fields: {
                        table: 'sys_security_acl'
                        id: 'e8658cfb82c541ea939d01ea9f8c2c26'
                    }
                    acl_upb_write: {
                        table: 'sys_security_acl'
                        id: 'da31c8b013d64c7685be351d6723b243'
                    }
                    acl_upb_write_fields: {
                        table: 'sys_security_acl'
                        id: 'affca654441547ec9abc102695ce0aaa'
                    }
                    acl_upe_create: {
                        table: 'sys_security_acl'
                        id: '7698ec62b68b498c934589e7e58a227c'
                    }
                    acl_upe_delete: {
                        table: 'sys_security_acl'
                        id: 'b2e9710f5b5b422a960ae33e5d034b3a'
                    }
                    acl_upe_read_admin: {
                        table: 'sys_security_acl'
                        id: '3ad1c072508a4671b9d7b661fbf45fec'
                    }
                    acl_upe_read_faculty: {
                        table: 'sys_security_acl'
                        id: 'd9d61233e94644a0883375637707adb1'
                    }
                    acl_upe_read_fields: {
                        table: 'sys_security_acl'
                        id: '057e68d367394c418594c1f65304d109'
                    }
                    acl_upe_write: {
                        table: 'sys_security_acl'
                        id: '467d21cc512a48309340d33c3565e37a'
                    }
                    ann_case_ai_review: {
                        table: 'sys_ui_annotation'
                        id: 'ae3160802d884704a972b5892d4ff5cc'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '740619522d0a4e3bb3499fc3beba0e46'
                    }
                    br_case_ai_on_insert: {
                        table: 'sys_script'
                        id: '1c046505bc24450aa52fa8a7c8c54e2c'
                    }
                    br_case_decision: {
                        table: 'sys_script'
                        id: 'aa3dfe90d5f242018aa1ad60510ad63f'
                    }
                    br_note_reopen_case: {
                        table: 'sys_script'
                        id: '72dcb21d4d5349518a9e2f7776b71fa6'
                    }
                    br_query_assessment: {
                        table: 'sys_script'
                        id: '2460e5bb453f43c38c3455d496241d1d'
                    }
                    br_query_attendance: {
                        table: 'sys_script'
                        id: '98cd0352662a43329976152dbf0a6328'
                    }
                    br_query_case: {
                        table: 'sys_script'
                        id: '77e53f618022469e89df8f5fd1f17954'
                    }
                    br_query_case_note: {
                        table: 'sys_script'
                        id: 'd4c320d34d9d4128963e65b8b76c3374'
                    }
                    br_query_enrollment: {
                        table: 'sys_script'
                        id: '344d8a64322e423dbda3ac37cf9ec402'
                    }
                    br_query_referral: {
                        table: 'sys_script'
                        id: '5d26402c230b4f7aa1433b4352957707'
                    }
                    br_query_snapshot: {
                        table: 'sys_script'
                        id: '0c3295b7cbd640baad4fa8f3702731f1'
                    }
                    br_query_student: {
                        table: 'sys_script'
                        id: '071be2552f9140a491e75966f66316ba'
                    }
                    br_referral_ai_note: {
                        table: 'sys_script'
                        id: 'd390f577eb4d40a9b3b2f39b282c1164'
                    }
                    br_referral_close_case: {
                        table: 'sys_script'
                        id: '02ad7686072f4a7e8203c700b6a95bef'
                    }
                    br_referral_outcome: {
                        table: 'sys_script'
                        id: '210723ebba544f9aaad6db52e76deeeb'
                    }
                    br_referral_outcome_notify: {
                        table: 'sys_script'
                        id: '5397f1c598e34f94b873f233fea2f84c'
                    }
                    br_referral_policy: {
                        table: 'sys_script'
                        id: '22841e31b84641f891e98918262e88ea'
                    }
                    br_sla_breach_escalate: {
                        table: 'sys_script'
                        id: '12be5ae7129543088dd6aa56760db7d0'
                    }
                    dash_adv_declining: {
                        table: 'par_dashboard_widget'
                        id: 'd4644bd992a74d17af48b514edf50c1d'
                    }
                    dash_adv_overdue: {
                        table: 'par_dashboard_widget'
                        id: '1b56076b2e4f48cc8486391ded309e55'
                    }
                    dash_adv_state: {
                        table: 'par_dashboard_widget'
                        id: '8301080610fc4a42ae191ba398ef1068'
                    }
                    dash_adv_waiting: {
                        table: 'par_dashboard_widget'
                        id: 'e5c9ce097d814d79ad22b51fb424b901'
                    }
                    dash_adviser: {
                        table: 'par_dashboard'
                        id: '6414e4b77fb048579ed2548193f36abd'
                    }
                    dash_adviser_tab: {
                        table: 'par_dashboard_tab'
                        id: '79644be43ab34a95b72b734b6b310ef4'
                    }
                    dash_ai_action: {
                        table: 'par_dashboard_widget'
                        id: '4a759154f979424dbd3c133e0ff23898'
                    }
                    dash_ai_governance: {
                        table: 'par_dashboard'
                        id: '78329dbbfdfc485d8a4fef2d8c1b18af'
                    }
                    dash_ai_intro: {
                        table: 'par_dashboard_widget'
                        id: '9f2c02fa5574426db5a19ee852f011f0'
                    }
                    dash_ai_latency: {
                        table: 'par_dashboard_widget'
                        id: 'b83d03cdf1a64d4680a38969829e2648'
                    }
                    dash_ai_per_day: {
                        table: 'par_dashboard_widget'
                        id: '6b0ddd4a6c4d4564a0c7cdc9793fe90c'
                    }
                    dash_ai_status: {
                        table: 'par_dashboard_widget'
                        id: 'ea99a32f6a974cb7920bfb8c4199e843'
                    }
                    dash_ai_tab: {
                        table: 'par_dashboard_tab'
                        id: '9e90c9377600498890b54531c0fc2ff7'
                    }
                    dash_pc_awaiting: {
                        table: 'par_dashboard_widget'
                        id: '8b7d5e30edea46f389d57e7604420dbf'
                    }
                    dash_pc_high_trend: {
                        table: 'par_dashboard_widget'
                        id: 'e3af42d4fbc44108bf82ecaca52545ac'
                    }
                    dash_pc_intro: {
                        table: 'par_dashboard_widget'
                        id: '739906e72cf04c7da46fda8e0710a861'
                    }
                    dash_pc_opened: {
                        table: 'par_dashboard_widget'
                        id: '325a0de357854ef7a4d83564a121034b'
                    }
                    dash_pc_outcomes: {
                        table: 'par_dashboard_widget'
                        id: 'dcffe713f6ff4e9194ab95362edd4b73'
                    }
                    dash_pc_review: {
                        table: 'par_dashboard_widget'
                        id: '4a36c7784fe6470ca3e9e49a3172ef11'
                        deleted: true
                    }
                    dash_pc_risk: {
                        table: 'par_dashboard_widget'
                        id: '2c3df27426e94b86a04b8f79033cc62c'
                    }
                    dash_pc_tile_high: {
                        table: 'par_dashboard_widget'
                        id: '322faf473a8c44a1afedc1202c702730'
                    }
                    dash_pc_tile_resolved: {
                        table: 'par_dashboard_widget'
                        id: '074c3ad9c48f48f486a79aa4a2ca3325'
                    }
                    dash_pc_tile_review: {
                        table: 'par_dashboard_widget'
                        id: '73c9e461a69a428887e50d78e5d2ee48'
                    }
                    dash_program_chair: {
                        table: 'par_dashboard'
                        id: '0a7a0bf273824e769119f807e0e17599'
                    }
                    dash_program_chair_tab: {
                        table: 'par_dashboard_tab'
                        id: '4e94a3b6b89e401d86fa70704550facd'
                    }
                    event_followup_reminder: {
                        table: 'sysevent_register'
                        id: '8ac2cdc697a9422192c6437f7c6be754'
                    }
                    event_referral_outcome: {
                        table: 'sysevent_register'
                        id: '1fdc33680a8c4fb286f2f1e8cc60531a'
                    }
                    event_review_breached: {
                        table: 'sysevent_register'
                        id: '66e87883cb6d41599f4a412645d8d4db'
                    }
                    event_upload_queued: {
                        table: 'sysevent_register'
                        id: 'ec048c631826407d876c389d009df514'
                    }
                    flow_adviser_decision: {
                        table: 'sys_hub_flow'
                        id: '2b7e893358f2479a80111251985d837b'
                    }
                    flow_adviser_decision_create_referral: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'aed45afe9cd84a5a9740bfb8aa0c2ea8'
                    }
                    flow_adviser_decision_find_referral: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'a29935ed870341fa8d9139b0a0965ce1'
                    }
                    flow_adviser_decision_get_service: {
                        table: 'sys_hub_action_instance_v2'
                        id: '8528c07033974e648544e51d3d95cf77'
                    }
                    flow_adviser_decision_if_none: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '9f362016e4a34d1f81a5d1906118df74'
                    }
                    flow_adviser_decision_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'c8cdf11b7fbf455e8eb9a59d6a810820'
                    }
                    flow_referral_followup: {
                        table: 'sys_hub_flow'
                        id: '917ceafbb0bb4d35a8e11c87d8e5136d'
                    }
                    flow_referral_followup_if_open: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '622af068e58c4bba9b0fea2162d8d580'
                    }
                    flow_referral_followup_loop: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'f46772d09102447c9361b2d1e541910e'
                    }
                    flow_referral_followup_next_due: {
                        table: 'sys_hub_action_instance_v2'
                        id: '2b578487f7864208bc9a7c6be89bc17b'
                    }
                    flow_referral_followup_read_due: {
                        table: 'sys_hub_action_instance_v2'
                        id: '1f5e1647f2be496f84096b8db3369bea'
                    }
                    flow_referral_followup_read_state: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'b96602581c8944dd972470afe6d54225'
                    }
                    flow_referral_followup_remind: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'd2571bf7663940b9bf51787c901e42af'
                    }
                    flow_referral_followup_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '97141210342c4ac68f14becb03facd5a'
                    }
                    flow_referral_followup_wait: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'd7048680f43244d8815ad15a944f5448'
                    }
                    group_program_heads: {
                        table: 'sys_user_group'
                        id: '159c151640304a9eb0e2fb51940bce34'
                    }
                    ism_assessment: {
                        table: 'sys_transform_map'
                        id: 'd8fb0ea136bb45f6884ddf66166680ae'
                    }
                    ism_assessment_skip: {
                        table: 'sys_transform_script'
                        id: '23ba15811730407c95a29a137e88af8d'
                    }
                    ism_attendance: {
                        table: 'sys_transform_map'
                        id: 'd3b2e8c7feef4e529cae2314b673c4a8'
                    }
                    ism_attendance_skip: {
                        table: 'sys_transform_script'
                        id: '59b778c048564cb1b21ea83b4ea44b49'
                    }
                    ism_roster: {
                        table: 'sys_transform_map'
                        id: '6262b93a79cc488cb027c2b951296439'
                    }
                    ism_roster_skip: {
                        table: 'sys_transform_script'
                        id: '97070dbe57b843e59f1585f3ff1a562d'
                    }
                    job_ai_queue_worker: {
                        table: 'sysauto_script'
                        id: 'de7ae8085c41486a8fc916c260055e8c'
                    }
                    job_nightly_program_stats: {
                        table: 'sysauto_script'
                        id: '926bb558295b421ebe35f8391f67296c'
                    }
                    job_nightly_risk_scan: {
                        table: 'sysauto_script'
                        id: '78ba3fce8ac04f30b0c00b8f47762e0d'
                    }
                    menu_gabay: {
                        table: 'sys_app_application'
                        id: '5690a7f755344019b63707261ef3fdde'
                    }
                    module_all_cases: {
                        table: 'sys_app_module'
                        id: '5b74d39a2366424387104a04b6b80844'
                    }
                    module_dash_adviser: {
                        table: 'sys_app_module'
                        id: '755379441e4c44e8bcc0c721a74b7a5e'
                    }
                    module_dash_ai: {
                        table: 'sys_app_module'
                        id: '44ae86842c5a4baa8bce6fbe7d730da5'
                    }
                    module_dash_program: {
                        table: 'sys_app_module'
                        id: 'c46c57d72ed74707b893bc43f5c6a6af'
                    }
                    module_open_cases: {
                        table: 'sys_app_module'
                        id: '93f75c061c7449878e64aeb2be430fdb'
                    }
                    module_program_stats: {
                        table: 'sys_app_module'
                        id: '3a521614ea8347169deb7293be45993f'
                    }
                    module_upload_batches: {
                        table: 'sys_app_module'
                        id: '1b92a69ddacb4074b67b41a89b8973b6'
                    }
                    notif_case_ready: {
                        table: 'sysevent_email_action'
                        id: 'b9e19d6d8cb74449be7fce4a4458f7dd'
                    }
                    notif_followup_reminder: {
                        table: 'sysevent_email_action'
                        id: 'e9dc634161b24da3bc48f04d5dda1454'
                    }
                    notif_referral_outcome: {
                        table: 'sysevent_email_action'
                        id: 'b84a3c4bfbc948d08559d7bb87334d37'
                    }
                    notif_referral_sent: {
                        table: 'sysevent_email_action'
                        id: '7ceb37e0df5949e48c5081903da3bdad'
                    }
                    notif_review_breached: {
                        table: 'sysevent_email_action'
                        id: '6e488b1102394d7a96afba745d0d1cef'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'e62781b8baa54d89ab62c5abe82ca5af'
                    }
                    prop_followup_minutes: {
                        table: 'sys_properties'
                        id: 'd609c08e017f44cbb11893a9e6eea6d3'
                        deleted: true
                    }
                    prop_gemini_api_revision: {
                        table: 'sys_properties'
                        id: '1115a32a71aa4a2786b3551e2915a955'
                    }
                    prop_gemini_endpoint: {
                        table: 'sys_properties'
                        id: 'f3bff511b71141c59805d9e454312de0'
                    }
                    prop_gemini_max_tokens: {
                        table: 'sys_properties'
                        id: '264edf28b04e444d88c49565c621c1f1'
                    }
                    prop_gemini_model: {
                        table: 'sys_properties'
                        id: 'caf2390d336f4597b66d257dc3ae6060'
                    }
                    prop_gemini_thinking: {
                        table: 'sys_properties'
                        id: '98bdf59749984714b66fa3c6f76a0940'
                    }
                    prop_gemini_timeout: {
                        table: 'sys_properties'
                        id: '2010a177399d4b6d946e836e90a120d0'
                    }
                    rp_faculty_concern: {
                        table: 'sc_cat_item_producer'
                        id: 'b0f4008898c9478c86b6111480db5a0c'
                    }
                    rp_self_referral: {
                        table: 'sc_cat_item_producer'
                        id: '9798d416e9f84c578d103dcbbf1f9fcd'
                    }
                    sa_process_upload: {
                        table: 'sysevent_script_action'
                        id: '8e871991910c4fbca7a3eceea48d0eef'
                    }
                    sc_category_gabay: {
                        table: 'sc_category'
                        id: '2f865fa826c54eef9f18d27a464a9025'
                    }
                    si_gabay_ai: {
                        table: 'sys_script_include'
                        id: '71bafac6b7584331807a905396226524'
                    }
                    si_gabay_ajax: {
                        table: 'sys_script_include'
                        id: '903875b859724bf99ac84cf49d3f772f'
                    }
                    si_gabay_lifecycle: {
                        table: 'sys_script_include'
                        id: '1cd2577b063944fca1aff8dc24632f04'
                    }
                    si_gabay_portal: {
                        table: 'sys_script_include'
                        id: '3f1e8b419fe64e8e8925c91d37abe0c3'
                    }
                    si_gabay_templates: {
                        table: 'sys_script_include'
                        id: '4e8c90f4943443cd9d7cae1acebc7131'
                    }
                    si_gabay_upload: {
                        table: 'sys_script_include'
                        id: 'cdb6910f71164c3da5e1ec863899dce4'
                    }
                    si_program_stats: {
                        table: 'sys_script_include'
                        id: '92ceb68dde2b4a738cb565c89899ac76'
                    }
                    si_risk_scoring_engine: {
                        table: 'sys_script_include'
                        id: '096284042abf4bc1b81b01adde1dca48'
                    }
                    sla_adviser_review: {
                        table: 'contract_sla'
                        id: 'cd317550a1b34ea4992994210495190d'
                    }
                    spc_ask_support: {
                        table: 'sp_container'
                        id: 'ca12f4b37a6c425086aa9035ee803ff7'
                    }
                    spc_raise_concern: {
                        table: 'sp_container'
                        id: 'f35dbd83159d48f4b2e9e7d16c2baa36'
                    }
                    spc_support_plan: {
                        table: 'sp_container'
                        id: 'e214cd57834a41c1a45752699c3c8992'
                    }
                    spc_upload: {
                        table: 'sp_container'
                        id: '0b489a0eefa84287802566b60e57ffed'
                    }
                    spcol_ask_support: {
                        table: 'sp_column'
                        id: 'f2e93b00e8d04b1c8c3884227a611e41'
                    }
                    spcol_raise_concern: {
                        table: 'sp_column'
                        id: '27242948d4a84bb2821a6c094695d1e9'
                    }
                    spcol_support_plan: {
                        table: 'sp_column'
                        id: 'a142a69f5c624495af79137ee6494885'
                    }
                    spcol_upload: {
                        table: 'sp_column'
                        id: '01e990c233bc4478b81271a5a5bede08'
                    }
                    spi_ask_form: {
                        table: 'sp_instance'
                        id: '63ce2a94681c473db264eb3f797af10a'
                    }
                    spi_ask_intro: {
                        table: 'sp_instance'
                        id: '206d3c064a364e898e2a0b33049ccd07'
                    }
                    spi_concern_form: {
                        table: 'sp_instance'
                        id: 'c4f7573c844a440390e04f95ddde7dac'
                    }
                    spi_concern_intro: {
                        table: 'sp_instance'
                        id: '3b983e2a40c04709a1158e0493adfa57'
                    }
                    spi_my_concerns: {
                        table: 'sp_instance'
                        id: 'f8134c13b9224c35b5070d139a75384e'
                    }
                    spi_support_plan: {
                        table: 'sp_instance'
                        id: 'acdbcfe45c1c4ca6b3d5e1755dab2d9d'
                    }
                    spi_upload: {
                        table: 'sp_instance'
                        id: 'fdf66fe4088d4fc28c1cef3ca24f83ec'
                    }
                    spi_upload_intro: {
                        table: 'sp_instance'
                        id: '724eee5b627340c79e6588ef6a2beb7a'
                    }
                    spr_ask_support: {
                        table: 'sp_row'
                        id: '88bf4ca55cf0415aab5683c0e15739b5'
                    }
                    spr_raise_concern: {
                        table: 'sp_row'
                        id: 'da56c4f1545949c48256c3eac1b21db2'
                    }
                    spr_support_plan: {
                        table: 'sp_row'
                        id: 'e0a03a4e93e94e7c93929db0edc1a963'
                    }
                    spr_upload: {
                        table: 'sp_row'
                        id: '6d6d970ca14e46ddbea88f08dc476dd0'
                    }
                    spw_my_concerns: {
                        table: 'sp_widget'
                        id: '4dd01f6fc1d24ec68c9cdecfc187dd05'
                    }
                    spw_page_intro: {
                        table: 'sp_widget'
                        id: '5df414065c544011b721be77be984be7'
                    }
                    spw_support_plan: {
                        table: 'sp_widget'
                        id: '2d35f245237849a9b447a260f0d084c8'
                    }
                    spw_upload: {
                        table: 'sp_widget'
                        id: '891f3d9d103b46a080396a29973f0f35'
                    }
                    src_server_ai_GabayAI_server_js: {
                        table: 'sys_module'
                        id: '15158045d0824829a3507b6662b3c481'
                    }
                    src_server_lifecycle_GabayLifecycle_server_js: {
                        table: 'sys_module'
                        id: '0937c986a0e24606923ab2af6d5a8430'
                    }
                    src_server_portal_GabayPortal_server_js: {
                        table: 'sys_module'
                        id: 'aab23bb6dbe3495fa29da97ca5653f07'
                    }
                    src_server_risk_RiskScoringEngine_server_js: {
                        table: 'sys_module'
                        id: '0e8e97bed38a42bcae5bb6b77daff575'
                    }
                    'src_server_security_query-filters_ts': {
                        table: 'sys_module'
                        id: 'b982a3259d35416ea0b7b5f7212e2dc8'
                    }
                    src_server_stats_ProgramStats_server_js: {
                        table: 'sys_module'
                        id: '18601af7ac9c4ff3a7157125ea311f4c'
                    }
                    src_server_upload_GabayTemplates_server_js: {
                        table: 'sys_module'
                        id: 'dc53c203ad7745cb917d12176e349afc'
                    }
                    src_server_upload_GabayUpload_server_js: {
                        table: 'sys_module'
                        id: 'ea1ed170071547c9b6a17a41fa603c7c'
                    }
                    ua_generate_ai_summary: {
                        table: 'sys_ui_action'
                        id: 'ae61536929b444e68594cac725ee22d9'
                    }
                    ua_rebuild_risk_history: {
                        table: 'sys_ui_action'
                        id: 'ed8dd00532204fa7a29d9a3bf9db1181'
                    }
                    ua_run_risk_scan_now: {
                        table: 'sys_ui_action'
                        id: '5ca4ad96a6da4465a13cd1273c721165'
                    }
                    ua_send_to_counselor: {
                        table: 'sys_ui_action'
                        id: '589c23d0edbe4c3bb60318910a09ff05'
                    }
                    uc_gabay_faculty: {
                        table: 'user_criteria'
                        id: '5351595ab2a94ddb9542bcce960dfa7f'
                    }
                    uc_gabay_students: {
                        table: 'user_criteria'
                        id: '09eedafba1b74102be07f254fe5e77cb'
                    }
                    ur_adviser_a: {
                        table: 'sys_user_has_role'
                        id: '02c53f617cd84bd38d05e4b7317b18c9'
                        deleted: true
                    }
                    ur_adviser_b: {
                        table: 'sys_user_has_role'
                        id: '2c82cbc2faa741da8e126c1d99b883bb'
                        deleted: true
                    }
                    ur_counselor: {
                        table: 'sys_user_has_role'
                        id: 'ec0fb72005bf403591e667499aa5f60a'
                        deleted: true
                    }
                    ur_faculty: {
                        table: 'sys_user_has_role'
                        id: '34b90f9168644a068ace26da92fc0c08'
                        deleted: true
                    }
                    ur_gabay_admin: {
                        table: 'sys_user_has_role'
                        id: '3c8437ea0bb448f18080790fb6a80cd2'
                        deleted: true
                    }
                    ur_program_head: {
                        table: 'sys_user_has_role'
                        id: 'cf965c1faa204190beb1b1ba46ec42a4'
                        deleted: true
                    }
                    ur_student_juan: {
                        table: 'sys_user_has_role'
                        id: '81cdb042d241436a9d6956cf5a67e5f7'
                        deleted: true
                    }
                    user_adviser_a: {
                        table: 'sys_user'
                        id: '00e5e356aac14e9191f44a30049fb14c'
                    }
                    user_adviser_b: {
                        table: 'sys_user'
                        id: '51accdb3e49e462d91972d87cc7207d0'
                    }
                    user_counselor: {
                        table: 'sys_user'
                        id: '0ea937416b164f5b9693236fdca4d4dc'
                    }
                    user_faculty: {
                        table: 'sys_user'
                        id: '314c62929a884dd3822a0e7f5e3e8e36'
                    }
                    user_faculty_b: {
                        table: 'sys_user'
                        id: 'a35f39267ec0406a9f6d815c58a241bf'
                    }
                    user_gabay_admin: {
                        table: 'sys_user'
                        id: '8e39edb3ce174f94833ddff373a56c1d'
                    }
                    user_program_head: {
                        table: 'sys_user'
                        id: '9905252c66734c6bb2e9f9bee3fc4c10'
                    }
                    user_student_juan: {
                        table: 'sys_user'
                        id: '2eb7f37051384238ac14ef257bb1bc6f'
                    }
                    xsp_glide_api_properties_execute: {
                        table: 'sys_scope_privilege'
                        id: '3933836e793e46678750b3faaee3e800'
                    }
                    xsp_glide_api_scripting_execute: {
                        table: 'sys_scope_privilege'
                        id: '51432ebe30f24642a19244e077175068'
                    }
                    xsp_glide_api_user_roles_and_groups_execute: {
                        table: 'sys_scope_privilege'
                        id: 'cd07b53e973345cb8c4780b64c638ece'
                    }
                    xsp_glidedigest_getsha256hex_execute: {
                        table: 'sys_scope_privilege'
                        id: 'f92954f9a05a4a41b648fa9f4a7208d8'
                    }
                    xsp_gliderecord_deletemultiple_execute: {
                        table: 'sys_scope_privilege'
                        id: '1990c6fd2dfb48fa9c16a10b6a0aa5d0'
                    }
                    xsp_gliderecord_insert_execute: {
                        table: 'sys_scope_privilege'
                        id: 'cce7b828e6244ae48c259e54deafeea2'
                    }
                    xsp_gliderecord_setvalue_execute: {
                        table: 'sys_scope_privilege'
                        id: '097526c4522643e0a6423d6e60464cc4'
                    }
                    xsp_gliderecord_setworkflow_execute: {
                        table: 'sys_scope_privilege'
                        id: '572fce536bb94982a66c1ae5b0a65a6e'
                    }
                    xsp_gliderecord_update_execute: {
                        table: 'sys_scope_privilege'
                        id: '9f2b21d4fcd14746baeab57be90641ed'
                    }
                    xsp_gliderecordsecure_getvalue_execute: {
                        table: 'sys_scope_privilege'
                        id: '9704cdaa701c4dd68cba150cca05f53b'
                    }
                    xsp_resourcesupport_execute: {
                        table: 'sys_scope_privilege'
                        id: '7ef6eb8ea32f4051b220582053800c9a'
                    }
                    xsp_scopedglideelement_execute: {
                        table: 'sys_scope_privilege'
                        id: '1a2f6d002f0541fba5896c80fe9db4ef'
                    }
                    xsp_scriptablerestmessageclient_execute_execute: {
                        table: 'sys_scope_privilege'
                        id: '47dd8c9aa8be4ce4a765aa7051b2ae8f'
                    }
                    xsp_scriptablerestmessageclient_setendpoint_execute: {
                        table: 'sys_scope_privilege'
                        id: '40e303677d554e3698a08bc757b6ada4'
                    }
                    xsp_scriptablerestmessageclient_sethttpmethod_execute: {
                        table: 'sys_scope_privilege'
                        id: '004018457fbc4e84b428e275356cc756'
                    }
                    xsp_scriptablerestmessageclient_sethttptimeout_execute: {
                        table: 'sys_scope_privilege'
                        id: '2db05448ae22405b9950dd75aa1e882c'
                    }
                    xsp_scriptablerestmessageclient_setrequestbody_execute: {
                        table: 'sys_scope_privilege'
                        id: 'a854f54ee0104f85a68bb3ef95a024c6'
                    }
                    xsp_scriptablerestmessageclient_setrequestheader_execute: {
                        table: 'sys_scope_privilege'
                        id: '87182fe761f84999853ebebadc9ba286'
                    }
                    xsp_scriptablerestresponse_getbody_execute: {
                        table: 'sys_scope_privilege'
                        id: '7fd37acaaf1e46ed80629fc074703f61'
                    }
                    xsp_scriptablerestresponse_geterrormessage_execute: {
                        table: 'sys_scope_privilege'
                        id: '2539030d9c534e33bc53ed8656bd978e'
                    }
                    xsp_scriptablerestresponse_getstatuscode_execute: {
                        table: 'sys_scope_privilege'
                        id: '36b0123c506140e4be99eff0f17f4318'
                    }
                    xsp_scriptablerestresponse_haveerror_execute: {
                        table: 'sys_scope_privilege'
                        id: '8621b3cd6af34c4893937d171dd51743'
                    }
                    xsp_sys_app_read: {
                        table: 'sys_scope_privilege'
                        id: 'cfcbcde9d8e9484fa2faad88062a1d67'
                    }
                    xsp_sys_properties_read: {
                        table: 'sys_scope_privilege'
                        id: '151b7a07dc9b4a24a1bedd8171f3a536'
                    }
                    xsp_sys_user_create: {
                        table: 'sys_scope_privilege'
                        id: '764acab66b4f40288596a617ecc2427e'
                    }
                    xsp_sys_user_has_role_create: {
                        table: 'sys_scope_privilege'
                        id: '75720511738d46d595a58d66d9f162ca'
                    }
                    xsp_sys_user_has_role_read: {
                        table: 'sys_scope_privilege'
                        id: '5dd180456eed43c68479951acb878412'
                    }
                    xsp_sys_user_read: {
                        table: 'sys_scope_privilege'
                        id: '32f6185025cd4b80a67ee1e793ab8bf9'
                    }
                    xsp_sys_user_role_read: {
                        table: 'sys_scope_privilege'
                        id: 'f83f29d7f1b443ce878c90a8d5059497'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice_set'
                        id: '0032b244190d4ab6a323795352ea0083'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'concern_category'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '00399ab79f354e2e83eb6627a722dae6'
                        key: {
                            sys_security_acl: '3639b194e44f46c2bb096d699bcd7e02'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0084f86d20204c63be108d95d5c14b9b'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'avg_score_pct'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '008f077be34b410a9de094a9c43145c6'
                        key: {
                            sys_security_acl: 'db6ec92938e947558615ad4d6399f565'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '009f34421e1044399b1f89b0eb8fc534'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0115493984124dbf8705fa4f33979db1'
                        key: {
                            sys_security_acl: 'abbbddd1af3d4ecebd1ac327eedf524c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '014f00ce9b6749ba91585dad55aa47ea'
                        key: {
                            sys_ui_form: {
                                id: '7e334f9a59ea411f9eb8d50590f50c6d'
                                key: {
                                    name: 'x_2252533_gabay_attendance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '2f5c6164341648ababf8a5e351ce58f0'
                                key: {
                                    name: 'x_2252533_gabay_attendance'
                                    caption: 'Attendance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '016109ea0fea44cd9f0a47b41924522e'
                        key: {
                            name: 'x_2252533_gabay.program_head'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '019e8b038f984c1db28dcad20d3cc719'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '024cafab873543128f2a0adf34a8c51d'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'source'
                            value: 'self'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '026a7e8cacaa47b0bf5bafa643932a8c'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            caption: 'AI Log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '02764ffee6d942919b693550b1025ad9'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '02903eff91a54116b271d5f42843263b'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'follow_up_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0310e869c817457f81d8a1071e712f7d'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '03351e07a2a84c998ceecd818a989c78'
                        key: {
                            list_id: {
                                id: '97805d0854104878a5ddd4ae4d25c33a'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'batch'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '036e76d4c30e40d494fbb3016cb09dd5'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'concern_category'
                            value: 'finances'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '037bc446c76c4b3291aa47016d6a4b2e'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0424ec876d644668ba2134ada0ee5560'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04ff6d8f2c864c95b863aae4240f5e1a'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0517d3415d1647d2a665bc1aa012c28e'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'indicator'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '053eaa768d0d4189bd1648b3a902b589'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'output'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '060293eadc574436acb49853dbbe67cc'
                        key: {
                            sys_security_acl: '58f5bf1e0f014232a144c65180809c41'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '065a5acf22fa462fbf8efd67f4607a8a'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0678a2cd7e694fd79157d9214dc75adb'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '06b6a9c0e70c4cf4adc9a671be3cd469'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'latest_snapshot'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '07067a42d9f34c638840ff2db2cd328b'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '072b3ecf52ad442994f572504e92f15e'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '07469fdc1b0344308b889e2d30d4eacd'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0779795a7b9d44ba9e0a45df57435cf2'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'course_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '07ac708d905e436981c93ffcb775a4cf'
                        key: {
                            sys_security_acl: '4e67ecf657064d5da06c209c7633f744'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0800b8cf44974ec9b7a7976d9a2c42c7'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'student_id'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0894622ab3064e519c77d23048f828f4'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome_resolved'
                            position: '3'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '08b485a16ad6426f89526407b4f20207'
                        key: {
                            cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                            variable_set: 'NULL'
                            name: 'concern_student'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '08c36f264aaa49f9bdfffacb154e0913'
                        key: {
                            sys_ui_form: {
                                id: '7f8a9deb48674ce4a8c2e7fe288b189b'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '08fe27561cfc45b5a6489d7dbe135a94'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'program'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0989bf7372d24e88929cf7d7bcc242fb'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'uploaded_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '09b42bef5f574ed58e36908f6e7ad8c7'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '09c2a28d7ced41e48fcf2cc94cf0ded6'
                        key: {
                            sys_security_acl: 'ec34578eac1f439f8d56f99dc5f8514d'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '09ff4acb3c6e479fb39dfc440eccda75'
                        key: {
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0a3a7ebee764410fb6cc2692cf0a4af8'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_level'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '0ab3dc8540fc4085b25dfdffa2311ee0'
                        key: {
                            sys_ui_action: '589c23d0edbe4c3bb60318910a09ff05'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '0ac8ef31d02a4246b67a828a479bdd81'
                        key: {
                            cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                            variable_set: 'NULL'
                            name: 'help_topic'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '0b44beca439f4d148194f479362ee1f8'
                        key: {
                            sys_ui_form: {
                                id: 'cb02ea939ac148d3abf1b85d1b1a2127'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0b6394dd4b6949939614607e0595d82e'
                        key: {
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'term'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0bc2991849bf4eac9fb3f73ad70fea6f'
                        key: {
                            sys_security_acl: 'cc3a3f30d7dd47348af16b5886f5d517'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0bddbfee3817481584026b8ca3b82135'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome'
                            position: '8'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '0bf328701fdf4bb1836c94e32f30af7c'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0c120468672d43f79da7b4da3ec4f80e'
                        key: {
                            sys_security_acl: '61f6efa31d9245d795194b686dc29868'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0cef49d52f364905923e466261848983'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_summary'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0cf814bcd2934ce6a42bc98f2be7021e'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome'
                            value: 'resolved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0cfc83a0336141359939b27091ed7bed'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'concern_category'
                            value: 'attendance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0d48b1f3fec3439c8d1e2043609b3b40'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'not_scored'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0d88cc31fd7f42388300d837c30b5dd0'
                        key: {
                            sys_security_acl: '675dff4e290c4ec98e873d1aa44e9530'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0dc296054f574c56b9af18ab671eac44'
                        key: {
                            sys_security_acl: 'f5297b3ae10c4c2caab7fd0020ca7b4e'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0dc4f514a7924a5b944d85cfbfcc06ac'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'gabay_error'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0dd1a47ed5a946d58d8d583f7155b9bb'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_created'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0dd3f6faa3e0440cbc67eacc3afcac91'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'concern_category'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '0de17b5857224dfbbd88fe3dad5173e2'
                        key: {
                            id: 'x_2252533_gabay_ask_support'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0dfe9859202b413eb586f810ae20fbb0'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'service'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0e5753d235c242b491b8029478c46438'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'section'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0e662fc3577341f08745ca97784aa1a0'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ef87bac93fc41cd82da27df8ab8e38f'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0f262ea6cdfd4171b44213b7f4653edd'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismissal_reason'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f31adbce83149aeb12c5328be22156f'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_total'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0f71693bb5a64430a38c3878c2772961'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'operator'
                            value: 'lte'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f85a687ad7f437eaba06d942cb953c1'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'email'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0fad7c10044249f696fcd74d89d68072'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'source'
                            value: 'auto'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0fb6a4e4c8c14aea952e7265e7e4e223'
                        key: {
                            sys_security_acl: '6f0530e182ed482d89961e01df05fcc0'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0fb96d2ae4774d82a7626b6ec1afaf87'
                        key: {
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'course_code'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0fb990fcab394b389406dc193343c2f4'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'feature'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '104437f072dc4c2f85c6232c3ab9ec92'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1067c116b9da4d93bec80214abb902af'
                        key: {
                            sys_security_acl: '8a7a7aeda8764c34a4448939b45d596a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1070eb71ffd54a758c9426dc46b69ada'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'course_code'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1072567f921f41f3b0d4f818abc567b4'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rows_total'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '10c6b57b46f34ee89dd941c39b7f70db'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'students_created'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '112982ed81fd4fae8a3f1ae987349edb'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            caption: 'Assessment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '113ec26fd61140b1b6489f0385b1e77e'
                        key: {
                            sys_security_acl: 'c41b8ab6e7d043e0971fed1682c4a886'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '125ef535145f4436b2679d4b76260a77'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'outcome_resolved'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '12afd5c97b7b406cacff2b937ba28cde'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'term'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '12f98e80af0b473989b0243c5784e81d'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '13222c22a27d400593f4445faa9179c4'
                        key: {
                            sys_security_acl: '54d1c00b9d474db5a61d93e02544099b'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1340b863f07149ef8f7a1f5e74ee1c43'
                        key: {
                            sys_ui_section: {
                                id: '2f5c6164341648ababf8a5e351ce58f0'
                                key: {
                                    name: 'x_2252533_gabay_attendance'
                                    caption: 'Attendance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1358b67b563d4e3b810b79cf70002fdd'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'due_date'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '1373a437144e4702912808995965dc16'
                        key: {
                            sc_cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '138fa9a53cca47d0a909089b9bf62123'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '13e25740acfb4fc897ef836e48290865'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '13e9c4147bcd46fdb2e444074e4412a9'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'latency_ms'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14ce293508904e0f9b578f389e893afc'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14f143c62d95405a81940aac255aaa4c'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'raw'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '15117ccf73a34964be43e94e50be58bd'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '15469dbaaf694c06bf28a1493ee58a15'
                        key: {
                            sys_security_acl: 'f6394ea1903d425098298690f427b7aa'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '158e34f958714b91adee702b90580138'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '15bd00310ff742a7974926890871b4db'
                        key: {
                            dashboard: '78329dbbfdfc485d8a4fef2d8c1b18af'
                            dashboard_tab: '9e90c9377600498890b54531c0fc2ff7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '15d377e61b5149b5b40fb0d9f03052da'
                        key: {
                            sys_security_acl: 'fa76ed996bcd49efb5047ad02638a36a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '16e0ed07a9bb4fbba3807a04aaaf3e43'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'student_ref'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '16f1ac9aa4f941e387bf87867c8ec9a9'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'gabay_batch'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '1739f688afe6455ba5bbea32084c07b6'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            caption: 'Case Note'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '175c680b523a4c48b71e44755d3b865f'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'computed_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17613f7170414c74a88ba5cac60e24e9'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'assessment_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '177b1f18ecf340adbc435b035dda9c2f'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'median_review_days_all'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '17bc7fafb2934069acd5fde2b121287c'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '180c70d2da7d4771a0dc3037f1ba1f67'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '18101aaa9d8b4a2b991be425d3333b43'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_draft_note'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '18596563b8264c31b7a1bed6bd23fec6'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_low'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '186cba24ce3d453088aed0f108dbe497'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_recommendations'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '18aec4efb9e24fb4a8a6e2050fd8306c'
                        key: {
                            sys_security_acl: '320eea3cb30949899a0230e4975e5238'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '18d38a1c330f420ab0494ae01027ed8b'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '18d8874a67d54406a3d0ca984ae68554'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '197580fae1ba4fa0912030ade8d98962'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'submitted_on_utc'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1983038e06df4e7baba6fd9d2febaf76'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1995736fb818457bb9fcd2e59b4d48f8'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_recommendations'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '19ba1a1ef64a4bc6a914c1a1e9cbe906'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1a63801f85a54806bbf0ae2dba859581'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'latest_snapshot'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1a8323bd9016466e8872689f2b2e6361'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'finished_on'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1a917eaeb6274d468c4b45850fc8a385'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1b14dcd2a130416680534bfb8d566b4f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_score'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1b79b8e04134424dbf45f2cd841633bc'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'upload_type'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1bd64fd2ca264705a4aad4e9a870fd10'
                        key: {
                            sys_ui_form: {
                                id: '8f755a3e8eb14f99bbdd20b5767d4ff6'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'b13a2f086aea44c8ac384747b4d833ce'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    caption: 'Rejected line'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1be1bd1248f8434ab5efbcbfe93fefb2'
                        key: {
                            sys_security_acl: '2e91ab01aa184e5e901ee1c0962c0f2f'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1be5624ed75b4fae956bdcad7953dbfe'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '1bfe51de27b1409b88a97b9e3920d985'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1cd8a1599c7140d0a785d81617f7c022'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'year_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ce40d6c16e5460fbd23d759bbbd2ac7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ceb8db9c2aa4ed39d5a8a378cef04a1'
                        key: {
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'version'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d59a8be3a4848189e7376d97eb2f870'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'course_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d6ad2fe8f8b4354bc906d39691cba72'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'adviser_comment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d6d03e2b92643b2843957585e836554'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'user_action'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1d700ae6c4e9484f823b67d73bb492de'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1d88a584a3484d9eaf6f5bebf0ead8bd'
                        key: {
                            sys_security_acl: 'a63de6f8755048f29e6d50dc29f7e3d1'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '1e10ec9e114142c1a4f9c408ec75182e'
                        key: {
                            id: 'x_2252533_gabay_raise_concern'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '1ede4457befd4f0897ff84f3a7ebe0aa'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1eefa5d9c80445a7922ab504cbec1ca1'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'latest_snapshot'
                            position: '27'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1f352e242c5a4f4b9f98ef9e3fc3e74c'
                        key: {
                            sys_security_acl: 'abbbddd1af3d4ecebd1ac327eedf524c'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1f37dc2371e44a9b9bcfa05254f7c3b1'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_created'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1f66dd38384b4441b35c0c5dd2910317'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_status'
                            value: 'error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1f6931209eeb438a9a819239a2d1cbcb'
                        key: {
                            sys_ui_section: {
                                id: 'b13a2f086aea44c8ac384747b4d833ce'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    caption: 'Rejected line'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1f965c6270244a3ebf1348ea009953f2'
                        key: {
                            sys_security_acl: 'fdd6b5510f55486ca11ea0b23372849a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1fc845e9fddb4403b48ac862da258df4'
                        key: {
                            sys_security_acl: '3e1d1cc5eaa441b9b3a11df90bc04718'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1fe87375415142a98eaa2854b02aabcb'
                        key: {
                            sys_security_acl: 'c821db1ddcfd46219f5bf3c37e19ddaf'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '203344ba55c14afea1e0ef9aafa345d9'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'term'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '20a0b42f0bdf4fada8dff07c9642113d'
                        key: {
                            sys_security_acl: 'c3224a56923347c29f0f8aec74fc582c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '20bf6638d5a64748992bbe4fda3857e8'
                        key: {
                            sys_security_acl: '373c5ea89d64447093f58db195e38e8f'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '20d0ed4f4d0d484bae44296152805e79'
                        key: {
                            sys_ui_form: {
                                id: '42c3e4a9be7441c29aff45b969ab74df'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '20e80dba9aef406788ef21d00151bfb8'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'student'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '20ee9b33c0f34eb79d3b647af366019b'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'adviser_decision'
                            value: 'dismissed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '21357e222d3e41cc9a436b2f0644af7f'
                        key: {
                            sys_ui_form: {
                                id: '6c2fc21369f841c1823c41429886e819'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2199df6b7fd74a3c8c64d59e9ca17b87'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'indicator'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '21bcacb995284a70be8d9fe06746bc3b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22009a1fdb5c4a59a15658db3f2ce8f9'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '220674b8d42642afbcc815fa8f22bfd7'
                        key: {
                            sys_security_acl: '18d3898d8f364d80bde27ce837630f86'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '220e5dac53964971bd74ecc065b86a4f'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'operator'
                            value: 'eq'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            caption: 'Support Service'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '223f6a1180c6475c83766e80a0a81694'
                        key: {
                            sys_security_acl: '8d709631c30141279a663928eb2354a8'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '22481a6777b24bb1b167c76f460ec968'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'raw'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '224d294c3d84457bbd47132868d20dbd'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'upload_type'
                            value: 'assessment'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '226ad6aac4484446ae9a439897d8e49c'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'status'
                            value: 'late'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '22bff523ecca46dba54bb4c70d2746e5'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'operator'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '235abfc54cfa488a9943e2d6a5389042'
                        key: {
                            sys_security_acl: '1aff00932bb941a6b6b080daf4a92425'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '236afb889ed748579e99c40c65bcc015'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '238f3c7599c04118b5d9567b097409d0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_recommendations'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '23b3805032b540259aaa4cf741d00eaa'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'course_code'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '23fa8018f4234d0d8ef7ed53b771240c'
                        key: {
                            sys_security_acl: 'd06a6649d57a4e8d82d0b78df9cca7a8'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2436390168754c6a8a2d834f2347d667'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2448d52232be44d1a3632c9c39e82e2a'
                        key: {
                            sys_security_acl: 'ffffe7099d8345e79f788606b8776d78'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '245d1d2ca2af465a9649b5cc304e7d72'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'adviser_email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2471c8bc920a455ea81f726ce3fa0644'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '24b6df044633450c9ea04d924fca48a3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_comment'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '24d8d51517654a4895673eb4cf9d9f11'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '24d998ee339b48eeb0bab10b324badfd'
                        key: {
                            sys_security_acl: '9b22483c2f5244c6911a0d48cafd1c73'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '24f63de571144789aece5acae3de0308'
                        key: {
                            sys_security_acl: '5ced7e31701844e491a6eb09b992ebf3'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '256e09becf224d22a747d1063285532d'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'enrollment'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '257b19adcb4349d99d3870fdac4b0d7b'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'max_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2582988ee98748d687a2f1cf0698e504'
                        key: {
                            sys_security_acl: 'f0d10d6fae3343e78eee736b7b9dae4f'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '25c5d4128dce4f9db886d173570fe000'
                        key: {
                            name: 'x_2252533_gabay_referral'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '25f8cbab7892434cae9fd395a124a06c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2646585711034d618590ea10fc3acb75'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'declining'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '264821d2ae874b7a83ba809778e383dd'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '265d44ffb7024ba8a525ee5d59c882be'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'score'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2681b14dfd434f32b662a7bd8b662fef'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cases_needs_info'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '269d7302df534fe480da51b647e192d1'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '26a167a81faa4aa9adbb0f125b8a6ca8'
                        key: {
                            sys_security_acl: 'f9be5e425abb4c598e5f6fa396073368'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '26b33c941ba948a9b83eea68fa3912a7'
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '26cd02a0ff5b4383a60174435f20f80e'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'at_risk_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '271729e605f647ed916f4517450ccc56'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'program'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '273c37441b254412bc928df9c3450916'
                        key: {
                            sys_security_acl: '0f2b8cb3354e49ab8ef64c9fbd01721e'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2747d2d4804842d6ab3f055b4fa968fb'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'operator'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '276044aae7044f729dc304b231178025'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'user_action'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2762870726af406c99f9b8fcbb51059a'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'student_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '28126ba6b127440a86949c0f81ad9ab0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '281c9545580d4a5ca899e0471adc3ebf'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2827a490109c45e49d85d7ec8423ece5'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
                            value: 'weekly_briefing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '285901bb66d74e308aa99838fa131f1f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '288139b14eb8473fb3cb5f12633d33cf'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'risk_low'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2890217b60cc4f7ab49eb05f1f2ec6fa'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cases_open'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28b49a3450f34b87abaabe6520ad70d3'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '28e7a19c1ed64242af741456b36a7a58'
                        key: {
                            sys_security_acl: '538ffae831834a94987becca416c9e8c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28efac380d2e4dd3aa39ecb9c2eef4e5'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'program'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2964983c6c514f5e9dd7ccff53b08b77'
                        key: {
                            sys_security_acl: 'c6466ca54ec54aa08b3e76570412de8c'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2986fdd5a3724e0785292dddc0a36842'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_unchanged'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '29c6a5544b424270bc4b5004d897cd34'
                        key: {
                            sys_ui_form: {
                                id: 'f5ab17166cdd4516b2ecd28248c52a3d'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2a0affcbd64346918dca121648bcd4ae'
                        key: {
                            sys_security_acl: 'f1adda1213b840c19360bce006bec868'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2a36f4ca75404dddb7c62177446a4088'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'extracted_actions'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2a7afe33823a4cf59b6a2df39ee4593c'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2a8b4ed5098a4836bab49b0d1c67e6d9'
                        key: {
                            sys_security_acl: 'a63de6f8755048f29e6d50dc29f7e3d1'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2a9c6abc4e734460a30eb2ac06a1dc31'
                        key: {
                            sys_security_acl: '0bcd48dfab1a4d398f24ae75b209376d'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2aadbad9baed4d38b923ef5d9e594608'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'weight'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2acf7d4edf834d22abc1cd8c15edc706'
                        key: {
                            sys_security_acl: 'da31c8b013d64c7685be351d6723b243'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2b210488657a42f7b5f2576c206e7446'
                        key: {
                            sys_security_acl: '48bdf688c4bd47b1b8c345ef02371012'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2b5a081d78654cad98dc6ede97d167ac'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'additional_sources'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ba0a359655441ddb33fb1f88274bf6f'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'extracted_actions'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2be3b53d787a4665995241640589a9d0'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'prompt_version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2bff26a1bf244bfaa85b8ebd54181a59'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_rejected'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2c0cc9dd161348ada56d470049448d29'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'trend'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: '2c3b021c6cd94c2492999013d7449394'
                        key: {
                            sc_cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                            sc_category: '2f865fa826c54eef9f18d27a464a9025'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2cae911193e04e84b05b43aff30582eb'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_level'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2cb03cea32b2412ba5a1f63c1acaa32a'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'concern_category'
                            value: 'wellbeing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '2ce3f539ab5f4ce7bc53ee4c1cfdc000'
                        key: {
                            sys_ui_form: {
                                id: 'a96e6565cc4549aa89d847fa2a71d140'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2d2853c54e0648419bcc69f2271e7c83'
                        key: {
                            sys_security_acl: '6c50ef5a7a374ab5908f3cad7cbbc064'
                            sys_user_role: {
                                id: '016109ea0fea44cd9f0a47b41924522e'
                                key: {
                                    name: 'x_2252533_gabay.program_head'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2d3826075e934e37bd32c19974efb2fe'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'class_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2dde30453be64cadac50a58bba6bd0d5'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'submitted'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2de5f87323a241b39967fac3a9604599'
                        key: {
                            sys_security_acl: 'd9d61233e94644a0883375637707adb1'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2dfd624482644c6b887aab2f5d688c2f'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome'
                            value: 'no_show'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2e08ffb5fd704367b5bd6181bbecddd0'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '2e2347bd536945f7a5eb1a10aebdc672'
                        key: {
                            name: 'x_2252533_gabay_student'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2e2b52059aab41b5b75b7fce1c9f4659'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visibility'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ed9abc938394d0bb594985e47ed4877'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2f07bdda7ccb47dc99cc155bb30362d5'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_score'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2f296a236c76436abbd49b616ba6a1cc'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'office'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2f546bcbcbc6400c888ea6ec9459bf5c'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rows_created'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '2f5c6164341648ababf8a5e351ce58f0'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            caption: 'Attendance'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '2f66c75451034e4d92d87ff2811f417d'
                        key: {
                            question: {
                                id: '0ac8ef31d02a4246b67a828a479bdd81'
                                key: {
                                    cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                                    variable_set: 'NULL'
                                    name: 'help_topic'
                                }
                            }
                            value: 'attendance'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2f80018fa0414e51a9f15c3ae601fedf'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2fe2c516efcd4dbb946eb85625fcbcfd'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'assessment_type'
                            value: 'project'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2feaa89f0b7d441ba89d7af74518b9d0'
                        key: {
                            sys_security_acl: 'af1ac07dcdbb4401938b8ac7450f53d6'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '300713e816d44b929707d400f2ad2441'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'operator'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '30235f0c3d0b427ba7ffced2a5d058f0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3080d407bea54d2e93c8f83e0d2d775d'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'file_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '30864fff25da4bad858941d68483fed6'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'adviser_comment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '308b11ece51847a5879161ea8736963f'
                        key: {
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '30b3f76553e4457eb85947c17c873779'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'student_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '30f8d1eb202c4dc6a0e7a4cbe82439f8'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '317e536637de48e7a16b0d6ef6831b44'
                        key: {
                            question: {
                                id: '8c4b0314650e447293b359b9b24ba772'
                                key: {
                                    cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                                    variable_set: 'NULL'
                                    name: 'concern_topic'
                                }
                            }
                            value: 'attendance'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '31dddaa0323143ceae6ad03da3da5853'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'instructor'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '31e956b169e849db970cb6c5b4e0a4fa'
                        key: {
                            sys_ui_form: {
                                id: 'ddce3a834df3475989d1354f62d2c787'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '32254cf4b7044d58a6b49cdaf40107c2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '324f7a9ccc8a4efbbd2e57c91cee7cfb'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'note'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '32c678dc3ae742e7ba3046c795b3e0ca'
                        key: {
                            sys_security_acl: 'cb48ddbcca984fb7952137695e89042a'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '32d9c5371b9d44238344648487545e09'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'output_schema'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32f7bedfea5e481cb2de998cc6b9877c'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3319875cdf7a4d5085fc65a25415e928'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'year_level'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '334cfa1aae4f4dd7b63dd51a863a79b9'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '3379fd9ff7504bc9a2661b80f2140925'
                        key: {
                            map: '6262b93a79cc488cb027c2b951296439'
                            target_field: 'instructor'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '33a9992eaba246fb95b5d4e5cb850224'
                        key: {
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '349f28a2adfd4c67bb499a37a6805c5a'
                        key: {
                            sys_security_acl: '4073ca382c334cec9c857662ae634323'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '34f4fd7bb79c4670833596a1066020c3'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'source'
                            value: 'faculty'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3542ade5823b4988807db03205889914'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '354737deb381487a8921a969000cf400'
                        key: {
                            sys_security_acl: '8d709631c30141279a663928eb2354a8'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3599ad6bc8824587887b96704d469989'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_level'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '35e30f1d873f4b93a540ffa87b4ac60e'
                        key: {
                            sys_security_acl: 'c4c3877635f94245aa8f4f14862e6ddb'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '360756ed733943c8b68fa7c9265ef259'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'term'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '363df8d26e5b44c787928ceb7fe70194'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'counselor'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '364e812f0c4e4a0896ac051ab7702a4d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '36992de0130e4e3e98bc5da30b764b94'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '36ae24a984c443cf816b580ecb5d4b1e'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '36b273b7395e4c379306eec81c443982'
                        key: {
                            sys_security_acl: '58fe5aa2a23a4d998590425473416da0'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '36cb160ff8014a33b4e68a25735c47ac'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_recommendations'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '36e87a44552c413fb20b7039e59215cf'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '37883d118c2a45fc992a28b909adc869'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'concern_category'
                            value: 'attendance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '378aa1eb3f7947dcb68a6a5121b72593'
                        key: {
                            question: {
                                id: '8c4b0314650e447293b359b9b24ba772'
                                key: {
                                    cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                                    variable_set: 'NULL'
                                    name: 'concern_topic'
                                }
                            }
                            value: 'wellbeing'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '378d93a067f74e4990a7ee280142238d'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'assessment_type'
                            value: 'exam'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '37cd08c379a241d7b1d025298cb403ac'
                        key: {
                            sys_security_acl: '91217826cf504d0d81f781ed413dab46'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '380d55c27fbf4b7ea40014511851f903'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '38441638f4e740b3962b9ab7a4a5c30d'
                        key: {
                            sys_security_acl: '2165c97cd2e54469be2429ae8c094b7f'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3858231a7e684427913d2032f8e2d264'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'student_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '389b7c377f8b4b95870ffed42bdaaa71'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '38aaf9dc9faf403d94a7eacacaadd5ff'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '38ace1ee3aac4fc0b527398806fd17d7'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'active_students'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '38f350c892544a17926eb99f77abfad3'
                        key: {
                            sys_security_acl: '24dd244931bc4181974c1817e832b8f1'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '396a18cfae5c47abacede824455101bc'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'outcome_no_show'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '39e0966d83804c4982dd871355f524e9'
                        key: {
                            sys_security_acl: '9682390dd3a34730b16e6cd3fa5b2a2a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39f5f4b2749b4404aa39732d1f80cf63'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a29e42c7a0c45b7b4aa5612fe90f3b6'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'concern_category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a45d2a3e96443e48aa80bb0f475d87f'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'eligibility'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a5d13feba704af39e73c9becaef6667'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'adviser_decision'
                            value: 'needs_info'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3a99540820ff491382382f2fa7f693cf'
                        key: {
                            sys_security_acl: 'ffffe7099d8345e79f788606b8776d78'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3aa48147f00241f5b720721cad20c6dd'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'gabay_line'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3aabd2f9bb7d4d44b6453c89a5c0a195'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sent_on'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3b2b4366129040748a03c8a3acc78a9b'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'trend'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3bdc94adcb9f41d3971a1bd7e6ec1fe8'
                        key: {
                            sys_security_acl: '196479bfc9c0440181faa34787d51450'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3be5fa10217a48b9b2d9f0449b2adc27'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3c3a22fea54f4e2e816a0870422ca13c'
                        key: {
                            sys_security_acl: 'f2fd303df4304774a5891b7c4fcaacc4'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3c3a6ea757d54f73b0fb2f08ee4c378a'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'user_action'
                            value: 'accepted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3c3c22a21eac4463804b0af58033200f'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'submitted_on'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3c671681157d4a8aa7d330792bc5f553'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3c898ab7aa5d4a0cb3d6f1c90e0832c0'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'feature'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3cad50ca23b54afc98f7c7f2e4c942be'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3cdc6cc724a441709d8bdb4b5738a62e'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'term'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3cfdef9d38994cce9b528d38291ffd7d'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'gabay_line'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3d463423b3144268b3f17c943cf8ed45'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'enrollment_ref'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3d7c56812714478186883d9e6317c655'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'method'
                            value: 'direct'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3e164555a17f410ba07a7f06b70ca21b'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'user_action'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3e55972af80a45eea2f3a1dd7d90f73f'
                        key: {
                            sys_security_acl: 'e7d21ce547b64251b6a71dc9d3c8bfef'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ec9f0df29d3426e9c2553eb497ac08a'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'from_snapshots'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3fad74a28bb742ecb841d1a6299ef79a'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'status'
                            value: 'present'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '402c175b2cdb4f89b2f3c467df821bed'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'redacted_input'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4061efa002e146d680f947fc909377c6'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome_notes'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4182a45a838b4f659c1b9aa3ebeef8a3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '41a785e26f5e47f091c1d69f0ac9084c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome_notes'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '41da25ddee4e4b6ab4a856c876d532cf'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '41ff28d2490747358693e0d6ef11fc4b'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'eligibility'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            caption: 'Referral'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '42c3e4a9be7441c29aff45b969ab74df'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4329f34210934ff2a9416480287a3bc9'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'risk_medium'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '432cfb300a5740f39bd874c7987b2e3c'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '435cc5c648d947659bc18d1d8f89f4f2'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'gabay_batch'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '43691d5f2d07422eb929e597c6452bc8'
                        key: {
                            sys_security_acl: '9bb7f86ba0c046eb92a0b7c07620ead2'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '439dd2924af14d539e3eacd54c2a9980'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'course_code'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43b5191eacd94d198758f198540ec068'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'extracted_concerns'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '443aedc7c27742d49bdde1634a24e0a8'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'extracted_concerns'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '44588b574dcb4d60b05e33a53b21f252'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '446e0366bd89405fb9c0ee4f6f6fbcbc'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '446fd241cef046c481ae30e266ed6141'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'risk_level'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '447c6dd57bd748969a45df6a57f52684'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'gabay_line'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4483aea8fe0b433687771f3a5a77fe02'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '44a2527bd79b4e25a3983aa149ff4525'
                        key: {
                            sys_security_acl: 'ff6f2fcce55646eb9ec99778e41d1d86'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '44b6e51637a445958737e03fec2de9e6'
                        key: {
                            sys_security_acl: '67e93a95683040ad8bcb181fa91d8f09'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '44cc496d4bd24eb289d8ba7dfd9d022b'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '44f816ff584d4ed0bc24b0d90dd8692a'
                        key: {
                            sys_security_acl: 'ff2e20bd00274b0bbf162a036e61fc1f'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '452eaab23bbe458a9a51a9a5637e131f'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'rows_updated'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '455980e252224a32b5fc2f5002908bfc'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_level'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '45a35ddff9f549eebf92add19c5e3145'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '45b627815b134576a4af4d200c4b05e4'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'active_students'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '45c15ed945a54f7fb4d862a0e1767caf'
                        key: {
                            sys_security_acl: '5ced7e31701844e491a6eb09b992ebf3'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '45f8913e269f48c081721187b31eeaac'
                        key: {
                            sys_security_acl: 'f3ecaff127004b8a8e0d7a7f2e8a6a93'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4678e996b9334395a2eb7b1a03f5de1d'
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4689df61718d49c5aefbfce86999eaba'
                        key: {
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'output_schema'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '46b706fd76db492cb350a9aac5e941f5'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '46f44f6ba3364665bb9f95f83af42980'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active_students'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4784ea61c3ad44b09b242b233f2c3057'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'missed_submissions'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '478bac54d99d41d0a6574d8a94cfcce0'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'file_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '47ad9e43528647899f71867bb7fd3f5b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '480421c9295f41c5bce33aa6b23f157b'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'additional_sources'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '480e96fc831f40c6b1a650d5b2aad89a'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4823409c426140aeb5176aac0234fc82'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'gabay_line'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '48314d0e54c04b1883711f58f57bc29e'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'upload_type'
                            value: 'attendance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '489e561465cd441ea5ee741b1acd978f'
                        key: {
                            map: 'd8fb0ea136bb45f6884ddf66166680ae'
                            target_field: 'assessment_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '48ab41aa6ee14e0587f770a6711b1dc3'
                        key: {
                            sys_security_acl: '5e7e297dcbdb4fb79eb4cd7ff0893c77'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '491fac05901448d680fde271a8bd91d9'
                        key: {
                            cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                            variable_set: 'NULL'
                            name: 'concern_details'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4950e206003b401386fbb002c4b24cef'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_draft_note'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '495412bf91b64f2295c145ffa1a6e1e4'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'service'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4959b894e02e48fda408ae4576716d00'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'source'
                            value: 'faculty'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '49fe0c0321704736bd7b87f056b48dc5'
                        key: {
                            sys_security_acl: '8762b4b4b92e4b1aa201502f6150364b'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a39f41ab3084011b99260f4cdebe9f8'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'submitted_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4a7a110071c5479abce946651bf9a623'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4a7b69490d574755ab2c66bd49251d73'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'concern_category'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4a879e753ec7457b84a9cd88119e11d3'
                        key: {
                            sys_security_acl: 'b054c00d3f014c1fbc8c84b4617a3399'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4ac5765b79fc497880d3a1441024bae1'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4b56b2fec9ef4dbda5b076c1be622146'
                        key: {
                            sys_security_acl: '6c50ef5a7a374ab5908f3cad7cbbc064'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4b771ff999eb4ecdb480b7a897c4a0d6'
                        deleted: false
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4ba2710542a041c8b9f2342224e03233'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4bdc2645991e4da5abf9a456e526953d'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c455fd5eb6241ebb903a06c9a194405'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_updated'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4c5ddb6560e34d06997a901717868e26'
                        key: {
                            sys_security_acl: '00bee2dfb1534c749309884626c6c4f2'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4d627271b2064320b6ece040ccb3781f'
                        key: {
                            sys_security_acl: '1aa1d88533db4cb28655bb50779bba24'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4db6bea661c14699b1c09e8d20b25944'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4dfea0f78d0c442d814de38e1fed342f'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'output'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '4e1ed2448ca74a269ba501ff3c8b1f8a'
                        key: {
                            map: 'd8fb0ea136bb45f6884ddf66166680ae'
                            target_field: 'score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4e91aacfe52e4d859a1c486c5e98bc63'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4ea8e559c984487598df9ce2643dddc1'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4f3431f0cf1545eb930d56633b97dd87'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4f50a73f2ad24baa967c45b73d6cb0f7'
                        key: {
                            sys_security_acl: '2f9345d0ca144d6390830090549dfb64'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '50677b9367144458bd601b2e341ea31f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_status'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '50cc10af68334495ad2cd7f8129a009a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '510e722c7c9c4b998894c1fffb5c0640'
                        key: {
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '511965ac57db408187fb9f3f84a6c3ed'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'instructor_ref'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51c23344c7f64affb51fe3afffe1aace'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'triggered_rules'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '51ffb6841f13424facae7f1524c33cc2'
                        key: {
                            list_id: {
                                id: '97805d0854104878a5ddd4ae4d25c33a'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'line'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '522d0ca8d4174defabb0c7be68286ec4'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'missed_submissions'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '526a350248d541e987b9cff087862cb5'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'upload_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52b217159bfe4d7292c435e549cda524'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'section'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52e78cc5d47f497b8e0328e9f768a65a'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'from_snapshots'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '53018b73ee8a4dfd8e1c510e4046372a'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5317a8efbccf46eca1d3eebfb96a8096'
                        key: {
                            sys_security_acl: 'd83883b2473946abb2c263ae924d96b7'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '534b664fd7134c27aa8772ebbf435ede'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_comment'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '535249d6a375412c80b0effdaf04dc78'
                        key: {
                            sys_security_acl: 'abbbddd1af3d4ecebd1ac327eedf524c'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '53588f3ce5c4437a827ad5b39d9e2250'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'latest_snapshot'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '542ba900802f4b41b95da65e047ccf55'
                        key: {
                            sys_security_acl: '7a57f7c6ad1c48a0a5b3597c65d76ab4'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5439a845b3a34a378223e74ac9b824cf'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_consent'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '546f9a4928d74882b2c3535a1d116e7a'
                        key: {
                            name: 'x_2252533_gabay_student'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '54ef716d554d4ad790a588c1ca4115af'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '24'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54ff2f48d6d0476b901ee1622f0653da'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'avg_score_pct'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '55333b16114a48598a29292f5a0787e5'
                        key: {
                            sys_security_acl: '70f2374b7c2d4332a6cf5f3402ddfe34'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '556f99d70855492f99a0de7237da5637'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '5589b787ed574fd0b74fc4b71b41f93c'
                        key: {
                            sys_ui_form: {
                                id: '1ede4457befd4f0897ff84f3a7ebe0aa'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '55b53916284b4ad19078c3f32edbc511'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '55cff2f337eb4ffd8547afb8d0a097f2'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rows_unchanged'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '55e12349192f40d1b0ba574f5542e370'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_recommendations'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '562a3865044e4052b0df0567cf2223ab'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'method'
                            value: 'transform'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '565d06eea8a245e29d5023bd52833e03'
                        key: {
                            cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                            variable_set: 'NULL'
                            name: 'help_details'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '566d20b9f6fe4b808c0ebb0dee0968b7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '568cde345c3d4b6ea905733d8b9219e4'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '56a5bbbe5f3441b78fa4eed8805e63f1'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'declining'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '56fdef6009a046808380a2f5ced32ff8'
                        key: {
                            sys_security_acl: '7b04c2d841644497949658ee3c52bf35'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '572ce51ed8e349fdb4e0ba7f2bfc2b24'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '574b336aa2cc47668b778856606bebb3'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'students_updated'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5760b99569f04dbf8fdc2846f051a518'
                        key: {
                            sys_security_acl: '7b04c2d841644497949658ee3c52bf35'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '576f5766d3cd4c3fb71f206cb3ee91e8'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5786cdf80c0f4461ab502730fd5961b5'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'at_risk_case'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '57c2e55ea70e4bbe8013c1ff9fc9d326'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'referrals_open'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '58885094ca854b65be81057046d3bbc7'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'uploaded_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '589c0f21b66c4075ac956423e5db06a9'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '58de4d81f95b48c8b361c737e77da175'
                        key: {
                            sys_security_acl: 'd167c6dab2a244859683c12feaa57a57'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '590721157f0e47a3b34432c5b6eb00f8'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'term'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '591bf2bc37d64fe4a9c562c3c7055944'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'trend'
                            value: 'stable'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sc_cat_item_user_criteria_mtom'
                        id: '599d982a428045d8b33051fc89cdf90c'
                        key: {
                            sc_cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                            user_criteria: '5351595ab2a94ddb9542bcce960dfa7f'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '59d760b6465444f28f5030405c9fedae'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'ai_consent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59e62b9480f6425c8e2c4b508114a07c'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'latest_snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5aefc7b0ea9f45959f78240257d4ccb2'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'visibility'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '5af69a8b32174ecc8229da627c1b9f7d'
                        key: {
                            dashboard: '0a7a0bf273824e769119f807e0e17599'
                            user: 'NULL'
                            group: 'NULL'
                            role: '016109ea0fea44cd9f0a47b41924522e'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5b561e402be44bd18e7e249ff30733fd'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5bac5289c52c420abd6c790647f33a62'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5bae9023d0f14eae82e9da29dbeae898'
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5bbaee12ac2a4dd88092d7ac81df12dc'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'finished_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5be537a6a44b4397a64d8b407cd0359e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'latest_snapshot'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5c55bdc275ea498899992cef5966bf65'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rows_updated'
                            position: '16'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '5cb787676c354611948c2fcf23befad9'
                        key: {
                            dashboard: '6414e4b77fb048579ed2548193f36abd'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5cc8806011ea4dce93f9e42c1e6ea517'
                        key: {
                            sys_security_acl: 'd167c6dab2a244859683c12feaa57a57'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5cca10abe4404cd399d2b5b2f9d37cfa'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5cca17033196448093a51bb927152577'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'status'
                            value: 'excused'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5d51ecd716ea4ad49af1ec4a8f4b43cb'
                        key: {
                            sys_security_acl: '1dfb93e083094b11b0e73627b6565207'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5d6dbdc9566c4a459a310c21a12d9dc9'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'assessment_type'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '5d8920dbeab34a70b57e59d839d75ed2'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5d89ae27fae14e9fa073331f2bb4a8a3'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'year_level'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5d8c20dac5df45eebd2bd09df8bc5cd3'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'final_note'
                            position: '14'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: '5e01755cad8646878925555e4b06a4da'
                        key: {
                            sc_cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                            sc_category: '2f865fa826c54eef9f18d27a464a9025'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e0b2422aa424b5084e2933a04764312'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'adviser_email'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e3c773852154d9e8388e4798253cddd'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'first_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5e54f0292b004719b4b94d7cf2e83e02'
                        key: {
                            sys_security_acl: '993b67c4fc28426096409da03cbdb380'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5eaf99b501d349e58da6946e91d4d7ec'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5f293183557445fca97cdf1e232797b7'
                        key: {
                            sys_security_acl: 'e8658cfb82c541ea939d01ea9f8c2c26'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5fd3453b5ecc4ff1a91a1cc6983d779c'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'status'
                            value: 'error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5fde19424abd4a4497ac03e4fab29bb3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5ffbbebf92544bd18aa35c771c7424d8'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'at_risk_case'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6019354325294adda01ac2967d020c8d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_on'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '607a58bf0ff0414788496211491d6165'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_status'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '60dba0c264ec4134b853ea8b4be230df'
                        key: {
                            sys_security_acl: '9e3c8eaf065845a899a7f156bac572b2'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '60e642fce795499eb2a43332db86cb3d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'follow_up_date'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6107258042b046fbb1c46a97a580550c'
                        key: {
                            sys_security_acl: 'f18a961b02d74ec59a9eed1def35c7d2'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '611af0c3746c445fbf68a18f3f37c7ae'
                        key: {
                            sys_security_acl: 'adcc0fc9cd094331830f205cc46a0c6c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '61292b8ef37d4e6191b4b10571cd1d8a'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '28'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '612b719bdba24dc980f202c4d879dbe8'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'follow_up_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6138959647734807805a874118415e54'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismissal_reason'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '61513ad7d55d41a0981a4626fefc8c25'
                        key: {
                            sys_security_acl: 'a63378481e384a82b6d2eef853f3530e'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6172a518aece4030acbf48aa1122b174'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'term'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '619591f530e7407b95ba256bdea7d526'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '61a9a39e50374625bc9adbdebd69540c'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'student'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '61de97023b6241bcb1a769086bd75e01'
                        key: {
                            sys_ui_form: {
                                id: '7f8a9deb48674ce4a8c2e7fe288b189b'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '632e972fcee64792851ab769f96a3985'
                        key: {
                            sys_security_acl: '9dca848b56a840a9ab10c2feabddf07e'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '636a20975a7f4d20b8fe7615d7d10517'
                        key: {
                            sys_security_acl: '9682390dd3a34730b16e6cd3fa5b2a2a'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '63d856f0899142c0b7ae7b21215197ce'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6427656cd6e946998e9d645fb075817c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '646f109f4f82459b9ce61c4889876fef'
                        deleted: false
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_summary'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '65100bf0b6d44326847970e82dfe5293'
                        key: {
                            sys_security_acl: 'c1101d4557524264b4f55f48dad6db23'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '651dafed410a449a8e526cefe15b4a50'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'assessment_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6548548a895746d18e2a61681f660cca'
                        key: {
                            sys_security_acl: '906a49d22a0440af9d6cffedddf0de8a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '658fb2abc4a6469f8c69275bf63956a1'
                        key: {
                            sys_security_acl: '1dfb93e083094b11b0e73627b6565207'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '65b918f26fef455491157b2b31eadd45'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'selected_service'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '65dcfd83e41e452b9e3800f819482222'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'ai_consent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '660eabdd74294b57a245385a86937493'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'at_risk_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6641fbff376246aabc8dfe707e568ede'
                        key: {
                            sys_security_acl: 'd167c6dab2a244859683c12feaa57a57'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '67196606d8f24a43af37ac42e32ea57e'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_summary'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '673801b75525465485d7b956f6a47e05'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6740ab9b42fc4e218a350676fd5f9ddd'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '67432fecb85b4fa898b3dff3f25c8e7c'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_confirmed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '674491a89a504d0a95fff425cc119d50'
                        key: {
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'instructor'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '67526b455a864a168264d5c3ea4dd4ec'
                        key: {
                            list_id: {
                                id: '97805d0854104878a5ddd4ae4d25c33a'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'student_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6807d52503ed47ee8b40f68cf250dc38'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cases_dismissed'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '694029ac213c4793969181f155591321'
                        key: {
                            map: 'd8fb0ea136bb45f6884ddf66166680ae'
                            target_field: 'submitted'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '69b2b38ea60d444eb00b50ba5a88c91d'
                        key: {
                            sys_security_acl: '7c122bab6c794ad3a2a2cd1eb8cf3db9'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6a038de683e8484cba85b9ed6c479ad9'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'computed_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6a089fab6b3446d98e8ce71add1a0cf5'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rows_rejected'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6a1513cff40049de99456130af574080'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_locked_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6a5e2513f6fd457da50dd5f9254e9f31'
                        key: {
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'section'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6ac3d72fcbcc4900bee7e45315eaea7b'
                        key: {
                            sys_security_acl: '6f0530e182ed482d89961e01df05fcc0'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b085948870b406d91562d72efd4e612'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'attendance_rate'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6b0eda8ee5914afdad6f668638765639'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b6c67772f7847369b3c2a0b214c49a5'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'class_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b77a31b2594407caee3e7c0feb04580'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b8ccee03eb84915934513fd156b0e96'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6bbf922cbf26495884b22dbae6ec838e'
                        key: {
                            sys_security_acl: '6d3bdffafd1c46b9bbbfdc6fbca5ff7d'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6bce96a71349446185d1b92f14a018ff'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'section'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '6bd2ec0b478a467a8d8d744607cf92ce'
                        key: {
                            map: 'd8fb0ea136bb45f6884ddf66166680ae'
                            target_field: 'max_score'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '6bfb1327e0294f25919b21e0442e547e'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            caption: 'Cases'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '6c2fc21369f841c1823c41429886e819'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '6c6fd83858224842beecb84abec0abe6'
                        key: {
                            dashboard: '6414e4b77fb048579ed2548193f36abd'
                            user: 'NULL'
                            group: 'NULL'
                            role: 'ee8575b53f7e41f59f6f4e46efa0a395'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '6cd9ad688f144c6aa1dd5eb4cbe22ec4'
                        key: {
                            question: {
                                id: '0ac8ef31d02a4246b67a828a479bdd81'
                                key: {
                                    cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                                    variable_set: 'NULL'
                                    name: 'help_topic'
                                }
                            }
                            value: 'coursework'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d83895e7ee8451a8638fcb1ef261d16'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'model'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6d8e22883bb1451f8e378fa705e9dc0e'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6ddee89d7cee46c6a1d96468126a7876'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'gabay_line'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6df749679565484f9d908769f9430c1a'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '6e4a0d79e9d34a30882dd6b0f2d31d68'
                        key: {
                            question: {
                                id: '8c4b0314650e447293b359b9b24ba772'
                                key: {
                                    cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                                    variable_set: 'NULL'
                                    name: 'concern_topic'
                                }
                            }
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6e76d6a3f57b40aca7398c7876e21b5c'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6ee1ebde165b49c1bf57ad9cb5e2845c'
                        key: {
                            sys_security_acl: '02f6b432ad234453bf7897cc913c4333'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6ef72ac688a7492aa79e421f3cab4ca0'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'concern_category'
                            value: 'wellbeing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6f32e1ba5e9440cfa5ed5d58818ab365'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'file_name'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6f43ce1466754253984529b8f4b4b90f'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'upload_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6f8efaf9f4624dad9808c51bcdd87616'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6ffd9a347a0641d18392cb7be19d17b1'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '70231c75a2eb4992a48c6e9592946752'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'submitted'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70b5ead61f6848859c914819fafed6c7'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'redacted_input'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '70c720bed18f4ef8a83c2f0633fd754f'
                        key: {
                            logical_table_name: 'x_2252533_gabay_student'
                            col_name_string: 'student_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '70ce80991839459d890a32237423ac19'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'author'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '70e0bf1999704a7d84e8d18e5a4a73e9'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome_notes'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '719c78b20f254aa3a84c8c60297aa14d'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome'
                            value: 'ongoing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '71dcb0829ddf40459ab81adef742c226'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'user_action'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '71ef6d6bfbc745b9a8c5b3681f74e863'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'dismissal_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72346c24bd8b408fa7b69f0ab0e7623f'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '72457d05f7ac4320b098b330003f3e4c'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '725c6a8bb62a48948c0ef8b7d5207043'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_decision'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72675756f3774894b987bcf81f3b1101'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'output_schema'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '72991374f77b4c00b1bffe64b7d80668'
                        key: {
                            sys_security_acl: '80930ae2d81f484f804cce109b2cb1b6'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '729eba3e285645b4a08f27acd48fad5c'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72f933c9861245bca2a1b09d47132e9a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismissal_reason'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '733a164279134ca289d6784e4084beca'
                        key: {
                            sys_security_acl: '6f0530e182ed482d89961e01df05fcc0'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '739d7709a4b449f08ec0effdb08051f4'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '73a5c0fb81914c3987c1f29cff01360b'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'method'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '740c1eb7dec949619678ca86ab262e66'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '745e4c3dbce045339dab8176ca3bff42'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '74a4c88f32954a61b43bb8900f41185f'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_score'
                            position: '11'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '74bb0d3e345a47168a4877b19784a770'
                        key: {
                            id: 'x_2252533_gabay_upload'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '74c021d32fa349c892a8ca78da895ce1'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome_no_show'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '74c6bc782dbd4f05bed67d4170bf3761'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'at_risk_case'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '74c743fa9cbf49ec9cf2800d52f91935'
                        key: {
                            sys_security_acl: '1dfb93e083094b11b0e73627b6565207'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '74c90d138067466fba2f39802a5e879f'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cases_awaiting_review'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '74d909843e6b48f3a57733490f26d9ae'
                        key: {
                            sys_security_acl: 'affca654441547ec9abc102695ce0aaa'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '74e1b129bb374f2f9e6ba9518a3b67f2'
                        key: {
                            sys_security_acl: 'a63378481e384a82b6d2eef853f3530e'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7547984c686f4046ac26a451c8412df3'
                        key: {
                            sys_security_acl: 'ab07b70e839545e0803cd2e06baf3a5a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7589f0f4cc84476d833b2b833af1c1fe'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'counselor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '75df69485fd1485cabdb029e87862a9c'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'visibility'
                            value: 'shared'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '75f37c0b5677433c863433e9253a7b11'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'median_review_days_all'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '76628f8f19df487e9b0071970bd900c5'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'student'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '766add9766b942e6b705dec0e9ed4762'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '76a30373a8de4f6d98564e37fac45924'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '76f307c58c2b4247abed9b2e04d0e78c'
                        key: {
                            name: 'x_2252533_gabay_student'
                            caption: 'Student'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '76f7a283c6e84320b7578dca8a71ef2c'
                        key: {
                            sys_security_acl: 'dab4c1863d924e5fba41829cdafa210f'
                            sys_user_role: {
                                id: '016109ea0fea44cd9f0a47b41924522e'
                                key: {
                                    name: 'x_2252533_gabay.program_head'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '770c6f914eb44fc29f8932af66f01a36'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'note'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7794738a0f864ad28ef715fc769eed88'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '77952563010e4a9eb1fc57900d64a3fc'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'section'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '77aca220217b487cb95eb67ae2b0e940'
                        key: {
                            sys_security_acl: '91217826cf504d0d81f781ed413dab46'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '77b8c2faa4e64b1687a682fc88fa2c02'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'course_code'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '780175c79d8a40dfaf67dea41f9d8a95'
                        key: {
                            sys_security_acl: 'f2a00eade2c84b93af8d3af60f296edb'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7856df14c0f448209cfac664d07cf1b2'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'concern_category'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '78e44269486743f5814940a94ab70b65'
                        key: {
                            sys_security_acl: '91217826cf504d0d81f781ed413dab46'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '793ca8f6912f40b7a2388f585d4326eb'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '79a807f2768a41c3a3e7aeaefa723adb'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'risk_level'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '79b0bc699ad84dbfa377540123dab6fd'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79c63927ef5c4a8aab1da0b0f5ff080a'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_locked_on'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '79e019701a194ebb8b444155ccfc5c21'
                        key: {
                            sys_ui_form: {
                                id: '1bfe51de27b1409b88a97b9e3920d985'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7a11c9ff5a4e420eb63f6f7c4286fe2d'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_comment'
                            position: '24'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7a2212743aef47bd95558105189df0c6'
                        key: {
                            sys_security_acl: '8762b4b4b92e4b1aa201502f6150364b'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7a2ddde15318484bb07bb590b78ac547'
                        key: {
                            sys_security_acl: '32302a6c1998404f96494b13ae7aa19b'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7a3e01c64748443099d2267fd2b15e42'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'feature'
                            value: 'weekly_briefing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7a410702189645d1b08639ec595f3497'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'gabay_error'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7a4829d1c6b8488baebb909b628b9ab9'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'threshold'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7a95d28eac8042baa3f293cd29683618'
                        key: {
                            sys_security_acl: '9d46de455a1a47d492d11638f8cc4e91'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7acd276c5eab42f6b3ae9a2e054f7320'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'weight'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b4d8a4bab6040a5beea1e12a3ae1010'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'outcome_ongoing'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b4f7193b5c64db2b20c86001bee114a'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7b9db291c98c4d4b98f5d62081414596'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'triggered_rules'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7bc2634d84e24efdaba48e1d401c54fb'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome_declined'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7c021ebff3b44355a44f6f5b80efbf98'
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'computed_on'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7d11d0102d7d4c73bee6cba1c62bd549'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_comment'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7d1bc1d3cbfa467d8915d6c6927f2863'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'term'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d500779569c4a50bee7287a1a0111d4'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'note'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7d825038172e4820a1e06480892c1e46'
                        key: {
                            sys_security_acl: '36891d8b48ba416da322b8156e51afe6'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7da604ecaf6848eca4667f53e7014409'
                        key: {
                            sys_security_acl: '057e68d367394c418594c1f65304d109'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7dc33523a7c049c8ba6b2ba4b3c5c372'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'not_scored'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7dc9babfeda948a1865bc9bde392d6f1'
                        key: {
                            sys_security_acl: '2c4fe6f7bbe5468c85af56f1da232bff'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7dfbeb5c06904221b47dd9b53efc758b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7e310f2f51814055a2e6fce623b8a489'
                        key: {
                            sys_security_acl: '99e421101b974675bb6009690820d51c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '7e334f9a59ea411f9eb8d50590f50c6d'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7e33d47c8ab44c48b78b29dfb315919a'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'submitted_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7e601e9ac54c4f608feff925e382fe2b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismissal_reason'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ea51c8ea4584ee58ad8925c9e8f8a85'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'referrals_overdue'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ebe1bc4f3fc4fe3b9605d0a78f7ac6e'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ebfedaa0d044729b1449fb1b5cabba0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'final_note'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '7f26771bfe7d49fda8aa4ad9bc035949'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            caption: 'Referrals'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7f631947d25144cc96715130ba4d293d'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'section'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '7f8a9deb48674ce4a8c2e7fe288b189b'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7fb86d6437df48a9a0b63a8e9e820b89'
                        key: {
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7fbe250a3608474b8ed42fa5998b5a1c'
                        key: {
                            sys_security_acl: '7698ec62b68b498c934589e7e58a227c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '801410adae6c4515aab432602ba9c052'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            caption: 'AI Prompt'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '801419b4a71d4612817b716adb12a64e'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '80500effa1ac4803a832cf2e6e9d82e2'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'status'
                            value: 'complete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80516979d5034a69af8a9f1bcd4323d8'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'attendance_rate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80b13322017d42b38317d60d2962b2bc'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'section'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80b2e9c389cc44bba635493ba133f15a'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_status'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '80d5ea1765cb4b3a835c452535cb3b0f'
                        key: {
                            sys_ui_form: {
                                id: '009f34421e1044399b1f89b0eb8fc534'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '81458063a5ab41ed8e530c79741313a0'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'at_risk_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '81542a70f616486a9c08ecb85ee07ff7'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '817364a86a81432ab38855716bd4f36f'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'gabay_error'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8184e1f53b2b4eb3866dc1637d2cc681'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'selected_service'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '81868992762b4b24838a1cb421034671'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '81a8392fbb784f4db5b7e53a7a4e1b1d'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'last_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '82e068d74de94b8ea5306ad4dee651c6'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismissal_reason'
                            position: '25'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '82e5846dc05d4866ae7182de4205ab74'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'eligibility'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '84ae38bd6efb455fb1ea0e10ef699b26'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '26'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '852af9109a124a8596d75b4bb169eb50'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'indicator'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8551d2fb2d0e441eb30c1b759532987d'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'status'
                            value: 'processing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8575e292540940a6bc37c71aa0c724d3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '24'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '858722e73c604824b4e7f0e45b4579a2'
                        key: {
                            sys_security_acl: 'bce5daa0b0b14947ad07391e2e9c16c4'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8590484c59db4867ac2b64cc2b88f74d'
                        key: {
                            sys_security_acl: '940cfed39ed84fe0ac89e9ed6e66f420'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '8591f20501d9475fa6429fb5d3a6b04c'
                        key: {
                            question: {
                                id: '8c4b0314650e447293b359b9b24ba772'
                                key: {
                                    cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                                    variable_set: 'NULL'
                                    name: 'concern_topic'
                                }
                            }
                            value: 'coursework'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8612837e8f934bef8e8e9e6913e5b92c'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'user'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '86314606dd5e4071833554d5b5804ae6'
                        key: {
                            sys_security_acl: 'f6394ea1903d425098298690f427b7aa'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '866f25d1f0864c0996b5d2f95326c9ba'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_needs_info'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '869a92f850db4bbf8475f2dc0ad767dd'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '869e98c330424813af80777d157406f9'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            caption: 'Students'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '86f597e1791447308a04185edd065356'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'year_level'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '874a586c2ac9416394c53d132ff48738'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
                            value: 'case_summary'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '875946ac7fcd4edda75043a34afa0fdc'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'decided_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '878e896ac7e247c79577fcb53f579faa'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'follow_up_date'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '87c321c2b784488caf895c84b992c692'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'instructor_ref'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '87ce97ddd60f414785c2162d65d99a5c'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'selected_service'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '87e09c4d5d574ed3829005ce5286e6af'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'status'
                            value: 'absent'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '87eaaa7955ae44b5abe7afe9c1a27527'
                        key: {
                            sys_security_acl: '1b629843f0a14ab98504edc25ef4098d'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88b81039f8de4ffd8e850c5dbfe18d87'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'class_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8920fe0f97fe48bbb7c9368cf34b0a8e'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '89255b88f1484538891086a538da1c5a'
                        key: {
                            name: 'x_2252533_gabay.faculty'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8955bbd0e3d04fbbb7a67443ce663165'
                        key: {
                            sys_security_acl: 'f2a00eade2c84b93af8d3af60f296edb'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8a21399a796d4ca98d95d9a9e59a0991'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_level'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8a43c265a7384be680dbb627463048dd'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'rows_rejected'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8a74d0cc401b4b28b2d2dce5346c7af0'
                        key: {
                            sys_security_acl: 'f2fd303df4304774a5891b7c4fcaacc4'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a89ce4bc987420eb9ea658dbae3555e'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'feature'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8ab0810ee14449b1bb144fb34633dc6a'
                        key: {
                            sys_security_acl: '67e93a95683040ad8bcb181fa91d8f09'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8ad2f69c776a4962bd945aab5f18c824'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'concern_category'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8ad7960f4907447d97d2ef6397500973'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_summary'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8b142a4d46e044b3ad78003f2264ac7d'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
                            value: 'referral_note'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '8b5e92ac5cde407b85215e2895270ab9'
                        key: {
                            sys_ui_action: '589c23d0edbe4c3bb60318910a09ff05'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8baac988625a4d849a0037f2b7470b54'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'method'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8bd4359a9f9340c098be7249b3a71cea'
                        key: {
                            sys_security_acl: 'b4938692d26846b59822fce08eaf2720'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8c0f36bfd7be46a3a61f80aac77dc2e3'
                        key: {
                            sys_security_acl: '361b1ec4a92144bf9ab15ae02d903f92'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8c37e3dbc91a40d8b23972dec5b39bb2'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ae3160802d884704a972b5892d4ff5cc'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8c3d0b333c92439e993de2b892d84b03'
                        key: {
                            sys_security_acl: '2e91ab01aa184e5e901ee1c0962c0f2f'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '8c4b0314650e447293b359b9b24ba772'
                        key: {
                            cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                            variable_set: 'NULL'
                            name: 'concern_topic'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8c5652e0f1544f7c86430e438db516b1'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d0b58ae19b0454bafd888a5cea0fe8d'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d5e3da2914c4f81b267cd85929c2de7'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'student_ref'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8d8aa7f62bc34037a02f96ebecfa2b4c'
                        key: {
                            sys_security_acl: '4c9a06d0ac6346228b98f61b7b2754cf'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '8db8f600a2ec40d59cee3e4da1adafc4'
                        key: {
                            sys_ui_action: 'ed8dd00532204fa7a29d9a3bf9db1181'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8df5ab81d95b48a5b2c23886ed8fbf96'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'computed_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8e16de32c8484277aa21ae43eb5fefa4'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'selected_service'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '8e31d9a4921a46099ca96aeac3325873'
                        key: {
                            category: 'x_2252533_gabay_at_risk_case'
                            prefix: 'GCS'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8e47070fd6cb47de9109c59207dea8be'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'submitted_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ebd9286a0be418380888e7329aadcc8'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_reviewed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8ec6795d631e4618b48458b29d666cfa'
                        key: {
                            sys_security_acl: 'c4637862298f4ac18a49ce7b24de83ad'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8f14195fec8b4e558ea7c502fc86551c'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'gabay_batch'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8f319bdce32c420cb115753edacea415'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'student_id'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '8f755a3e8eb14f99bbdd20b5767d4ff6'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8fada1267f914e8ba70af5624aa133f7'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'at_risk_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '902007bef2854eeab337c468edafbf07'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9029c426f0de4702a6e811b80d727732'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'term'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '910d975df79c4b2b9d319fbdabb5e5f7'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'risk_medium'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '91103121406a4eb395eee41e1724db25'
                        key: {
                            sys_security_acl: 'b2e9710f5b5b422a960ae33e5d034b3a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '912d17d1a9d4443dba3fc4cf30900bfd'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_busy_attempts'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91501626fc3f486c940ff92087bfc7ca'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismissal_reason'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9168eefef5fb4a98ace207d13b79ab5b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '917d772cb0634f79985fdc292741c869'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'computed_on'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '918d499cb98d4116966736c6d7a7447e'
                        key: {
                            sys_security_acl: '320eea3cb30949899a0230e4975e5238'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '919a110596b84fb4ac4e29feada14bcb'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'threshold'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '91effd05b6e747e19753aba1261a67bf'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'stat_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '920da5c7c17747ed94a33e3a0fc5c412'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'outcome_ongoing'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '927a33197e5840a0bf1dc78be08c8811'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'gabay_batch'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '929d2be87960401bb44c65c399e9311e'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '92c410bc4cd04eaba9c48ba3381b312a'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'trend'
                            value: 'declining'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '93088939be9f4118b364fe4b0308f317'
                        key: {
                            sys_ui_action: '5ca4ad96a6da4465a13cd1273c721165'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '9310537bcff94ed382115f1aa7a93d55'
                        key: {
                            map: 'd8fb0ea136bb45f6884ddf66166680ae'
                            target_field: 'title'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9311b6ed1c724018a1b90ec2fa41c1dd'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_total'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '93154eadd7294df5a559589b99cfe896'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9339d51ec13840ac99d457769f642774'
                        key: {
                            sys_security_acl: '9252f028ebac42539004aa1264af5931'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93994a658e3f44ce8a02f19de918361f'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'latest_snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '93a48a2694844620bf9367c65b93edb8'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'adviser'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '93d154cae2dd4a3f9a0a65798f4ac2c3'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '93f25d1114834304b2e36cf34755e8f3'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'concern_category'
                            value: 'coursework'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '94a54b727178443d86413db5fae6bb3f'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '94a7592e2f4f4fbc9dd2cbfb7fbd15df'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'median_review_days'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '94e735c1ca044f2d9a5ccbef388b86be'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'request_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '94fec1d3adca4beca204ef7bf949e390'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_dismissed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '95255393928b4b3c87cd6b0216e7b92b'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '953de74fddbe4981bf6dc66581f8f1f1'
                        key: {
                            sys_ui_form: {
                                id: '7f8a9deb48674ce4a8c2e7fe288b189b'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95c27e39c9de4a3cb21057f926bf00b6'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'section'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95c59187713a40f0bd7ed1341d3602f9'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_reviewed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96060117c918485eb0f4acf2dc9b9616'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_created_on'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96aa6d2e942944a593752d711dcf89ae'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'first_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96bd4ac95fa14f08b36786636ca4389c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '25'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '96d3fd55a16049ca9338bc437f340a8c'
                        key: {
                            sys_security_acl: '5ced7e31701844e491a6eb09b992ebf3'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97104aa595204430a6105f1fee90f4e3'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'uploaded_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97507661521f411ab4bf132c8a09ee36'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'enrollment_ref'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '976091e738074c2e8948ed9c3bd0bfa4'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'selected_service'
                            position: '17'
                        }
                    },
                    {
                        table: 'sc_cat_item_user_criteria_mtom'
                        id: '97626347a8a54bcaa264c7ab327539e6'
                        key: {
                            sc_cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                            user_criteria: '09eedafba1b74102be07f254fe5e77cb'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '97805d0854104878a5ddd4ae4d25c33a'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '97a9e11333b1472983187eff7342a5a3'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9825f0e2f39d4d0fb0d240d156493777'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'at_risk_case'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '98d4e0cd38d14ad086ae26323dd104f7'
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'is_latest'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9948d31ab2be4baea95d811797f508d7'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '9a27a9c0d91b4f638fc139c7747fc75f'
                        key: {
                            dashboard: '78329dbbfdfc485d8a4fef2d8c1b18af'
                            user: 'NULL'
                            group: 'NULL'
                            role: 'afeb4e450029472f86f00ffcdd653cb7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9a33a6fbcaf549718c145531ec341684'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9a7a258c769945cdb5b100e0f356f379'
                        key: {
                            sys_security_acl: '4c9a06d0ac6346228b98f61b7b2754cf'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ae419032ad548dfbfc9af825baa7b8c'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_busy_attempts'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9b17dee457fb4a6cb4c24b410d7bdd12'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'extracted_actions'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9b2b6e7ba21e4957a0fb9c884d3f048b'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9b40bdda74ef41099b5d49669a675fec'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'ai_consent'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '9b96464884e34c79b664be75bc64f669'
                        key: {
                            sc_cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9b9db12be129455aadb09f9d1f624a8c'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9c8b084da28a463296cb3cf830d3338c'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9ce402f59966417facce9b89d590cd04'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'indicator'
                            value: 'attendance_rate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9d14d7f32bad4cb9a2cdfbc660c36504'
                        key: {
                            sys_security_acl: 'f2a00eade2c84b93af8d3af60f296edb'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9d46aeffb8dc4547ac76fa6462ad5353'
                        key: {
                            sys_security_acl: '7e10d3b28a914724b65b51f8a4337c2c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9d4ed12ceb694fb9aa10128d690c154c'
                        key: {
                            sys_security_acl: '3ad1c072508a4671b9d7b661fbf45fec'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9daa500be13d4925aeb92d05c79fbaf4'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'max_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9e0ee8f559ec4a0fb5d30aef8adfc6e8'
                        key: {
                            sys_security_acl: 'a63378481e384a82b6d2eef853f3530e'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9eb41248a18944e3b6eaf0391b3909c4'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'author'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9f2e9f92d9b74cd3a5317744124e5914'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'adviser_decision'
                            value: 'confirmed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9f581cac98a04c7187d7e53e3316909e'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9f87f7a3853442118c1b7641c766b422'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'missed_submissions'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f9d495078f1488081ff01f3a6296fdd'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'student_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9fc7e4b05e584bdb9da7e58376b5efdd'
                        key: {
                            sys_security_acl: '4ddd19e90c9045ae9b4c86ad337019b1'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9fd3369ec25e45b19e88a3b6a25611f1'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'indicator'
                            value: 'avg_score_pct'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9fe0ba6f6b34406da8a192b7f3b43194'
                        key: {
                            sys_security_acl: '7a0a405dd6b147d2b4f2cff704469f31'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9fff98811e2c487aa4135e126248767a'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'course_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a06cc0d79c84416e990477c47472473b'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'term'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a142ee76bb404316ab899825a0146000'
                        key: {
                            sys_security_acl: 'a8a289b8bc6c4ef49f00f9019ca9bfee'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a1647a6652cf47b4bf4ead4f231d0105'
                        key: {
                            sys_security_acl: '0d0fca12adea40339c18b779f5839c94'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a187291d9add4e148ab7726afdff9496'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'source'
                            value: 'self'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a198c828ee9b429482c9a78ad55380b3'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'attendance_rate'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a19c325bdf7a4f44aa64c98dc5f715a4'
                        deleted: false
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a1def8b73aa64656b6d566e1be25f187'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1eb99ee9fd5415e97062ac33321b39f'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'term'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a1ece860b4f3499e88016902c2fbc20b'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'risk_level'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a204d9e516604aa2a9aa9f8c758042fb'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_status'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a208f93f0e474d318ee5bc5114d27d64'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'section'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a25a16912580446b8715b7f4ab900e0d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a294a83fa706456788de0e4897c0c4f2'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'concern_category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a2c3aa67d9f548a4bb4c820692efaa65'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'referrals_open'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a2ea18d2ced14b068d1623bfd6431b0a'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'a2f0f9f7dc83468da72c22a87cd84681'
                        key: {
                            category: 'x_2252533_gabay_upload_batch'
                            prefix: 'UPB'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a2fd1e2c62be444fa3137fd7dd64fe62'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a31f349cbb784534b00eb1e67998a5a6'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'line'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3713237d06948eb8f0e1a5cb35dd4e1'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'adviser_decision'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a3b89875355f4ee19ec05960b52ea139'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a3bf077a14a945b6a539c9023d8e2293'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a3fae66561664bd3ac1cd9d98f8ffdf1'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'enrollment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a431df9bf50c4fcc9cca67067f02ca35'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_status'
                            value: 'fallback'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a46981908da5492fb7c9a376c1d3bcb0'
                        key: {
                            sys_security_acl: '9210a4d23f534e3bbc35649bb033f10e'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a499b610dc024df1bce7837a130c3bcc'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a5115252ad4d4a3d97ae48d25531067d'
                        key: {
                            sys_security_acl: '9210a4d23f534e3bbc35649bb033f10e'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a514bd8f44f246d38ca441824ed611ec'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_rejected'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a5475f36bf14448bb71e11253952c128'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'latest_snapshot'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a5605230cee84e6e9efe130b4963a4d3'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'prompt_version'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a566a4077ede42f89807c5ce3d004162'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'rows_unchanged'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a5f0ba3232d047089a4c9982d5174065'
                        key: {
                            sys_security_acl: 'addf2e7fdfe14997a62a8d02da8ef973'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a5f919f1050f4fc5ab26db23019817f2'
                        key: {
                            sys_ui_section: {
                                id: '2f5c6164341648ababf8a5e351ce58f0'
                                key: {
                                    name: 'x_2252533_gabay_attendance'
                                    caption: 'Attendance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'class_date'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a6041cdf30fc43938a95e64460fd2e60'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'feature'
                            value: 'note_extraction'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a612b1de9796475fb2e241002a0af145'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a62c730eb6844b8ab69371c8262b0383'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a66c71f9ebb94628a589c3136bfdfdde'
                        key: {
                            sys_ui_section: {
                                id: 'b13a2f086aea44c8ac384747b4d833ce'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    caption: 'Rejected line'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'batch'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a6ac240777c24cffb58120397791ac09'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_opened_7d'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6d80350146145a88f18baea2ca2cc6e'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_level'
                            position: '5'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'a715dfe2289b40ba91b63e624bf22a86'
                        key: {
                            name: 'x_2252533_gabay_referral'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a72fc8637b4740ebb63bbe0f41ae04ba'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a7caf6265b09420d98eb39231e5dd93d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_decision'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a809d32ebafc442a84a3004a27e45764'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'term'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'a811e00b30e04c39ba35cd8a24af775e'
                        key: {
                            sys_ui_form: {
                                id: '7f8a9deb48674ce4a8c2e7fe288b189b'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a87108c0a878434695be0035da98978d'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a88aed0aab644715a3068abea922ffe5'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_comment'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a8c506b2eadb45bcbb15123c595a4e81'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'visibility'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a91cdfd80d5e4afc9485819f30077b5d'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'decided_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9424dde21f1447f800d946ecbd3a2f8'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'section'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a962b09aff9447d0a16912bf8e36713f'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'a96e6565cc4549aa89d847fa2a71d140'
                        key: {
                            name: 'x_2252533_gabay_student'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a99bede806e24f879a0280bf3980c988'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a99fe6a1c1854bb3826fd5736dd25c2b'
                        key: {
                            sys_security_acl: '8b76d6a397974bdc9564832fc9d22131'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa4a6d3fd7b5427982ba55af44cf6ec3'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'course_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aa6ed88888ef49548a0f7d9ccc18df86'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'user_action'
                            value: 'edited'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aab859137d8e4d75bc1a282fb91675f4'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'gabay_line'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab29c16abbf84e328bfbbd044a7dee0e'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_level'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab82fe49f2184e599ef4f0b026d5c1e4'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'students_updated'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'abb1f0f0106743eead81b66f85bc541b'
                        key: {
                            sys_security_acl: '2e63e0d5f03b46d2bdecc4336be2b9af'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'abdfa8e965414f12a0b6d20e2bd1d0b1'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'eligibility'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac3bfb0effae48429f7eab947aa0cef7'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'outcome_no_show'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ac50a8b6736141708517e93705a212e9'
                        key: {
                            sys_security_acl: '322bb4defb2045bdb0a08382d94f808d'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac512147e278471594e29d860c86203c'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ac6cc4359de44821bc3ce9d8bd1a866a'
                        key: {
                            sys_security_acl: '7a0a405dd6b147d2b4f2cff704469f31'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac8352ed041a423982e9cf59e555fa64'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'enrollment_ref'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'acc0201f105047b48bcd5dee352578e9'
                        key: {
                            sys_security_acl: 'aa29641b73d446cbaffe47e70465a657'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'acc988a089e047f890dc9be12a146f82'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_status'
                            value: 'generated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ad09318e2f874a00adc8999f0b1e0163'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'counselor'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af2386f84f0e409db7502a513a481f2c'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'afbafb9d769f4e69b8b4eba2110ff99b'
                        key: {
                            sys_security_acl: '5e7e297dcbdb4fb79eb4cd7ff0893c77'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'afc30f4fbb4744a79e9ffb9ffc8c22ef'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'afeb4e450029472f86f00ffcdd653cb7'
                        key: {
                            name: 'x_2252533_gabay.admin'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b020c666d4504c318318ec9a6e7ca83c'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'submitted_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b07b85033a6f4e9c801e2bf330b11256'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b0db83f312314840bb6003afa5e400c5'
                        key: {
                            sys_security_acl: 'f2fd303df4304774a5891b7c4fcaacc4'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'b1063dc0f84f4e3ca42d181cb90a8c70'
                        key: {
                            map: '6262b93a79cc488cb027c2b951296439'
                            target_field: 'section'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'b13a2f086aea44c8ac384747b4d833ce'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            caption: 'Rejected line'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b21ea9f4d27749d2a1ac77fafed8723a'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assessment_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b228aa3dc98d48fe8a7972744cfdad70'
                        key: {
                            sys_security_acl: 'c16074c46a4e45b8bb4ceb64569c316d'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b23dc4e0252a463d9708505fe48db556'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_needs_info'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b251fd0d5a4241b6832d4d31952c06f8'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_decision'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b314d08ff468460a8e5faca0dccc9b4e'
                        key: {
                            sys_security_acl: '1dfb93e083094b11b0e73627b6565207'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b33b3f8100de4c99ae5471e6c12523be'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b34a4ed9f159462b81ba52806f6b478d'
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'from_snapshots'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b3a83aa413c94d85b6e15a6fad41b99a'
                        key: {
                            sys_security_acl: '67e93a95683040ad8bcb181fa91d8f09'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b3cead27410c40b89a362884685c0d3a'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b43ced136bbd49b29989ff7a068b9ec4'
                        key: {
                            sys_security_acl: '6d3bdffafd1c46b9bbbfdc6fbca5ff7d'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'b441b9fc568849298133af6bb035a934'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b46ab17168b6482fb4905593334a1b61'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b481ce402ea846ae8184efdbd42b363c'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'ai_consent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b4badb1bab094417a6dc01579fd90ec7'
                        key: {
                            sys_security_acl: 'fda9d3483b3748a88812cd6e49016698'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b4f71b292a6c4d6f98ab645f66b99f78'
                        key: {
                            sys_security_acl: '471382428e7a4dd0b8cf200177b47506'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b51341248f964792a62575ad9be861e1'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '29'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b51acfdfa0284d1fb1af4de6f3963260'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'b5b26904f09d4aa7b1f92374b004a847'
                        key: {
                            question: {
                                id: '0ac8ef31d02a4246b67a828a479bdd81'
                                key: {
                                    cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                                    variable_set: 'NULL'
                                    name: 'help_topic'
                                }
                            }
                            value: 'wellbeing'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b62089186dec473e8443b2ec5e91135e'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'outcome_declined'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b6307ae7aec84aa9a16a9a981216b0b0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_status'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b63f0779dc7d461f91e6db4e3a7cb2a9'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b6d3b1fbf9fe43668f48c602a1bd451a'
                        key: {
                            sys_security_acl: 'e8658cfb82c541ea939d01ea9f8c2c26'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b6e8c55d1e96457aa932438a68e665f2'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_lock_token'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'b7099dfe351c4c03a77717396e4b5958'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b709bb3ebb1c41f3afc301f6c115feee'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'computed_on'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b726cb95f2b94f4ea1e801a8e1ed500b'
                        deleted: false
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b76d74a99ae84b81b69a6c7a97e7e3e2'
                        key: {
                            sys_security_acl: '8137270251c845258348a5a0418da346'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b77ec3ccc16c40b3b7e98bb0923fff69'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'term'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b7954ace14614ac689d707a83600549f'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b7aba98f116d4bdf888caed6f33faa55'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'median_review_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b7f61e9350dd4d9aa70b1dd9901b2743'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'median_review_days_all'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b80506eefc2b4afeb23a087c6ac49682'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
                            value: 'note_extraction'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b817041fccc34e3da5e3255a7c650d7a'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'term'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'b81fd0f988fd4a108d468955670bb3e3'
                        key: {
                            sys_ui_action: 'ae61536929b444e68594cac725ee22d9'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b83fcb26ff0d4d258a7875bcff12ed55'
                        key: {
                            sys_security_acl: '7b04c2d841644497949658ee3c52bf35'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b844219657cd4691a57f33b4ca4b1eaa'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b84d64de9b3b4cc1a44cda86355fb73a'
                        key: {
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'b8dc4aaa2a8a4e1b9ef7ee766efc5aca'
                        key: {
                            dashboard: '6414e4b77fb048579ed2548193f36abd'
                            user: 'NULL'
                            group: 'NULL'
                            role: 'afeb4e450029472f86f00ffcdd653cb7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b8f20d80db714cff865df020f45cba2d'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'outcome_declined'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b8f48d02ff7f4d1cbbac453e06b7b29a'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'gabay_batch'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b902985e8c86428b8e78a3f2f5fb0542'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9092692129c4af4b15a8c4c9939eb53'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b957c5f4c48b4d05b4a5c4d5bfb515da'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'enrollment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b9b109692b114870b4770d20d2b0f2dc'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'concern_category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9b8a983cd3d4aac83cd43acd678c744'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'student_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b9bed3f134c741dd8bb887a29fc4d082'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9e6a320060a47b787b506cc299cc096'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9ffb28fd8d847e58fae517c097e0be5'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_medium'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ba0f301e7eaf403085136012dddad800'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'line'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'ba4ce9c04d2743afb24a1dbeb28263a1'
                        key: {
                            map: 'd3b2e8c7feef4e529cae2314b673c4a8'
                            target_field: 'enrollment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ba9022a7e6b3449aa63d07b136436763'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'student'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'baf08af2aba3424facbcd953b9eacb23'
                        key: {
                            name: 'x_2252533_gabay.student'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bb3bd5408edd44ac9efd7e3ad225a3c0'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bb4ec23be4c74c07a618a4c09da74b1f'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'latency_ms'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bb6c8c03f5924cf5b61580fadf109ae5'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'adviser'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'bbcaa28e47f94ef98d6cc1708b38fda4'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bbcb377e2c1a440b8e47f4c4205c0772'
                        key: {
                            sys_security_acl: '8d709631c30141279a663928eb2354a8'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bbf3d823bc0940c4b47d90f0abfe3569'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismissal_reason'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc43c4381ce44945885e6b53ff55faf8'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'students_created'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc48419faffb434abb697997aa2ce9cc'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'method'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc79ffa2d4034c8e84c60c2048dda693'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'student_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bc9a084c49cb4f0c869b331b47a8fbae'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'office'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bcbd78c015ff4a70ab500586b69fc6b1'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bd5d6911192f478ebfbfd323ca834de4'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bd6837af1cde4934aba0ffa817831775'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bd83813b1e294352be0914a7eba6cd05'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_decision'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'be2a5661c053498b9db302c32666ca38'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'final_note'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'be40343a03554445beb75114ae3f855c'
                        key: {
                            dashboard: '0a7a0bf273824e769119f807e0e17599'
                            user: 'NULL'
                            group: 'NULL'
                            role: 'afeb4e450029472f86f00ffcdd653cb7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be4131f8b4bb46ca974a621fabacf714'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'submitted'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'be564d3cea88400a962f2e16240afa3a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bee9e34613e7436fb567e55a1d0e65a6'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'referrals_overdue'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'bf1c79d9f8444eb3b0d6c19e97819b5d'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bf4de534f5384d6dabd9b596bc55d0cc'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'contact'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bf6f6ac55983446396f88fd3e55f76f9'
                        key: {
                            sys_security_acl: '58f5bf1e0f014232a144c65180809c41'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bf755eeb7d4949ca9aeb5ec9570571f6'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bf8826ade7c9480ba353405d677a4dcd'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_updated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bf91efc9e91d4f0a8998ab76c4e50725'
                        key: {
                            sys_security_acl: '677cf63993304f8d9e837307b680e83d'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bf9ecc08f07d43669cf3c0cb7d116d15'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'declining'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bfcd5e33406e4fd6a98db7f8f68fc11a'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'upload_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bffdca4b85394b35bf374883c9c68d93'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: 'c0006959405d4d1f92b44fdb13b4d94e'
                        key: {
                            dashboard: '78329dbbfdfc485d8a4fef2d8c1b18af'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c012c4758241487198325378701d7eb5'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c04b6d4ea83849fb9fa75c9a3efda9f8'
                        key: {
                            sys_security_acl: 'f36c14bdcce04621887ee62596ecaf4a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c0d71188bf68453eb1912115bebb38e3'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'not_scored'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c0f98339dee641b5b56c0c2fb258f41a'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'contact'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c12864744250409892b24b55e861a80c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_status'
                            position: '9'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'c149c35d8c0d4168a63fc7fdd29b17e9'
                        key: {
                            question: {
                                id: '0ac8ef31d02a4246b67a828a479bdd81'
                                key: {
                                    cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                                    variable_set: 'NULL'
                                    name: 'help_topic'
                                }
                            }
                            value: 'finances'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c1a55a52d4c84b8c8ebf9697d6a59257'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c1aee3774fae49e989fc1f9f7804acf4'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c1b88b6c9d9d44c4b43c89044d436a2b'
                        key: {
                            sys_security_acl: 'ab4c00b46c4e425ebab23e3954615e8e'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c2026faa983741089ea0dd8b9069468b'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'program'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c203ade72b264081bcc8e9a14a25b19e'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'concern_category'
                            value: 'coursework'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c205eeb30d4542ffb347533b16dcece0'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'referrals_overdue'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c235b83d9e64418a848a26fbfa6ba933'
                        key: {
                            sys_security_acl: 'e8233d3fc7394784a23f75aff741e54b'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c259d2815d6b4047b05e43cfc9b50c05'
                        key: {
                            sys_ui_section: {
                                id: 'b13a2f086aea44c8ac384747b4d833ce'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    caption: 'Rejected line'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'student_id'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c273b7b85bc34aefbeeb54c1561b4bde'
                        key: {
                            sys_security_acl: '057e68d367394c418594c1f65304d109'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c2744e5a1b9e4879be8ffb4b864e1729'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_comment'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c28862e54ad0456483495b541c74b0e0'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'indicator'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c2bb546795ce444da1cd8057d10fafb7'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'feature'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c2dfb0d42ab846f5b0ef5abdefa7916e'
                        key: {
                            sys_security_acl: '0969eca6b8d748a2bb8793ee5f5eaa62'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c2e84b65af6140649fa00e0b2b152d3d'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'gabay_error'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c3a2ac4a2422410ebbc836c1907ba4cf'
                        key: {
                            sys_security_acl: '5e7e297dcbdb4fb79eb4cd7ff0893c77'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'c4013d5520784526bb14d1557a875e9a'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c40366896c034d7a83da46d07717ea0f'
                        key: {
                            sys_security_acl: '5ced7e31701844e491a6eb09b992ebf3'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'c407b154f9f54f11be9a13a54e3a6c3d'
                        key: {
                            map: 'd3b2e8c7feef4e529cae2314b673c4a8'
                            target_field: 'class_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c4783a1fb6c94a93bb80e0f3f4d05d3d'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'upload_type'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c48aaf1bac6a4ea0a3d99e04c36b53ab'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c502267f8cfe42b392cd621327ec3b1d'
                        key: {
                            sys_security_acl: '7d37f465aee74c5f9940a41ec12ed123'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c515c9894277498fa32c256fb496ac8f'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_draft_note'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'c53b2999729242b7ae501cc2d26d421d'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            caption: 'Risk Rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c54b61517a71469b8657d1a2a9335c07'
                        key: {
                            sys_security_acl: 'a40279cae5794f63b5bc4ffdac0634a7'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c556e051274641c694cd2c8e099b4641'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'concern_category'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c56688a3f5e446eaa5b30d5773723208'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'import_set'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c58daa37999f419f879389b4e1457afd'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c5f923f4b49c4a39b60e956aa2f0424b'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'term'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c6366fa78952486d83ba3295b08647cc'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6f0de13a6474634833c299639acea48'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'is_latest'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c6f3f33999c6474596a4ef81cb82d0a2'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'import_set'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'c70c312132b549ecb6b0bf8826a94f00'
                        key: {
                            map: 'd3b2e8c7feef4e529cae2314b673c4a8'
                            target_field: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c763a3e017b547189211d0efa5aae62c'
                        key: {
                            sys_security_acl: 'da1ba758051b4646b66e124578c1c8f6'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c7a7384e9e5643bdb7b53bf29deced13'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_status'
                            value: 'processing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'c7c14a7225ec485f93e6cd93500e88b4'
                        key: {
                            question: {
                                id: '8c4b0314650e447293b359b9b24ba772'
                                key: {
                                    cat_item: 'b0f4008898c9478c86b6111480db5a0c'
                                    variable_set: 'NULL'
                                    name: 'concern_topic'
                                }
                            }
                            value: 'finances'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8614851fb484a43a618388adbde7690'
                        key: {
                            sys_security_acl: 'a0a877cdba8c45f9b7ad3aac01856d95'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c888fa6bfa0542dfb9278f5bbf5ea3e8'
                        key: {
                            sys_security_acl: 'dab4c1863d924e5fba41829cdafa210f'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8d0042180b947319e9f9f9b3d7de1e7'
                        key: {
                            sys_security_acl: 'f170791515d6494aa4a8677762b0f95d'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c90a899e81984d5a98a9e4b5f74c61ed'
                        deleted: false
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_recommendations'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c93b13d6155f41778d08333d1cb11487'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'upload_type'
                            value: 'roster'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c9475f98a7ae41d7afb9231dd76d18d6'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'concern_category'
                            value: 'finances'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c98b3fc7b56b4c74bdfda801ffe89e0e'
                        key: {
                            sys_security_acl: '467d21cc512a48309340d33c3565e37a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c9eb70fa5e7448f2b40c2bdbaa5c7572'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c9f2bad6d5b34a07a3c158f6147ea260'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'student_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ca4e3fa4edb7407682e7e0e64e0a0c20'
                        key: {
                            sys_ui_section: {
                                id: '2f5c6164341648ababf8a5e351ce58f0'
                                key: {
                                    name: 'x_2252533_gabay_attendance'
                                    caption: 'Attendance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'enrollment'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'cb02ea939ac148d3abf1b85d1b1a2127'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb0aec362e3347728333bf9703b3f08a'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'submitted'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb1b0c4f941a414d84f3b6fc5f4f1a1d'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cbbd4f9a37454785aaf3e618d7de4489'
                        key: {
                            sys_security_acl: '0cd4808cd2534bc6b6a9b04122bcb4a1'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cbcad02caa57425692a27cac35753e6b'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cbcb55f34bfc445a816bdabcda1d357d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_on'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'cbd524ad0c4f4fed9056873bf4cd4c26'
                        key: {
                            map: '6262b93a79cc488cb027c2b951296439'
                            target_field: 'term'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cbd9c19ea6d84ee68f7ffffc9de814ef'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cbd9de924b704b289c13440ead28c477'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'risk_low'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc2b3e9e926441a79424cf6cf3fcf107'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'adviser_decision'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ccaca395b4fb4d33bb8ce2fa52580124'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_recommendations'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ccbca50c39d64274ab77690bf4c71580'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'gabay_batch'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cd292db991ed46db95c5500fcf2a9d09'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cd663011a67548aa9ebf9772458f57b6'
                        key: {
                            sys_security_acl: '03129c92da1642ad878114f2a07e4d76'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cda6b0c901e0435da5557c24c54a2d4d'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'program'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'cda791ad166847c3a1671907c7cd2cee'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cdbdb593baad40e39272543a23bd051a'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'cdc5cd04d21649f5a6f9065b016c20c2'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'operator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cdff17c575104b89852380fd95259f63'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_summary'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ce202177bec941dfb81ee8ced069111c'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ce2f89b6897e4f94be7b7dac4e39a30d'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'student'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ce5b6514f68945c990f0de960bc1e80c'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'due_date'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ce8f75e07f5f4434be9ceeaa645e8822'
                        key: {
                            sys_security_acl: '8f8af49b10bd4343a5800c0792b3655c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cec72c9e1bf642248c5fef1467fdd4b9'
                        key: {
                            sys_security_acl: 'bce5daa0b0b14947ad07391e2e9c16c4'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ced98828e3134cfb9b670997c021dce6'
                        key: {
                            sys_security_acl: '42b29621dddc4080972f438e40114a70'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cf04a5d7264d4201b3e447a4307bd7d7'
                        key: {
                            sys_security_acl: 'f170791515d6494aa4a8677762b0f95d'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cf372828cd55453d9878f8cfe44afde9'
                        key: {
                            sys_security_acl: '8f8b68c5613346c195b09c02ce2b806b'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cfc3f81d56ed4caf9af1e82cdbc3518a'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_level'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd023675156bb4169afcc5303878da4a2'
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'stat_date'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd032787c2cf8447bae97e2fb4c625bdf'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_open'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd0676e88e0ab4254856585ceff27c521'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_draft_note'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd172499195214f9684f210deb768b6af'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'rows_created'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd17ed267216c4536817b77bafdc91656'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'status'
                            value: 'success'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'd1ae924ce57043a0b548a786396e15cd'
                        key: {
                            map: '6262b93a79cc488cb027c2b951296439'
                            target_field: 'student'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1cb9a0eb3114c769a818f27606e5dbb'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'at_risk_case'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd1d1ff02a9bf4434bb8be00045255f3e'
                        key: {
                            sys_security_acl: 'd227173f2ff94e408376286f231f3662'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            caption: 'Upload'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd23a4bb4fdf1428293593f71fae97c2c'
                        key: {
                            sys_security_acl: '8540cd36e94a442c8b83339f1ff25d87'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd2bcde0f9f5f48ceba5d81d01b51fb9e'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'program'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd3028ac0fef944ffbe2e10fbbe32160e'
                        key: {
                            sys_security_acl: '54d1c00b9d474db5a61d93e02544099b'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd307eb39f6d74a808c7022a9793b4761'
                        key: {
                            sys_security_acl: '8928aa83212f4f589f97340f29aa530c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd39d27b1c55c43748234aa3bbef2abf7'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd412762a9dcc4933bdd0797993c6a0a3'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd459931de74642a88794f0c5f93ddead'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd48f3245e82d4a7aa2f3573b0878280c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'latest_snapshot'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd4d6f14a622844e5b075d8962ddbdbe7'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'student'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'd4d8fa6a18804b8a92b3ded217e66a86'
                        key: {
                            category: 'x_2252533_gabay_referral'
                            prefix: 'GRF'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd4fb9716caad405aaa0659a4f7f0b791'
                        key: {
                            sys_security_acl: '0d0fca12adea40339c18b779f5839c94'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd52519a67e7245aa9784caab8dc39908'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'd5611a9d18c742dc98fb5238cf84e794'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd57a2b0c52144d3aa778c04016b76342'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'last_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd61a5b36a597458c91795d21e1f29835'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome_ongoing'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd6437d447b4d416583ac7128e442eef1'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd68ee18e0a834d46ae14a7879c4db09d'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'referrals_open'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'd6df5afcc489465c826892cbbd5d3751'
                        key: {
                            map: '6262b93a79cc488cb027c2b951296439'
                            target_field: 'course_code'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd6fe7f81ce094198aa8d0ef8e7b1051c'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'dismissal_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd74df4d7227a41069a6a46a2fc2fa86c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_summary'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd7cad95b54b74f5095a975ddd70d33a2'
                        key: {
                            sys_security_acl: '2c4fe6f7bbe5468c85af56f1da232bff'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd7f010a316204f2a95904d3372c7875e'
                        key: {
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd7fda460413245cf9fccb2c268011186'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'rows_unchanged'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd806966cfbd44703adcdd6977f78df01'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_summary'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd84233ee50074feb97444a5e70ea6eac'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'd872e6e92345491ab6a0be41484b0f23'
                        key: {
                            logical_table_name: 'x_2252533_gabay_ai_prompt'
                            col_name_string: 'feature,version'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd8a556c594aa4752a889d783a7e952cc'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd8b7199f7a7e4935a1f6f4a2aeb91671'
                        key: {
                            sys_security_acl: 'd0dd3f33140c445fa7aaae244d4492b9'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd8e92b1924fb46d5b0f1ea19bf26f60d'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_level'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd900560bc8564d8b9e3bb76aecc4d0c0'
                        key: {
                            sys_security_acl: 'd1188fe62daa4b2ab6e04fe10d39df8c'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd912b4a4f6914afca660d8764d43164a'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'import_set'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd9281d3014b24f06aa97e6695858fbac'
                        key: {
                            sys_ui_section: {
                                id: '7f26771bfe7d49fda8aa4ad9bc035949'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Referrals'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd9536cd4708c43c9aa607896737a0e00'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd990ec6eb39847c4bef208daf36499a2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd992ca3af8f648f18cef05e8a815324e'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9d4c939d51148519358125e3e52fdea'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'assessment_type'
                            value: 'activity'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd9fffa9eeb6a46138307a95be1787da6'
                        key: {
                            list_id: {
                                id: '97805d0854104878a5ddd4ae4d25c33a'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'da0c8b515fa249c99ee4c9a19d6e0c33'
                        key: {
                            sys_security_acl: '7e55b5e84e3c46bd8bae3bbbaca4cb66'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da30878e6d654e3eb14e11f13bea3f1b'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'prompt_version'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'da74474002614486837bd54a5344e5b2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'due_date'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'dacc97dc36bc4bf1a088bb65ba2de6ce'
                        key: {
                            sys_ui_form: {
                                id: 'd5611a9d18c742dc98fb5238cf84e794'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'db1235dd47984354a350425ee1599dab'
                        key: {
                            sys_security_acl: '7e10d3b28a914724b65b51f8a4337c2c'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db1a07c8fddf4de5af186b0eb79486dc'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'title'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db3e0a8c51624a13bf5ed7228007db24'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db43fa6e8e624164be41bad44c0f20d4'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'avg_score_pct'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'db582729b93c4057a79758668cae3c95'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            caption: 'Program Stats'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db6c56ccf04345bbbbe682f664b54272'
                        key: {
                            sys_ui_section: {
                                id: 'b13a2f086aea44c8ac384747b4d833ce'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    caption: 'Rejected line'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'raw'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dbae041295494514bd9023f93a1db78e'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dc0678a738e94825b278fefd422f55a6'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_level'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc658dbbd2ec459a82ed4c39bf57211e'
                        key: {
                            sys_ui_section: {
                                id: 'e8a7937520b34e079542daca26c30dcf'
                                key: {
                                    name: 'x_2252533_gabay_enrollment'
                                    caption: 'Enrollment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'student'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dcb2a4a8f64a406fa243b540022f903b'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'trend'
                            value: 'improving'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dcf27073560e45d98497767ac2b73dd6'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'dd5d27bb79c2484c94733f280dd4873f'
                        key: {
                            sys_ui_form: {
                                id: 'de011284e3304476ae556c11b24f94a5'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'ddce3a834df3475989d1354f62d2c787'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ddd2c31f7d5a4490b883936af048c72b'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'system_prompt'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'de011284e3304476ae556c11b24f94a5'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de28e6943cf546328b81fe7f2b60fb98'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de7408c120374e0fb7f07410fc7ec98d'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_opened_7d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'de8f7233f4ea4dd5af6f0f372af6bdfd'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_status'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'deb0334ca39b48889f178a48457bf25a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'deb7ff5309e94811820cad7406ae3775'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome'
                            value: 'declined'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'defb7fd99e794d6fb09191b942d64d72'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'defc3f1bcbea4cf5a50432bfeae69de5'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'student_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df12562652bb405f944883d7af675af7'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'author'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'df1e1fafc56f4745b284cd129d921619'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_status'
                            value: 'error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df5bc8b509e6411389932582016179b5'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df5e86d685c44f0c9d2130cb895ab796'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'risk_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df627e0404a04362aece7a216cf7113c'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'term'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'df751f72833d47c5b6637e9cff3664e2'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cases_opened_7d'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e02e58918e034ba6aff332159996881e'
                        key: {
                            name: 'x_2252533_gabay.counselor'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'e04a2bb44efb4d3db0f574d54e6481df'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            caption: 'Case'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e09c4117c0c2437f96e1e071c9802376'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'instructor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e0a2ab52983948a097f9a0f325c05327'
                        key: {
                            sys_security_acl: 'f1adda1213b840c19360bce006bec868'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0b6380928344bddad228ed63966557b'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'program'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0c956c82a2e473c9e7f99787acf8fda'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'section'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: 'e0daacca0f094f39a6e5eb7d8bb48a91'
                        key: {
                            id: 'x_2252533_gabay_support_plan'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e0df5e035afe4e8f8e43eecfdf90379d'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_status'
                            value: 'fallback'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e12a4ff23de1470f83dc4d9d3cdf4f78'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'max_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e130540fff654deaa087aceae997f177'
                        deleted: false
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'selected_service'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e1351a619bdf4837b24f8d1db4189e4a'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e1425f4d579f438387a7fc3d49cce832'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'risk_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e15d7b02831d44d49618ba2ac88136f9'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'stat_date'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e162b97ca17c46439076d44515942866'
                        key: {
                            sys_security_acl: '196479bfc9c0440181faa34787d51450'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'e187d7f9e5b24da082bc91d99dfa5149'
                        key: {
                            sys_ui_form: {
                                id: '446e0366bd89405fb9c0ee4f6f6fbcbc'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e3201eead6c84d7b97e7ba36c223164e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e37909169cf34695b2130bd2db46ee7c'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e3abddfc64b646ef99d17657ad00ff21'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'batch'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e3bb272b8ac24cf09c3b77b3b31f5edb'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'risk_level'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e40506e39f554e3d87bfb4724e6a4181'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e414198115954d9493fda315976c10ee'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'extracted_concerns'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e42cb4f529cc4a17911d217c27e259a6'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'risk_high'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e43721e0265a466ba2a1ef529dbcc738'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e45bf1f4fa1945c6a26371ec8643956e'
                        key: {
                            sys_security_acl: 'f32c10d310a74a8fa93e4b24a0a1285f'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e48ac60fcaf34dff9a2c0420a3202b3c'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e4937ceaff6448628279dd9b56271fc7'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_dismissed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e4bfc3cd7ef3428ba7551657e3c892cc'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e50a0df502b4411b9397a9b3e09f66be'
                        key: {
                            sys_security_acl: '7a019432d0ff4f13b98c6367f6ee00bc'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e5307b1373ee41ac8d9a20590184908b'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'status'
                            value: 'fallback'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e570ab7a15014b189163acc370eeffe5'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'max_score'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e5b64cf5c6ee4552ab1c3a49865fe065'
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'extracted_actions'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e5dbc4d6cae04931ac8516667022c4d5'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e5f0468c37eb478f9dd9045b2ebb8833'
                        key: {
                            sys_security_acl: '88c10c57fa5a4aa49108426beb5fa5f1'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e611c0e0c6b94f8793718a4409cddc9f'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'student'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e6159ebc0dee4dcbb9d4c58380852ad8'
                        key: {
                            sys_security_acl: '471382428e7a4dd0b8cf200177b47506'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e62acfbd3cdf4fa69a37750ec745bd2b'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e63e244cf72a45eea34ea1e0a3e18abf'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'redacted_input'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e65c611097114ff6baba324b226c59c7'
                        key: {
                            sys_ui_section: {
                                id: 'c53b2999729242b7ae501cc2d26d421d'
                                key: {
                                    name: 'x_2252533_gabay_risk_rule'
                                    caption: 'Risk Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e69969186c4e41bcb72ddef4949aa76d'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'assessment_type'
                            value: 'quiz'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6c7bd252e1d4b6e85213066b7a78d44'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cases_confirmed'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e7057957396641d1a0696263083715ae'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'risk_level'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e72bcb948b4a46ab899542bb79ca2ac4'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'service'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7cc3f06c5bb4c1480330dee937c69aa'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'gabay_error'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e7d0406552e74f2f82b301967a4a7303'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'class_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e7e1ff6318704565ab32ac419c710005'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e8288a45438742c5bd96411feb7ca174'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e845ee13dc9b4072a8ab49800ad57281'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e881eda74aaf41048b1d750d3d3a4cfa'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e88c4fea26144f0cb5077d948e2e1829'
                        key: {
                            sys_security_acl: '88ff238b8b1e44b790a192fb9e474e02'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e89381d0581442b596938ba22a4ddf07'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_awaiting_review'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'e8a7937520b34e079542daca26c30dcf'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            caption: 'Enrollment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e8bdf23068b14ce1a8859d33e73c62d2'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'trend'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e8f788c40e7b418b9e05d405be1ca33d'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'rows_total'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e95e74740c924480ba9dc2f5703187df'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'visibility'
                            value: 'adviser_only'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e9d79b2690224542851ef4428d822571'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'indicator'
                            value: 'trend'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e9d7fd7f0cb74265aa75f24f355c525d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_score'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e9dab4842da840a3b7cd162e26c3a2d0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e9f79831241f4344bdc591bbc37915a5'
                        key: {
                            sys_security_acl: '2f8aa6d8eb914a48944f2a57da290d16'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'eac0ed6c88484d48af5e485b2ab0cc4b'
                        key: {
                            sys_security_acl: 'b6d22596d92b4590aad08d899d5eb51d'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eada2e57795048b7b3c9984a669082d2'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_awaiting_review'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb293c4ac1cf46dfa75862d15cb216bb'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'outcome_resolved'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb34adeb8be7485a854dd96b86074475'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eb3813dbf4544c019a8f742273135e92'
                        key: {
                            sys_ui_section: {
                                id: '76f307c58c2b4247abed9b2e04d0e78c'
                                key: {
                                    name: 'x_2252533_gabay_student'
                                    caption: 'Student'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'latest_snapshot'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'eba2df74d4eb46f4af3988fa7cdb2477'
                        key: {
                            sys_security_acl: '4073ca382c334cec9c857662ae634323'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ebb93f0333bb4a659ab9e93d402699e8'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'feature'
                            value: 'referral_note'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ebc41958e07547d29fcba4aa779666dd'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '1739f688afe6455ba5bbea32084c07b6'
                                key: {
                                    name: 'x_2252533_gabay_case_note'
                                    caption: 'Case Note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'note'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ebf1e412abef4fd2b24447df5f61edf8'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'students_created'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec3a541c80f04446a7dcb3d2474ab97c'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'section'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ec3b97e90f8444ed8362098cbfbaf066'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'operator'
                            value: 'gte'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec7239419f084419a61e6984e7759b0a'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'enrollment'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec79bddd2de246dfbc102ba059f5f506'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'final_note'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'ec9a9f54760a436cafb9563599398de4'
                        key: {
                            question: {
                                id: '0ac8ef31d02a4246b67a828a479bdd81'
                                key: {
                                    cat_item: '9798d416e9f84c578d103dcbbf1f9fcd'
                                    variable_set: 'NULL'
                                    name: 'help_topic'
                                }
                            }
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'eca8e509cfb54e3082c4e69b4101d036'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'feature'
                            value: 'case_summary'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ecb84c535cfc4f9ba76f577fdb79e5fa'
                        key: {
                            sys_ui_section: {
                                id: 'b13a2f086aea44c8ac384747b4d833ce'
                                key: {
                                    name: 'x_2252533_gabay_upload_error'
                                    caption: 'Rejected line'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'line'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed195c8dd31e4dcab541953a13980e2a'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'request_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ed2db1dcc72646ed8388faa9ba3ad851'
                        key: {
                            sys_ui_section: {
                                id: 'db582729b93c4057a79758668cae3c95'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Program Stats'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'program'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ed7fd36fb9f44b7f8238dbadad5939d5'
                        key: {
                            sys_security_acl: 'bce5daa0b0b14947ad07391e2e9c16c4'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed9d7fc0e58e44dcac0c8f6af9510d47'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edcb70a58561465daa71ce13a14556b3'
                        key: {
                            list_id: {
                                id: '619591f530e7407b95ba256bdea7d526'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ede3cb9f388f494093c5764a670c2f70'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_on'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'edf8c3da76bc4a7b9cb3ce480fa2c274'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'system_prompt'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ee4ea4e526304fb488a43be8142bea35'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'operator'
                            value: 'lt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ee4f69aa227e4efebb4d8ab5688bffe3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ee7224fd92624e11b9bfab2cac0dbe6c'
                        key: {
                            sys_security_acl: '9885f015677a4c03bdd69bfdc6cbb6df'
                            sys_user_role: {
                                id: '89255b88f1484538891086a538da1c5a'
                                key: {
                                    name: 'x_2252533_gabay.faculty'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                        key: {
                            name: 'x_2252533_gabay.adviser'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eeba5ccd7eb34daea905fb55c1089967'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'message'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'eebdbe00b93a4b1da8f8e55242ec87bb'
                        key: {
                            dashboard: '6414e4b77fb048579ed2548193f36abd'
                            dashboard_tab: '79644be43ab34a95b72b734b6b310ef4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eee2f37d522f4f63a8f157261923c91d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adviser_decision'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eeec6cf4e61b4fe8a1bcc18dd6af4cf1'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ef4b4da9dd9a4ddf8f816e2b51d026ff'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'risk_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ef539205a749495493eddd8b67d5c3d4'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'selected_service'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ef699f9d278a444385a3419fad007091'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'extracted_concerns'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ef7c766ce93b45e2b19d7f88e5e2950c'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ef859d1abae24d65a2fc59925ecdd064'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'student'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'efb6e483dcfc476ba7250af685115d6c'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'indicator'
                            value: 'missed_submissions'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'efb758a676e247678c7b3409c7ba5a55'
                        key: {
                            sys_ui_section: {
                                id: '026a7e8cacaa47b0bf5bafa643932a8c'
                                key: {
                                    name: 'x_2252533_gabay_ai_log'
                                    caption: 'AI Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'model'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f06f378097f744ab962cb8ce14d73290'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f086e027fd554408a12670a417c86f72'
                        key: {
                            sys_security_acl: '58b9f3d316bd48758ce15b4122877832'
                            sys_user_role: {
                                id: 'e02e58918e034ba6aff332159996881e'
                                key: {
                                    name: 'x_2252533_gabay.counselor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f09bb0251c7b4800ac36b7ceaacebea8'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f12b29423e264ae6a42a6f4bd378816f'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'output'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f15c38bc5c374ac089574f4582fa00cd'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f169a06f872c4e70a4567766cbf7ce16'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f186b63578e149c8830b085130d1de48'
                        key: {
                            sys_security_acl: '908307d79b04430887ad5f70be31adaf'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f1a2538ac039433fa3203e4925e4660b'
                        key: {
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'feature'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f28ea60437414cc1a5513ba90342f041'
                        key: {
                            sys_security_acl: '0b7f03b0469341158a65e7d2dd580721'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f29849c27d8c403384500ba051a6f4e8'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'triggered_rules'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f2a96e0da5f94391a676f3574f9ca86f'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'version'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f2bb148bc5b44885a1c700b604431d25'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f2c6aece28714a1fab69e6f2ea412596'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'user_action'
                            value: 'regenerated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f2d37ee79d5b446182823121bd52c777'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'contact'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f31193c7474c4e74a9472f0c658fb8d3'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f369044eef194f4f961777febfef1169'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f39420d61dab42e4b9da7aaa7a7018b6'
                        key: {
                            sys_ui_section: {
                                id: '2237dcfe094b46e9b29bfc8f8bbde87e'
                                key: {
                                    name: 'x_2252533_gabay_support_svc'
                                    caption: 'Support Service'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f3f51e2470334e8c9916b99a3104ad7d'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_lock_token'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f3f771a924564ce99f8c8b27c36ac293'
                        key: {
                            sys_security_acl: '9885f015677a4c03bdd69bfdc6cbb6df'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f41ebdffd2104c7b8cec5c513e96fe01'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f4850e8720764b6ba332d36a982b7379'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'outcome_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4cf090f644c44d5a3768c84f39963f5'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'concern_category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f50e8998d0f74354bd40e18f78611865'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'median_review_days'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f533bfff92e049dfa01f01ac4bd52410'
                        key: {
                            sys_ui_section: {
                                id: '801410adae6c4515aab432602ba9c052'
                                key: {
                                    name: 'x_2252533_gabay_ai_prompt'
                                    caption: 'AI Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'system_prompt'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f5379e9396524002aeea2982c6861380'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'sent_on'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'f5ab17166cdd4516b2ecd28248c52a3d'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f5cf3fb27ffd468fba760632161e867b'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'latency_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f646638634c5451c8362a92df42182d3'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'due_date'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f6804534e4d24c5e94c80e8b90336df5'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'risk_high'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f6a581984cd5413bb71e9e6ba699d9e4'
                        key: {
                            sys_security_acl: 'e62286b431514c3aa236cc7b753ab0de'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f6c598d444514a2981c073bee3ebc631'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'message'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f6c7666e5d1a473094f6e35a5c2de77d'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f6d1431f86694dc9a86869f3aa5e8c13'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'batch'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f6e266f6abae4e9baaf65765c8064524'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'finished_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f72ee0b4759b41e3ab2ca36c8585c73b'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'max_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f73ae5b6dab149b5b4a2eb7352331709'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f74a327078854495b616eaecdd826842'
                        key: {
                            sys_ui_section: {
                                id: '6bfb1327e0294f25919b21e0442e547e'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Cases'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cases_reviewed'
                            position: '8'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: 'f78bbef977b6487b9898e85938c3e0d5'
                        key: {
                            dashboard: '0a7a0bf273824e769119f807e0e17599'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f791509f13454caa832e348c17e3a04e'
                        key: {
                            sys_ui_section: {
                                id: 'd1ddc3f1bc8746c4b72b1b84b0753214'
                                key: {
                                    name: 'x_2252533_gabay_upload_batch'
                                    caption: 'Upload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'uploaded_by'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f7a9cc8ff0dd492eb34b5b1f67d5f0c4'
                        key: {
                            sys_security_acl: '8957cbc739d94616bc681e74e55f7182'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f7fcb02f3ac74e1a8020a9bfaf29e266'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'is_latest'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f810aca289a04b5984f6b994c5403e96'
                        key: {
                            sys_security_acl: 'fc9937ad8b004705998854a8965e1f7a'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f82e3d057a2b4d48a54fe0b3807339a5'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'operator'
                            value: 'gt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'f83d2294a44a43978803496c7efc4d01'
                        key: {
                            map: 'd8fb0ea136bb45f6884ddf66166680ae'
                            target_field: 'due_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f850af85b84e46c9ac41899d92ad9d70'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'enrollment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fa185182b4244204829000997d93ee0f'
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_on'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fa3c782888914fe1962f033d9ef0fc44'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'ai_status'
                            value: 'generated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fa54bd4180004ea48f9f2d8b6ed1747d'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'trend'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'fac1a3fbe9e24abe97d7964d9f60f69e'
                        key: {
                            map: 'd8fb0ea136bb45f6884ddf66166680ae'
                            target_field: 'enrollment'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fad9632a6aca4992ba2dfad63ee8e1a0'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'enrollment_ref'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            caption: 'Risk Snapshot'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'fb1f68a51bfa47849e46622c121f0d54'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'user_action'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fb24a1432d8746f79975a4b9c38d0316'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'submitted_on_utc'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fbf74e56ebdd4e3ab73176b0a7e83fbe'
                        key: {
                            sys_ui_section: {
                                id: '112982ed81fd4fae8a3f1ae987349edb'
                                key: {
                                    name: 'x_2252533_gabay_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'due_date'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fc6718a6980448c58f86c84126fac4e7'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'additional_sources'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fc7485f3c8894763bd74cef9042ea950'
                        key: {
                            sys_ui_section: {
                                id: '422b95dfa3ff4677ae5f0f46c2c61a47'
                                key: {
                                    name: 'x_2252533_gabay_referral'
                                    caption: 'Referral'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'fcab64d396254fa0bfac74c4c7c0d8ae'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fcb263a3953846feb81daad85186a419'
                        key: {
                            sys_security_acl: 'f3db52ad4c064c0bb09462c593ab6ad2'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd558dc5198c4bc79a5b3fa36475188d'
                        key: {
                            name: 'x_2252533_gabay_upload_error'
                            element: 'student_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fd569591d9774760b28a81f46df71a0b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e04a2bb44efb4d3db0f574d54e6481df'
                                key: {
                                    name: 'x_2252533_gabay_at_risk_case'
                                    caption: 'Case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd5b88b04edc47ff98770fdcbba1f5c3'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_confirmed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fd5de4a2fe7b4bd29a209ced05cf5b38'
                        key: {
                            sys_ui_section: {
                                id: '869e98c330424813af80777d157406f9'
                                key: {
                                    name: 'x_2252533_gabay_program_stat'
                                    caption: 'Students'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_high'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fd74c0ae84c14874b1364860741de94c'
                        key: {
                            name: 'x_2252533_gabay_imp_assessment'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd8294637d4c4611a3fb36ce5165a809'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'weight'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fdb2433f9a67478096522017dcf88f0e'
                        key: {
                            sys_ui_section: {
                                id: 'fadd8767a1f34dc1aa8dc723a97e3adb'
                                key: {
                                    name: 'x_2252533_gabay_risk_snapshot'
                                    caption: 'Risk Snapshot'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_score'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fdd4e94b4afb4facaa3b022708cc406c'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'file_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fdd8d58737ee42898e8982825065a84c'
                        key: {
                            name: 'x_2252533_gabay_imp_roster'
                            element: 'year_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fdebc10a60fb4a9580c792cd0f9c41aa'
                        key: {
                            sys_security_acl: '4f33317f75c543639d0b3bd1668b5bf5'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fe3ea168ea834605ba2dee58610078a8'
                        key: {
                            name: 'x_2252533_gabay_upload_batch'
                            element: 'students_updated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fee4b6d95af24135b515cac793ab31b5'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'office'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'fef19674349b4172b162390ef64d88cc'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'adviser_decision'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ff1aac759c7a49d0bef6e6cd27defe4b'
                        key: {
                            sys_security_acl: '91217826cf504d0d81f781ed413dab46'
                            sys_user_role: {
                                id: 'ee8575b53f7e41f59f6f4e46efa0a395'
                                key: {
                                    name: 'x_2252533_gabay.adviser'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ff22bc28139a40198300ae5e47fbe522'
                        key: {
                            sys_security_acl: '5b4b7e42b5e4446d931090f5ffe6d593'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ff30bbe9cb4b477c96a597b29833c144'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'submitted'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ff33a47d9a8d49809f1d7723f4336814'
                        key: {
                            sys_security_acl: '74b230c9fa8e4b3eb1af6d340c590b1e'
                            sys_user_role: {
                                id: 'afeb4e450029472f86f00ffcdd653cb7'
                                key: {
                                    name: 'x_2252533_gabay.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'ff3c66470900460681c8c1e7d286e2cb'
                        key: {
                            dashboard: '0a7a0bf273824e769119f807e0e17599'
                            dashboard_tab: '4e94a3b6b89e401d86fa70704550facd'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ff576fef724649e8afdc306d0da09957'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'sent_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ff58157dd7f7491ea159001347502d74'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'visibility'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ff6f2fcb14ff4b44ae7826ef0ef9852c'
                        key: {
                            name: 'x_2252533_gabay_imp_attendance'
                            element: 'gabay_error'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ffe3c2491a7c4b2699d89b393272dfee'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fffe5e03a3fe423da84e10f3c35bc4a1'
                        key: {
                            name: 'x_2252533_gabay_program_stat'
                            element: 'cases_open'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
