import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '740619522d0a4e3bb3499fc3beba0e46'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'e62781b8baa54d89ab62c5abe82ca5af'
                    }
                }
                composite: [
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
                        table: 'sys_db_object'
                        id: '065a5acf22fa462fbf8efd67f4607a8a'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0678a2cd7e694fd79157d9214dc75adb'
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
                        table: 'sys_ui_element'
                        id: '0bddbfee3817481584026b8ca3b82135'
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
                        table: 'sys_dictionary'
                        id: '1070eb71ffd54a758c9426dc46b69ada'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'course_code'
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
                        id: '15117ccf73a34964be43e94e50be58bd'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: '1a917eaeb6274d468c4b45850fc8a385'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'model'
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
                        id: '2436390168754c6a8a2d834f2347d667'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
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
                        table: 'sys_db_object'
                        id: '25c5d4128dce4f9db886d173570fe000'
                        key: {
                            name: 'x_2252533_gabay_referral'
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
                        table: 'sys_documentation'
                        id: '269d7302df534fe480da51b647e192d1'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '28b49a3450f34b87abaabe6520ad70d3'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'NULL'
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
                        table: 'sys_ui_element'
                        id: '2a36f4ca75404dddb7c62177446a4088'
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
                        table: 'sys_documentation'
                        id: '2c0cc9dd161348ada56d470049448d29'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'trend'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '2f296a236c76436abbd49b616ba6a1cc'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'office'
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
                        table: 'sys_dictionary'
                        id: '324f7a9ccc8a4efbbd2e57c91cee7cfb'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'note'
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
                        table: 'sys_db_object'
                        id: '334cfa1aae4f4dd7b63dd51a863a79b9'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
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
                        table: 'sys_choice_set'
                        id: '3542ade5823b4988807db03205889914'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3599ad6bc8824587887b96704d469989'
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
                        table: 'sys_dictionary'
                        id: '360756ed733943c8b68fa7c9265ef259'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'term'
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
                        table: 'sys_documentation'
                        id: '36cb160ff8014a33b4e68a25735c47ac'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'ai_recommendations'
                            language: 'en'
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
                        id: '39f5f4b2749b4404aa39732d1f80cf63'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'active'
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
                        table: 'sys_choice_set'
                        id: '3b2b4366129040748a03c8a3acc78a9b'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'trend'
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
                        id: '3e164555a17f410ba07a7f06b70ca21b'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'user_action'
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
                        id: '41a785e26f5e47f091c1d69f0ac9084c'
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
                        id: '432cfb300a5740f39bd874c7987b2e3c'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'active'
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
                        table: 'sys_documentation'
                        id: '45a35ddff9f549eebf92add19c5e3145'
                        key: {
                            name: 'x_2252533_gabay_ai_prompt'
                            element: 'version'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: '4784ea61c3ad44b09b242b233f2c3057'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'missed_submissions'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '47ad9e43528647899f71867bb7fd3f5b'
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
                        table: 'sys_ui_element'
                        id: '4950e206003b401386fbb002c4b24cef'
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
                        id: '4b771ff999eb4ecdb480b7a897c4a0d6'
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
                        table: 'sys_documentation'
                        id: '4dfea0f78d0c442d814de38e1fed342f'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'output'
                            language: 'en'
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
                        id: '51c23344c7f64affb51fe3afffe1aace'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'triggered_rules'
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
                        table: 'sys_documentation'
                        id: '53018b73ee8a4dfd8e1c510e4046372a'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_score'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '54ff2f48d6d0476b901ee1622f0653da'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'avg_score_pct'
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
                        table: 'sys_dictionary'
                        id: '5ffbbebf92544bd18aa35c771c7424d8'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'at_risk_case'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '60e642fce795499eb2a43332db86cb3d'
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
                        table: 'sys_documentation'
                        id: '612b719bdba24dc980f202c4d879dbe8'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'follow_up_date'
                            language: 'en'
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
                        table: 'sys_ui_element'
                        id: '63d856f0899142c0b7ae7b21215197ce'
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
                        table: 'sys_documentation'
                        id: '651dafed410a449a8e526cefe15b4a50'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'assessment_type'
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
                        table: 'sys_dictionary'
                        id: '6b085948870b406d91562d72efd4e612'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'attendance_rate'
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
                        table: 'sys_dictionary'
                        id: '6bce96a71349446185d1b92f14a018ff'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'section'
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
                        table: 'sys_ui_element'
                        id: '725c6a8bb62a48948c0ef8b7d5207043'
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
                        table: 'sys_dictionary'
                        id: '740c1eb7dec949619678ca86ab262e66'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'NULL'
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
                        table: 'sys_documentation'
                        id: '76628f8f19df487e9b0071970bd900c5'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'student'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '7acd276c5eab42f6b3ae9a2e054f7320'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'weight'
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
                        table: 'sys_documentation'
                        id: '7d500779569c4a50bee7287a1a0111d4'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'note'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: '80516979d5034a69af8a9f1bcd4323d8'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'attendance_rate'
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
                        table: 'sys_ui_element'
                        id: '81868992762b4b24838a1cb421034671'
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
                        id: '82e5846dc05d4866ae7182de4205ab74'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'eligibility'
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
                        table: 'sys_choice_set'
                        id: '869a92f850db4bbf8475f2dc0ad767dd'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'feature'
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
                        table: 'sys_dictionary'
                        id: '8df5ab81d95b48a5b2c23886ed8fbf96'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'computed_on'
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
                        id: '8fada1267f914e8ba70af5624aa133f7'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'at_risk_case'
                            language: 'en'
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
                        table: 'sys_ui_element'
                        id: '9168eefef5fb4a98ace207d13b79ab5b'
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
                        id: '919a110596b84fb4ac4e29feada14bcb'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'threshold'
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
                        table: 'sys_dictionary'
                        id: '93a48a2694844620bf9367c65b93edb8'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'adviser'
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
                        table: 'sys_documentation'
                        id: '9948d31ab2be4baea95d811797f508d7'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: '9fff98811e2c487aa4135e126248767a'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'course_code'
                            language: 'en'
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
                        id: 'a25a16912580446b8715b7f4ab900e0d'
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
                        table: 'sys_choice_set'
                        id: 'a8c506b2eadb45bcbb15123c595a4e81'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'visibility'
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
                        table: 'sys_dictionary'
                        id: 'ab29c16abbf84e328bfbbd044a7dee0e'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_level'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'abdfa8e965414f12a0b6d20e2bd1d0b1'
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
                        table: 'sys_dictionary'
                        id: 'ac512147e278471594e29d860c86203c'
                        key: {
                            name: 'x_2252533_gabay_support_svc'
                            element: 'name'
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
                        table: 'sys_dictionary'
                        id: 'af2386f84f0e409db7502a513a481f2c'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
                            element: 'NULL'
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
                        table: 'sys_documentation'
                        id: 'b51acfdfa0284d1fb1af4de6f3963260'
                        key: {
                            name: 'x_2252533_gabay_case_note'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: 'be2a5661c053498b9db302c32666ca38'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'final_note'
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
                        table: 'sys_documentation'
                        id: 'bffdca4b85394b35bf374883c9c68d93'
                        key: {
                            name: 'x_2252533_gabay_referral'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'ua_table_licensing_config'
                        id: 'c1a55a52d4c84b8c8ebf9697d6a59257'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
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
                        table: 'sys_db_object'
                        id: 'c4013d5520784526bb14d1557a875e9a'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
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
                        id: 'cb1b0c4f941a414d84f3b6fc5f4f1a1d'
                        key: {
                            name: 'x_2252533_gabay_enrollment'
                            element: 'NULL'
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
                        table: 'sys_dictionary'
                        id: 'd1cb9a0eb3114c769a818f27606e5dbb'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'at_risk_case'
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
                        table: 'sys_db_object'
                        id: 'd6437d447b4d416583ac7128e442eef1'
                        key: {
                            name: 'x_2252533_gabay_at_risk_case'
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
                        table: 'sys_choice_set'
                        id: 'd8e92b1924fb46d5b0f1ea19bf26f60d'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'risk_level'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd9536cd4708c43c9aa607896737a0e00'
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
                        table: 'sys_documentation'
                        id: 'db43fa6e8e624164be41bad44c0f20d4'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'avg_score_pct'
                            language: 'en'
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
                        table: 'sys_ui_element'
                        id: 'deb0334ca39b48889f178a48457bf25a'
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
                        table: 'sys_dictionary'
                        id: 'e1351a619bdf4837b24f8d1db4189e4a'
                        key: {
                            name: 'x_2252533_gabay_risk_snapshot'
                            element: 'NULL'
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
                        table: 'sys_documentation'
                        id: 'e5dbc4d6cae04931ac8516667022c4d5'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: 'e7d0406552e74f2f82b301967a4a7303'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'class_date'
                            language: 'en'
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
                        id: 'e881eda74aaf41048b1d750d3d3a4cfa'
                        key: {
                            name: 'x_2252533_gabay_student'
                            element: 'user'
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
                        table: 'sys_documentation'
                        id: 'ed9d7fc0e58e44dcac0c8f6af9510d47'
                        key: {
                            name: 'x_2252533_gabay_ai_log'
                            element: 'status'
                            language: 'en'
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
                        id: 'eeec6cf4e61b4fe8a1bcc18dd6af4cf1'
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
                        table: 'sys_dictionary'
                        id: 'f72ee0b4759b41e3ab2ca36c8585c73b'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'max_score'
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
                        table: 'sys_dictionary'
                        id: 'f850af85b84e46c9ac41899d92ad9d70'
                        key: {
                            name: 'x_2252533_gabay_attendance'
                            element: 'enrollment'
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
                        table: 'sys_db_object'
                        id: 'fcab64d396254fa0bfac74c4c7c0d8ae'
                        key: {
                            name: 'x_2252533_gabay_risk_rule'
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
                        table: 'sys_documentation'
                        id: 'ff30bbe9cb4b477c96a597b29833c144'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'submitted'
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
                        id: 'ffe3c2491a7c4b2699d89b393272dfee'
                        key: {
                            name: 'x_2252533_gabay_assessment'
                            element: 'score'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
