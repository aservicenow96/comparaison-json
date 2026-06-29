import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_enrollment_create: {
                        table: 'sys_security_acl'
                        id: 'a0d6acc41dd148798369bac4637fde50'
                    }
                    acl_enrollment_delete: {
                        table: 'sys_security_acl'
                        id: '9efb0a2b493b4fc48b497750734a875c'
                    }
                    acl_enrollment_read: {
                        table: 'sys_security_acl'
                        id: '03d04d8107eb4378851c6e0849733691'
                    }
                    acl_enrollment_write: {
                        table: 'sys_security_acl'
                        id: 'fcfb7374525f431ab19d4e0b7500ef3b'
                    }
                    acl_feedback_create: {
                        table: 'sys_security_acl'
                        id: 'e7a077ea46f047d9b3e485527c3dd6e9'
                    }
                    acl_feedback_delete: {
                        table: 'sys_security_acl'
                        id: '4de4b00084b14230a0bedc77ffba1b71'
                    }
                    acl_feedback_read: {
                        table: 'sys_security_acl'
                        id: '6074621ca4b84fe7a7dd5fe54891a4a2'
                    }
                    acl_feedback_write: {
                        table: 'sys_security_acl'
                        id: '83f1a7649fb5491ca82e5cabf1c15c2b'
                    }
                    acl_training_course_create: {
                        table: 'sys_security_acl'
                        id: '68537c84f8e94db79de3127ca3def4e4'
                    }
                    acl_training_course_delete: {
                        table: 'sys_security_acl'
                        id: '083e1dc6c4d9471984637793e45ebc86'
                    }
                    acl_training_course_read: {
                        table: 'sys_security_acl'
                        id: '9ddc0a981e574c049feade54c49e1676'
                    }
                    acl_training_course_write: {
                        table: 'sys_security_acl'
                        id: '7e072280f1c14557933bbdaabfefbe93'
                    }
                    acl_training_session_create: {
                        table: 'sys_security_acl'
                        id: 'a7c4c26083e9482d9e5948725b56f0a5'
                    }
                    acl_training_session_delete: {
                        table: 'sys_security_acl'
                        id: '617ebde535e9447090217412bd15bea1'
                    }
                    acl_training_session_read: {
                        table: 'sys_security_acl'
                        id: 'ca3162362fae4f5782f7f1426f774a13'
                    }
                    acl_training_session_write: {
                        table: 'sys_security_acl'
                        id: '48ed8e8224ea403e9576751b3423b6aa'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '7d791709f32e4229ae309a478173c6a7'
                    }
                    capacity_create_user: {
                        table: 'sys_atf_step'
                        id: '809c31d3430f4b11b861256a047fe8a2'
                    }
                    capacity_insert_course: {
                        table: 'sys_atf_step'
                        id: 'f9d550ebf0494964a6500d403d5d20ed'
                    }
                    capacity_insert_enrollment_fail: {
                        table: 'sys_atf_step'
                        id: 'bcdf460cbc32468eba01017273946702'
                    }
                    capacity_insert_session: {
                        table: 'sys_atf_step'
                        id: 'e0a781404f374455aea9fed4a173300a'
                    }
                    capacity_management_test: {
                        table: 'sys_atf_test'
                        id: 'a2cc3b3617604f2b9a4955bc185e0cd5'
                    }
                    cat_enrollments: {
                        table: 'sys_ux_list_category'
                        id: 'be10609874364951a0360a5cf2907fd4'
                    }
                    cat_feedback: {
                        table: 'sys_ux_list_category'
                        id: '9d81b1fd0416474890c91e65a5c71f46'
                    }
                    cat_training_catalog: {
                        table: 'sys_ux_list_category'
                        id: '99f62b69158142fa8a9777058097b14a'
                    }
                    enroll_create_user: {
                        table: 'sys_atf_step'
                        id: 'f614010049b84ba591cd661a1af73c49'
                    }
                    enroll_insert_course: {
                        table: 'sys_atf_step'
                        id: 'd712b16aa6594f0f9f4e8e6ccb8d653f'
                    }
                    enroll_insert_enrollment: {
                        table: 'sys_atf_step'
                        id: 'eeade45ea9af445180a75f62559519ac'
                    }
                    enroll_insert_session: {
                        table: 'sys_atf_step'
                        id: 'f6e16a2037724da48b824f59a462fd35'
                    }
                    enroll_validate_status: {
                        table: 'sys_atf_step'
                        id: '6f87f238d94649e7bd02a14720d601a3'
                    }
                    enrollment_creation_test: {
                        table: 'sys_atf_test'
                        id: 'b4ae508fb145457caec62fb3ee1f8cd1'
                    }
                    enrollment_security_test: {
                        table: 'sys_atf_test'
                        id: '29abe21eb58441aeb7d71c16e73ac50e'
                    }
                    list_all_courses: {
                        table: 'sys_ux_list'
                        id: '01bc9d4f85654d71bd44c8b1488e99c7'
                    }
                    list_all_courses_app: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'ed691f9188d744cc9acbb09fc412796e'
                    }
                    list_all_enrollments: {
                        table: 'sys_ux_list'
                        id: '535cad1357af4aed80c14a838e7dab7d'
                    }
                    list_all_enrollments_app: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '40da92c07b284fbcab67a0a4e3b6bec4'
                    }
                    list_all_feedback: {
                        table: 'sys_ux_list'
                        id: '93e0d9aa1f0a4385a6d16b9a97d4ce16'
                    }
                    list_all_feedback_app: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '92b8a8a9614844078338ff8b82d8d1e4'
                    }
                    list_all_sessions: {
                        table: 'sys_ux_list'
                        id: '7778507f9a5d4c8eba49ec3608f6bfd0'
                    }
                    list_all_sessions_app: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '3ebe55cce71d4eb296ec6ea586ec5ceb'
                    }
                    list_pending_approvals: {
                        table: 'sys_ux_list'
                        id: '061d36e1b23b49b7b1b80c9f7b65aab4'
                    }
                    list_pending_approvals_app: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '20a7d1b3d6c14a84870f457c7a7ab910'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '5502ec82546441b18a94c04c90d24ec1'
                    }
                    security_create_user_a: {
                        table: 'sys_atf_step'
                        id: 'aff896841171420ba0880e726ee39e01'
                    }
                    security_create_user_b: {
                        table: 'sys_atf_step'
                        id: 'e84c22980be84a808d31959333f95efc'
                    }
                    security_insert_course: {
                        table: 'sys_atf_step'
                        id: '0838a3c3ffbc46ed9c4d0e484b0dce33'
                    }
                    security_insert_enrollment_a: {
                        table: 'sys_atf_step'
                        id: '351ececd8d1f4be89744a62cd25e3240'
                    }
                    security_insert_session: {
                        table: 'sys_atf_step'
                        id: '5f8dd2966047485e94dc2a3c3fbe8a5d'
                    }
                    security_query_enrollment_b: {
                        table: 'sys_atf_step'
                        id: '73a24dbba67b413e901032beafd14118'
                    }
                    'src_server_check-available-seats_js': {
                        table: 'sys_module'
                        id: '9bdae48bd0ba4208b77ef2aac13e755a'
                    }
                    training_applicability: {
                        table: 'sys_ux_applicability'
                        id: '1d3b94651fb84f58a8cb6c5b18134552'
                    }
                    training_dashboard: {
                        table: 'par_dashboard'
                        id: '50f39c343bce4928b7da881b3f6a39d2'
                    }
                    training_dashboard_tab_overview: {
                        table: 'par_dashboard_tab'
                        id: '20c2f374e0464e0881859ce274d0615e'
                    }
                    training_list_config: {
                        table: 'sys_ux_list_menu_config'
                        id: 'a05150539ba74c27a2fdd9038f2f93a4'
                    }
                    training_workspace: {
                        table: 'sys_ux_page_registry'
                        id: '8d0831812472466784cf37f9b58d16d9'
                    }
                    training_workspace_acl: {
                        table: 'sys_security_acl'
                        id: '7435dd9d6817455999e0e141bd26ec5f'
                    }
                    training_workspace_sys_ux_app_config_workspace: {
                        table: 'sys_ux_app_config'
                        id: 'd644d5d427284c419a296238a2120511'
                    }
                    training_workspace_sys_ux_app_route_home: {
                        table: 'sys_ux_app_route'
                        id: 'a7208b22d1474a36a1feb9ab758125c2'
                    }
                    training_workspace_sys_ux_app_route_list: {
                        table: 'sys_ux_app_route'
                        id: 'ad87e593f23b40469eb6d4287ba7cad6'
                    }
                    training_workspace_sys_ux_app_route_record: {
                        table: 'sys_ux_app_route'
                        id: '7c70500b1a2e4780b7115e23d8e845a7'
                    }
                    'training_workspace_sys_ux_app_route_simple-list': {
                        table: 'sys_ux_app_route'
                        id: 'ede4bc4086f34654978ec958134ba627'
                    }
                    training_workspace_sys_ux_macroponent_record: {
                        table: 'sys_ux_macroponent'
                        id: '56d280ee5c964214bc3a742e0c115c87'
                    }
                    training_workspace_sys_ux_page_property_chrome_footer: {
                        table: 'sys_ux_page_property'
                        id: 'd86817a9539646519eb4e66204333bef'
                    }
                    training_workspace_sys_ux_page_property_chrome_header: {
                        table: 'sys_ux_page_property'
                        id: 'f403f6d06e2e4dbe84cddd762169540c'
                    }
                    training_workspace_sys_ux_page_property_chrome_tab: {
                        table: 'sys_ux_page_property'
                        id: '050de6bc6edd418bb9bcb158d9d26e28'
                    }
                    training_workspace_sys_ux_page_property_chrome_toolbar: {
                        table: 'sys_ux_page_property'
                        id: '47b042c208004246ae211a78abf891fc'
                    }
                    training_workspace_sys_ux_page_property_listConfigId: {
                        table: 'sys_ux_page_property'
                        id: '6bc652c97a76403a963f689dcae87d72'
                    }
                    training_workspace_sys_ux_page_property_view: {
                        table: 'sys_ux_page_property'
                        id: '02303b41d2c54eae900bcf216043c0c7'
                    }
                    training_workspace_sys_ux_page_property_wbApplicabilityConfigId: {
                        table: 'sys_ux_page_property'
                        id: 'b69449f0b6fa4427a6457073958bec83'
                    }
                    training_workspace_sys_ux_registry_m2m_category_unifiedNav: {
                        table: 'sys_ux_registry_m2m_category'
                        id: '9b80dde8250a4d16b5d43c47658d2cf7'
                    }
                    training_workspace_sys_ux_screen_home: {
                        table: 'sys_ux_screen'
                        id: '6434bdf33f9d4d7f808e219db65b4d66'
                    }
                    training_workspace_sys_ux_screen_list: {
                        table: 'sys_ux_screen'
                        id: '52ff1ee9b60545bb8ee17c759dd5e84e'
                    }
                    training_workspace_sys_ux_screen_record: {
                        table: 'sys_ux_screen'
                        id: '6e4de743daac47ff981004b2ea6a2edb'
                    }
                    'training_workspace_sys_ux_screen_simple-list': {
                        table: 'sys_ux_screen'
                        id: 'b1dc2f71a5474dd3a18f5f3fac2b38bc'
                    }
                    training_workspace_sys_ux_screen_type_home: {
                        table: 'sys_ux_screen_type'
                        id: '777077ea4a684264bb3b2b0d253fa389'
                    }
                    training_workspace_sys_ux_screen_type_list: {
                        table: 'sys_ux_screen_type'
                        id: 'f1b4c0db9fd5432abb33f83265d43e01'
                    }
                    training_workspace_sys_ux_screen_type_record: {
                        table: 'sys_ux_screen_type'
                        id: 'cdbdb582b55949969fe966e574fbbb5c'
                    }
                    'training_workspace_sys_ux_screen_type_simple-list': {
                        table: 'sys_ux_screen_type'
                        id: '7e7bc4ba0f054354ac7a31d6ebcfcaa2'
                    }
                    widget_courses_by_category: {
                        table: 'par_dashboard_widget'
                        id: '7a8910da0648483b9703f7d930f0c0fa'
                    }
                    widget_enrollments_by_status: {
                        table: 'par_dashboard_widget'
                        id: 'a5e0156f85bc43a5adff22d158fad195'
                    }
                    widget_open_sessions: {
                        table: 'par_dashboard_widget'
                        id: 'bf018d14a88b48ab807ac47e89f4fb8b'
                    }
                    x_1371958_test_jso_action_approve_enrollment: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'a0b18cdb651849a4b6bd8855e7c03471'
                    }
                    x_1371958_test_jso_action_ask_approval: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'eb692aab28104439ba577838cc7c9b63'
                    }
                    x_1371958_test_jso_action_complete_session: {
                        table: 'sys_hub_action_instance_v2'
                        id: '528113e2607c4297a763b38d17bb92a3'
                    }
                    x_1371958_test_jso_action_find_expired_sessions: {
                        table: 'sys_hub_action_instance_v2'
                        id: '351a8c3a28d945ab9adbc98387301f11'
                    }
                    x_1371958_test_jso_action_lookup_manager: {
                        table: 'sys_hub_action_instance_v2'
                        id: '2cf97d0a8e65456dbd5cce6b8d0ec8af'
                    }
                    x_1371958_test_jso_action_lookup_session: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'cc7e614109e44766a93c35b6e192baf3'
                    }
                    x_1371958_test_jso_action_reject_enrollment: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'c97e47a1e89840f18689def64734122c'
                    }
                    x_1371958_test_jso_action_reject_no_seats: {
                        table: 'sys_hub_action_instance_v2'
                        id: '9415b7c262be43cb8c496ada30575780'
                    }
                    x_1371958_test_jso_br_prevent_overbooking: {
                        table: 'sys_script'
                        id: '2eae166e185b4f988a6cdf67dfd1c1a6'
                    }
                    x_1371958_test_jso_else_no_seats: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'b3b37036040d46ad94b2458064047186'
                    }
                    x_1371958_test_jso_else_rejected: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'e9b869559d524863b91833865ad2d78e'
                    }
                    x_1371958_test_jso_flow_enrollment_process: {
                        table: 'sys_hub_flow'
                        id: '08154670589f4b649de497e469dd2c2f'
                    }
                    x_1371958_test_jso_flow_session_completion: {
                        table: 'sys_hub_flow'
                        id: '4ed993ce553a44fa8f53d76a2d2bbeca'
                    }
                    x_1371958_test_jso_foreach_session: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '73584873b04445958192284b1ad41aec'
                    }
                    x_1371958_test_jso_if_approved: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '910381e86c7842a9a30590a93929f391'
                    }
                    x_1371958_test_jso_if_seats_available: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '0a472e3a6ad8489398a2020e6d6f9d31'
                    }
                    x_1371958_test_jso_trigger_daily_completion: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'e3fdd02752f1423eaed32ecfebf32f08'
                    }
                    x_1371958_test_jso_trigger_enrollment_created: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '4d514eb686b047aa87633374fedfe164'
                    }
                }
                composite: [
                    {
                        table: 'sys_security_acl_role'
                        id: '001025364f1e462ca48149aff3446a00'
                        key: {
                            sys_security_acl: 'e7a077ea46f047d9b3e485527c3dd6e9'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '008be5c1fb8d4e60b701b9b11172eec3'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            caption: 'General'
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
                        table: 'sn_glider_source_artifact'
                        id: '013fd2a9ae6345098ba08bee8d066960'
                        key: {
                            name: 'x_1371958_test_jso_incident_manager.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '02b09795525b43c7b22d7e4099ba247b'
                        key: {
                            sys_security_acl: '6074621ca4b84fe7a7dd5fe54891a4a2'
                            sys_user_role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '02fe767ecad6460987c76d6ab1ee0478'
                        key: {
                            document_key: 'd712b16aa6594f0f9f4e8e6ccb8d653f'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '0345bcc3311d4e5d8afc9acfb10a838a'
                        key: {
                            name: 'x_1371958_test_jso/vendor-react-dom--003b9c7e.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '035d7e4e4f1845aca83d89f0cef97bf8'
                        key: {
                            sys_security_acl: 'e7a077ea46f047d9b3e485527c3dd6e9'
                            sys_user_role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '04b52d4fa7244957b08f768bd98f2af3'
                        key: {
                            sys_security_acl: 'ca3162362fae4f5782f7f1426f774a13'
                            sys_user_role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '04b9054ec78d4b6d861b2348c4d57398'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'status'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '080701e565cd4743b2570ec88e0aea9e'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0ad0c31951494f7d8daf8b928dde2e4c'
                        key: {
                            document_key: '809c31d3430f4b11b861256a047fe8a2'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b9ebbd1b4054b23a3ab54cdf32a14d3'
                        key: {
                            document_key: 'f9d550ebf0494964a6500d403d5d20ed'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0bb4e72c599347fa80610b63418f7a78'
                        key: {
                            document_key: '6f87f238d94649e7bd02a14720d601a3'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0cf9d4c7ebcf40f7a7fa79ddc5a09eea'
                        key: {
                            document_key: 'f9d550ebf0494964a6500d403d5d20ed'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0fb4284bb3c744f6b3c1afc9402de5d4'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'course'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '11f3d6fdcd3e474bb814ad41d453eb61'
                        key: {
                            sys_security_acl: '7435dd9d6817455999e0e141bd26ec5f'
                            sys_user_role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '122b1b788fb94c668d8ecfd881f679a8'
                        key: {
                            sys_security_acl: 'a0d6acc41dd148798369bac4637fde50'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1291cb7167b44f1587deacb7d18ac2d7'
                        key: {
                            document_key: 'aff896841171420ba0880e726ee39e01'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1320c3396564430194ec3f0d3b2d53fe'
                        key: {
                            sys_security_acl: '6074621ca4b84fe7a7dd5fe54891a4a2'
                            sys_user_role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13a7594d49634eac996532c7a7d3c2eb'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'comment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '15035db6666a4e669c45072b5648f388'
                        key: {
                            sys_ui_section: {
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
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
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '184d36ccddce4c2587d9e1aa3f390400'
                        key: {
                            sys_security_acl: 'a7c4c26083e9482d9e5948725b56f0a5'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '18db1741c1b74454b13827b7b332ff43'
                        key: {
                            document_key: 'aff896841171420ba0880e726ee39e01'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '19967473aa0d44da9aaec29a42a44665'
                        key: {
                            sys_ui_form: {
                                id: '42307837dcce43b2978696052afe3926'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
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
                                id: '51011b6bb5e84cb1bc52cb7e3adad939'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
                                    caption: 'General'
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
                        id: '1ae0a6f009a04004acba20221a7b4221'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1b3ffd50ccfa49cd8a151390b90a0217'
                        key: {
                            document_key: 'f6e16a2037724da48b824f59a462fd35'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1b4c4be119fe460f8e11579acfc54ef0'
                        key: {
                            document_key: '351ececd8d1f4be89744a62cd25e3240'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1e03602cc7d14a2a8f43618199f4317d'
                        key: {
                            sys_security_acl: 'fcfb7374525f431ab19d4e0b7500ef3b'
                            sys_user_role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1e12149f4bf34eb28b064c84517afca3'
                        key: {
                            sys_ui_form: {
                                id: 'a4a813edb23c44418d361faf1ab2208e'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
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
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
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
                        table: 'sys_variable_value'
                        id: '228d2d49f4a74658a3ebfbc5832e6db9'
                        key: {
                            document_key: 'f6e16a2037724da48b824f59a462fd35'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '24b8efac47964d5db829eae4e8fd285a'
                        key: {
                            sys_security_acl: '4de4b00084b14230a0bedc77ffba1b71'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '25cf01c59ce0421694f2dae635396d36'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'max_participants'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '26c3061e9a2244e8a3b278fafbe53aa5'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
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
                        table: 'sys_variable_value'
                        id: '28644c665feb4d22a20c6d984ebe4f9e'
                        key: {
                            document_key: 'bcdf460cbc32468eba01017273946702'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2b5fa3c68e1e44eebdb40ca47eed631f'
                        key: {
                            sys_security_acl: '7435dd9d6817455999e0e141bd26ec5f'
                            sys_user_role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2b6275dfcad947a7ba84eacf9aaea324'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2f8db66f040a40b689b91e0f74369d45'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'location'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '306007e5645c4ebdbba6cbb6217818d2'
                        key: {
                            sys_ui_section: {
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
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
                        table: 'sys_security_acl_role'
                        id: '30de6dd0df524790ac850f793c4c55ea'
                        key: {
                            sys_security_acl: '03d04d8107eb4378851c6e0849733691'
                            sys_user_role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3131701e4d414112bdcdb8ea567974b5'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'max_participants'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '313625ce680a4424b4d5d46393f76017'
                        key: {
                            role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                            contains: {
                                id: '314015a6e0f34e989b78c39d572e46bc'
                                key: {
                                    name: 'canvas_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '327293f9f87144c8a94857bfe665916f'
                        key: {
                            document_key: '73a24dbba67b413e901032beafd14118'
                            variable: '78b8d86b531000109e02ddeeff7b12f3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '332116887ad647fabc2bc0a533830d8e'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '33a3528dceba48aabdb1b930478f864b'
                        key: {
                            name: 'x_1371958_test_jso.training_manager'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '34051d41bf4a450f8ac366292ea81824'
                        key: {
                            document_key: '809c31d3430f4b11b861256a047fe8a2'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3481cbcae8e745e9ba203bc210bded1a'
                        key: {
                            application_file: '0345bcc3311d4e5d8afc9acfb10a838a'
                            source_artifact: '013fd2a9ae6345098ba08bee8d066960'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3543b9f99a0448849de1b4535cd3cd5f'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                        table: 'sys_variable_value'
                        id: '3852659b498c4821b0d6c74ba7b308a9'
                        key: {
                            document_key: 'eeade45ea9af445180a75f62559519ac'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '388e238c730e4d72bb96c95d4952f80f'
                        key: {
                            sys_security_acl: '7435dd9d6817455999e0e141bd26ec5f'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '38b84516ad364a8b8cb5769006788606'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'submitted_date'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '3a4192fc76194fa4beda25adf9a16573'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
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
                        table: 'sys_variable_value'
                        id: '3b63393c27974f54887b2cc9348b5504'
                        key: {
                            document_key: 'aff896841171420ba0880e726ee39e01'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3c2a6aa5722f4247ac132e8505dcd7bc'
                        key: {
                            document_key: 'e84c22980be84a808d31959333f95efc'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3c6e93d5cec44a3eb707478452d4869a'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3e40254a745842d38b6c4aac8d661296'
                        key: {
                            document_key: '6f87f238d94649e7bd02a14720d601a3'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3e6936af1d604b0683a35946c396d718'
                        key: {
                            sys_ui_section: {
                                id: '51011b6bb5e84cb1bc52cb7e3adad939'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'submitted_date'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3f01ca1ebd19494fa049b68839d52b80'
                        key: {
                            document_key: 'e84c22980be84a808d31959333f95efc'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3f68786cc1a94a2b94ceeccf66d4037a'
                        key: {
                            sys_security_acl: '48ed8e8224ea403e9576751b3423b6aa'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3f86ae8c966f435c8d2843b420cf8e2c'
                        key: {
                            document_key: 'e0a781404f374455aea9fed4a173300a'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4020b41c70f1466fbe7052e1a64fdc9b'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'category'
                            value: 'technical'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '41881c7da3e54c4a969c7f0c8dd8bb5e'
                        key: {
                            application_file: '56fe062fa6514a6fa17523e99222d994'
                            source_artifact: '013fd2a9ae6345098ba08bee8d066960'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '420c78cccb5b4fa0a8312383abdf142e'
                        key: {
                            sys_security_acl: 'ca3162362fae4f5782f7f1426f774a13'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '42307837dcce43b2978696052afe3926'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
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
                        id: '4453541a5ddc4b7e97d9f991872bdebf'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '448e384247e2466f9ef529aa97792713'
                        key: {
                            sys_ui_section: {
                                id: '51011b6bb5e84cb1bc52cb7e3adad939'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rating'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '45246504f337457a90240474cb2983cc'
                        key: {
                            sys_ui_section: {
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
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
                        id: '455e0b4a11f14f01bc482d5b6d38cfc4'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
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
                        table: 'sys_choice'
                        id: '459bfc51326642ca97a967674457efc6'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'category'
                            value: 'onboarding'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45b9d656e0be446fbd3351c9da0971df'
                        key: {
                            document_key: 'aff896841171420ba0880e726ee39e01'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '45e8d705d2f94ca2af4a41f9c3b67189'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '464fb546298f42b888cd8828328468e1'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'submitted_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '471b0cb3c98c48a78692e92c8c53f2a1'
                        key: {
                            name: 'x_1371958_test_jso/vendor-react-dom--003b9c7e'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ab86053cf184611b3914b501b858699'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'approval_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4bff03d850b04e1fa0365e09a899c462'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'status'
                            value: 'rejected'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c9761b3f9b745db9405d8848cc54962'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4fbc7cc640674330926ae7bd1ffa03af'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'end_date'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4ff5cb91e6444996ad3b5cf0b78508e5'
                        key: {
                            document_key: '5f8dd2966047485e94dc2a3c3fbe8a5d'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '5053c9bc051b4cec85149f28d8b25ebd'
                        key: {
                            name: 'x_1371958_test_jso/main.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '51011b6bb5e84cb1bc52cb7e3adad939'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            caption: 'General'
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
                        id: '510fd4ef42374490a3b94140e4de9337'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '51d50285f49446048e9ea345460cc9bf'
                        key: {
                            name: 'x_1371958_test_jso.training_admin'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '51f81b3a2c214d0c90e2bfc4ae7ae9cc'
                        key: {
                            document_key: 'aff896841171420ba0880e726ee39e01'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5369754f009b479a8aea7dcb8fbd2ba2'
                        key: {
                            document_key: '351ececd8d1f4be89744a62cd25e3240'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '53da829ed9f740ff9ba47a8e3f6a1e67'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'duration'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '54f6ac9ebc73490796620ce8a2bddf3f'
                        key: {
                            sys_security_acl: '83f1a7649fb5491ca82e5cabf1c15c2b'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '55654ffd472e4bed8f3f73e4d9693e17'
                        key: {
                            document_key: '5f8dd2966047485e94dc2a3c3fbe8a5d'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '564b37f54d9e49988c560dec45f0e214'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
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
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '567ab7c7c0544b58ad18a945e79ef6a0'
                        key: {
                            document_key: 'e0a781404f374455aea9fed4a173300a'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56cd3992825b42778837139180cd2e9c'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'end_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '56fe062fa6514a6fa17523e99222d994'
                        key: {
                            name: 'x_1371958_test_jso/main'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '57555abd1b18454e9fe1c3dde826adc1'
                        key: {
                            role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                            contains: {
                                id: '687b6a9be61646288f3c3214cf128274'
                                key: {
                                    name: 'canvas_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '57703aaef4844cee8cf6dd5b50e38857'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            caption: 'General'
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
                        table: 'sys_element_mapping'
                        id: '58a98038fe5b44e89ddc56795248a659'
                        key: {
                            field: 'field_values'
                            table: 'var__m_atf_input_variable_2d82e3c7531400109e02ddeeff7b12a7'
                            id: '73a24dbba67b413e901032beafd14118'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5a507d2f4cd8498889844c591dbf8b85'
                        key: {
                            document_key: '809c31d3430f4b11b861256a047fe8a2'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5b4c7009e9284339977b5234ff511563'
                        key: {
                            document_key: 'eeade45ea9af445180a75f62559519ac'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5f37ccafb37f46d6b4922a9594846632'
                        key: {
                            document_key: 'f6e16a2037724da48b824f59a462fd35'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '60ca29422faf4b528480d494787debfa'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'status'
                            value: 'full'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6131499969d84a52b388f306e4233a4a'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '61e9d71610174119a37960fb15ade7cb'
                        key: {
                            document_key: 'd712b16aa6594f0f9f4e8e6ccb8d653f'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '621e2e6cb56a46f7852d35982a583afc'
                        key: {
                            sys_security_acl: '083e1dc6c4d9471984637793e45ebc86'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '62749f3153bd44c0bf16fdc5feff6b6e'
                        key: {
                            document_key: 'bcdf460cbc32468eba01017273946702'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '64c5e7487d1a48aa9510c18e32a7f2d7'
                        key: {
                            role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                            contains: {
                                id: 'fdc053cf92b9426eb718c4ca4bfe5ab2'
                                key: {
                                    name: 'canvas_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '660e814f17424b118934c1d658dd4ef0'
                        key: {
                            field: 'field_values'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            id: 'e0a781404f374455aea9fed4a173300a'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '68035e9b80954f2cbdac7d859553e018'
                        key: {
                            document_key: '809c31d3430f4b11b861256a047fe8a2'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6a01ff53fcb644cfad9b8f75aef61d91'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6a822f260feb49e9a2058aaf41101052'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'category'
                            value: 'compliance'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '6aac710b90c24377ac696b9baa45c641'
                        key: {
                            field: 'field_values'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            id: 'bcdf460cbc32468eba01017273946702'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ce95bb885d8499eb609ff7064e5ab03'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'rating'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6d07fe4ddc764a9f907a4101a8b883e7'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'status'
                            value: 'open'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7020365045cd4c14bc9a02f23388499f'
                        key: {
                            document_key: '809c31d3430f4b11b861256a047fe8a2'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7189d1a4f67b4187a0011772ff276257'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'status'
                            value: 'attended'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72435e9fc1e941a7a391ccff16c2d359'
                        key: {
                            sys_ui_section: {
                                id: '51011b6bb5e84cb1bc52cb7e3adad939'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
                                    caption: 'General'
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
                        table: 'sys_security_acl_role'
                        id: '7318d11f735b4917823e1e264a7c2118'
                        key: {
                            sys_security_acl: 'ca3162362fae4f5782f7f1426f774a13'
                            sys_user_role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '74b56bcd406e48a596141dc6f5c5c0ad'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'category'
                            value: 'soft_skills'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '750e9d83d3aa496d805a68dd709a8449'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '75ab7836aec944d8bc08a15586c75f6d'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '763008e93d1b4dd5822efb36f707378a'
                        key: {
                            application_file: '5053c9bc051b4cec85149f28d8b25ebd'
                            source_artifact: '013fd2a9ae6345098ba08bee8d066960'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '7646e11d91ec4b018268dc7734fb7c93'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77bcfb89b1ec4d08bbd106a997d19479'
                        key: {
                            document_key: 'eeade45ea9af445180a75f62559519ac'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '789dcd8216d44d5580769f61a520289d'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'course'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '79580392e7f54c7bb8e2d8604bdd6808'
                        key: {
                            sys_security_acl: 'a0d6acc41dd148798369bac4637fde50'
                            sys_user_role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '79c2c415ffdd48469cfa50b0674d55f5'
                        key: {
                            endpoint: 'x_1371958_test_jso_incident_manager.do'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '79d6627fada3459caa60aef92dad706f'
                        key: {
                            document_key: 'bcdf460cbc32468eba01017273946702'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7b69583adb80417fafb145b715ea3148'
                        key: {
                            document_key: 'e84c22980be84a808d31959333f95efc'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7b87300bc9dd4c509c7f5d688003793f'
                        key: {
                            document_key: '351ececd8d1f4be89744a62cd25e3240'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7df4506e70ef4820b33d2d1cae525831'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e9f92b87db247e6890fcbf91d0af52e'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f5f1626e8904c1299e46b57ffcbdc42'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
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
                        table: 'sys_documentation'
                        id: '7f63893d1543423b817a72a763c7c43f'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7fcf42ffd5f848f89d7d642f1ede64df'
                        key: {
                            document_key: 'f9d550ebf0494964a6500d403d5d20ed'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8041728885ab4693b07a1824e77057a1'
                        key: {
                            document_key: 'f614010049b84ba591cd661a1af73c49'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80978fa51b8947f28c4f8ec0cabaa596'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '80fadfacc3ba475f8fabe833d196046e'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                        id: '818ca9ca53164392993f54ca1dd04f03'
                        key: {
                            sys_security_acl: '7e072280f1c14557933bbdaabfefbe93'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '82eab6d2f0d64e36a84d95184647d687'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '83a6d9de61d04dcdb84dd322069a5a2a'
                        key: {
                            document_key: 'f9d550ebf0494964a6500d403d5d20ed'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '84cfe8259b7d4c51a570f5315240fb71'
                        key: {
                            document_key: 'e84c22980be84a808d31959333f95efc'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '8795a9a31d0b44d5be59d05136c2b4eb'
                        key: {
                            sys_ui_form: {
                                id: '3a4192fc76194fa4beda25adf9a16573'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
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
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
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
                        table: 'sys_ui_section'
                        id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            caption: 'General'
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
                        id: '89cd6542ff184bde9d35e469cc8adb3e'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8b2f46787c874a0887334823d7468e00'
                        key: {
                            document_key: 'e84c22980be84a808d31959333f95efc'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8b71c36d1b5142afaaefe9cd24d2f1e3'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'course'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8b9f95fd4d564639b48f963bbf063a6a'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8c1403c93f5f43769125abeda4b0ceba'
                        key: {
                            document_key: '809c31d3430f4b11b861256a047fe8a2'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8c65da8808e748c4a32dedc29e710901'
                        key: {
                            document_key: '6f87f238d94649e7bd02a14720d601a3'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8f798a1ca5b943a3bcc6e600f08bee92'
                        key: {
                            document_key: 'f614010049b84ba591cd661a1af73c49'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '91a152a603444c02ab7d200d16187db5'
                        key: {
                            document_key: 'e0a781404f374455aea9fed4a173300a'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91f0436491524c118c1a671674bc654e'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'trainer'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '959b55b2d1e14d97b5131bf156dfe09a'
                        key: {
                            document_key: '809c31d3430f4b11b861256a047fe8a2'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '95d56a06c2154b4ab4b21259a5b8f5aa'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'status'
                            value: 'requested'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9603fcbc6a964152a2cb1a4b4bde76ac'
                        key: {
                            sys_ui_section: {
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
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
                        table: 'sys_variable_value'
                        id: '9639d84575654e3a90775f2b3f1390aa'
                        key: {
                            document_key: '6f87f238d94649e7bd02a14720d601a3'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '96fc26f0abd640938bbab6bf8081ae89'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'end_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9b3085c8bc184bbf9c1da440ca5a022f'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'max_participants'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9ba373cb45d945bc8a883c25353e7d6d'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'status'
                            value: 'archived'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9c7d443e1867465f9f3f85b62e575086'
                        key: {
                            sys_ui_section: {
                                id: '51011b6bb5e84cb1bc52cb7e3adad939'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
                                    caption: 'General'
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
                        id: '9cf181430d614d09a83677138992ce21'
                        key: {
                            sys_ui_section: {
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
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
                        table: 'sys_ui_element'
                        id: '9dd47f22002842c38a074d60e7ac8c27'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                        id: '9ddd3b106eec444c94167b6c138b0b4f'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'available_seats'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9deaacd25c3b40f890339926ec68e414'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ff4acbe602a45d1aefcd3ed1d31a1a5'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                        id: 'a0c4fd22e7be40fb8475cadf3ef3da86'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'status'
                            value: 'no_show'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'a130596e7ca24405b1262c0d5d6c1742'
                        key: {
                            application_file: '79c2c415ffdd48469cfa50b0674d55f5'
                            source_artifact: '013fd2a9ae6345098ba08bee8d066960'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a177f02690e74357abeda9f323ac428f'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'status'
                            value: 'published'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a42fd3e23cad48d3b36ad5ffa9940959'
                        key: {
                            document_key: 'f614010049b84ba591cd661a1af73c49'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a4904d35768b4a078a50d0612d22f2c1'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'session'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'a4a813edb23c44418d361faf1ab2208e'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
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
                        table: 'sys_variable_value'
                        id: 'a4d0124929ba4c95b625a2120cb89769'
                        key: {
                            document_key: '73a24dbba67b413e901032beafd14118'
                            variable: '02fb0027531000109e02ddeeff7b120b'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a5a36c9a73c243a2b52ed860bfa01523'
                        key: {
                            sys_ui_section: {
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'request_date'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a5ab3d89863a4bd9bcc83bdecd3ca9a2'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a5fe5f45cdb04bc49563b0d713d58ec8'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a73f2b77bfd644d39f2dc151d916fff1'
                        key: {
                            document_key: 'f6e16a2037724da48b824f59a462fd35'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'aa2c42e131964f1d986d029df207ef07'
                        key: {
                            field: 'record_id'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            id: '6f87f238d94649e7bd02a14720d601a3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ab646e2d2979428a810a192d354ac972'
                        key: {
                            document_key: 'e84c22980be84a808d31959333f95efc'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'af6baaddf71b49c19378193f66f76e52'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'start_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b02d0532e56e486aaac7df7b8a2fd1c4'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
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
                        table: 'sys_variable_value'
                        id: 'b09d2653f9854cdda5e4cc4319cecc5d'
                        key: {
                            document_key: 'f614010049b84ba591cd661a1af73c49'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b0a4d525c30c4fd38b259b4d3745b5de'
                        key: {
                            application_file: '471b0cb3c98c48a78692e92c8c53f2a1'
                            source_artifact: '013fd2a9ae6345098ba08bee8d066960'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3a8b8e162104ae5a333b00a52018d0b'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b4d8615839e4444e9158547160011353'
                        key: {
                            document_key: 'bcdf460cbc32468eba01017273946702'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b5bffe5da1dc4f7e8b9803dbdcd67c59'
                        key: {
                            sys_security_acl: '6074621ca4b84fe7a7dd5fe54891a4a2'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b77f9d8a5beb42e9bd868e506caed912'
                        key: {
                            field: 'field_values'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            id: 'eeade45ea9af445180a75f62559519ac'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b818da4621c84390b9d758f465a3c347'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ba359b2f6f32483c879134f5bdf706e7'
                        key: {
                            document_key: 'f614010049b84ba591cd661a1af73c49'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bae56d1157e4409d8d0ef6291978e781'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'available_seats'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bb2fa130a78f4e25942f69bc6c4c9ccf'
                        key: {
                            document_key: 'd712b16aa6594f0f9f4e8e6ccb8d653f'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'bb548537a5294d9ebbc09657ca81b8cb'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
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
                        id: 'bc0f9b77c5104331bd23e3e97a2efe57'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'enrollment'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bc858186bef743eeb2bdb648132089d1'
                        key: {
                            document_key: '5f8dd2966047485e94dc2a3c3fbe8a5d'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bce6301537264a3089275014a2416b44'
                        key: {
                            document_key: 'e84c22980be84a808d31959333f95efc'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bd970be27f23455f8e93d47654d37a68'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'beb28d51153845dbbdb420add69352b2'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bfd772b7ca9346ec990a7c8953814e8c'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'status'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bfe48ebdfa5a4d578667b88a28e72a47'
                        key: {
                            sys_security_acl: '83f1a7649fb5491ca82e5cabf1c15c2b'
                            sys_user_role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bffe092bcce948ae80932da9be1abce3'
                        key: {
                            sys_ui_section: {
                                id: '51011b6bb5e84cb1bc52cb7e3adad939'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'comment'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c2146baba7f749ccada6d80a5970094b'
                        key: {
                            sys_security_acl: 'a0d6acc41dd148798369bac4637fde50'
                            sys_user_role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c23ebc145c0e4ec896b6f2f34ab04847'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'trainer'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c24a51bce5e140869880fd0adde8a029'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                        table: 'par_dashboard_visibility'
                        id: 'c30a0b04da4b474cb03d2177bb9d86d5'
                        key: {
                            dashboard: '50f39c343bce4928b7da881b3f6a39d2'
                            experience: '8d0831812472466784cf37f9b58d16d9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c3495ca4e4f3448ba69e24a8b773f00d'
                        key: {
                            document_key: '5f8dd2966047485e94dc2a3c3fbe8a5d'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c470c32072f14c43a46dcd48d92ad345'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c77c5b0c5d46498bb877c1a219e82104'
                        key: {
                            sys_security_acl: '617ebde535e9447090217412bd15bea1'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8c1d3bbea6f4b36a47df7d0031d43cc'
                        key: {
                            sys_security_acl: '03d04d8107eb4378851c6e0849733691'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c932f5a9a4c14cad8a2f5cc622afa812'
                        key: {
                            document_key: '0838a3c3ffbc46ed9c4d0e484b0dce33'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c94cadeca2a5463e8cedf45750f6b2da'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c9b4506e3fba4b76ab78328d6411ccaa'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'start_date'
                            position: '8'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ca9f4abe5f4c4bf282c6b5af9d927504'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'caa6d51a0e40442f91decdd4c9e82595'
                        key: {
                            document_key: 'f614010049b84ba591cd661a1af73c49'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb492516c01e4e60872eeebba61030e4'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'session'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cb9964141e3f497a8935167cdad33534'
                        key: {
                            sys_ui_section: {
                                id: '51011b6bb5e84cb1bc52cb7e3adad939'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
                                    caption: 'General'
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
                        id: 'cbf7d31bc9174d13ad73f3d57b5ad92f'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'available_seats'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'cc46f9b72cbf496981d597796fd13ca3'
                        key: {
                            sys_ui_form: {
                                id: 'bb548537a5294d9ebbc09657ca81b8cb'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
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
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                        table: 'sys_variable_value'
                        id: 'ccd3b48c7c264b55ad85cc181ad2cea2'
                        key: {
                            document_key: '0838a3c3ffbc46ed9c4d0e484b0dce33'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ce5d7cdae7224ebfb1b889161b0fd081'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'status'
                            value: 'draft'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ceacec0e2ed94ea281822dc0595911b2'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cefb2121cba1450d97d85af6dda7cb17'
                        key: {
                            sys_security_acl: '68537c84f8e94db79de3127ca3def4e4'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd024936eb3fb40c695211999c7c895f0'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd037485763cb4269ac269b0c99d594e5'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'trainer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd083b204d3b14e0f9b537a7f2a2df61b'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd0f6d8992e2a4f44a1a0dc5fc4cbaa29'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'enrollment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd12c1841f25147e783a86820b2d90f0b'
                        key: {
                            document_key: 'aff896841171420ba0880e726ee39e01'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd2047232f5a64efaac92b25ea5eaf3e5'
                        key: {
                            document_key: 'f614010049b84ba591cd661a1af73c49'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd21e31761ff64e3ebf1f2c78191a1ac5'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd2d058f548e44d0386258b552dac49ce'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                        table: 'sys_user_role'
                        id: 'd3adcac70ac54b3099948b5521c77aab'
                        key: {
                            name: 'x_1371958_test_jso.training_user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd4ca7a84b4a945018fcf7d494348438a'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd6a5bd34a78a4f2a901da1c5e384e4ec'
                        key: {
                            field: 'field_values'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            id: '351ececd8d1f4be89744a62cd25e3240'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd7d7f5bfb0b24516a499820cae64d9d2'
                        key: {
                            sys_security_acl: '9ddc0a981e574c049feade54c49e1676'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd7e9c17436c3466ab348bceaf8a9c3a9'
                        key: {
                            field: 'field_values'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            id: '5f8dd2966047485e94dc2a3c3fbe8a5d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd868c9a2da864d648fadc3e668eed232'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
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
                        table: 'sys_ui_element'
                        id: 'd8b0327397f54070adb486443864d69e'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd90c638953834810b842a9b065501239'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'category'
                            value: 'leadership'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'db8cd87c2229429cb4c88bc114c0ed7b'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'dc0cef30919a4feca6af425ab6b3390a'
                        key: {
                            field: 'field_values'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            id: 'f6e16a2037724da48b824f59a462fd35'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dc82c5533af24baabf3fd84263b75c9e'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'approval_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dc8d9b455cb944709b0a0e5042462c97'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'request_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dcb068ac42de48118e5b8ed0bc40b00b'
                        key: {
                            sys_ui_section: {
                                id: '51011b6bb5e84cb1bc52cb7e3adad939'
                                key: {
                                    name: 'x_1371958_test_jso_feedback'
                                    caption: 'General'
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
                        id: 'de3a3e082cbe435397ab7c5297964ea3'
                        key: {
                            sys_security_acl: '03d04d8107eb4378851c6e0849733691'
                            sys_user_role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dfe32e371c2941e68179977927dd7104'
                        key: {
                            sys_security_acl: 'e7a077ea46f047d9b3e485527c3dd6e9'
                            sys_user_role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dff82b80a4e348359aae7b51c07d36be'
                        key: {
                            document_key: '351ececd8d1f4be89744a62cd25e3240'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e05b6f71b5474998895c8e763edd8fc6'
                        key: {
                            document_key: 'd712b16aa6594f0f9f4e8e6ccb8d653f'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e1dbeea769914a66b954253183ee5edc'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'start_date'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e20aa104b8424d8183fce4bd9995da7c'
                        key: {
                            document_key: '73a24dbba67b413e901032beafd14118'
                            variable: '915990ab531000109e02ddeeff7b12f8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e2a713baa58345b8bd01f752d74ca7f2'
                        key: {
                            sys_security_acl: '9efb0a2b493b4fc48b497750734a875c'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e348f8a228274f7c8563e605e17c396e'
                        key: {
                            document_key: '6f87f238d94649e7bd02a14720d601a3'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e3779c058ff943c5a413595cf260e0fa'
                        key: {
                            sys_ui_section: {
                                id: '008be5c1fb8d4e60b701b9b11172eec3'
                                key: {
                                    name: 'x_1371958_test_jso_training_session'
                                    caption: 'General'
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
                        table: 'sys_variable_value'
                        id: 'e514c43d254a4df18657060f5b97c9b3'
                        key: {
                            document_key: '73a24dbba67b413e901032beafd14118'
                            variable: 'b86c0427531000109e02ddeeff7b1227'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e606504663c74281bdf42ce91ce0131b'
                        key: {
                            sys_security_acl: '9ddc0a981e574c049feade54c49e1676'
                            sys_user_role: {
                                id: '33a3528dceba48aabdb1b930478f864b'
                                key: {
                                    name: 'x_1371958_test_jso.training_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e87925ebf5754ff38c0104c921336fa6'
                        key: {
                            document_key: 'aff896841171420ba0880e726ee39e01'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e8e8acc47f3047ecad3e88847401c72f'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'status'
                            value: 'planned'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ecdde2350deb46749c3ab06bbfa7003b'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                            element: 'duration'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ee13afb3add84c6a8391cf4e00fd60da'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ee9de297d3294bef9364065f5185d1ff'
                        key: {
                            sys_ui_section: {
                                id: '89bc3c4ba8fd4f7eb69268faea749e9c'
                                key: {
                                    name: 'x_1371958_test_jso_training_course'
                                    caption: 'General'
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
                        table: 'sys_security_acl_role'
                        id: 'efa8de8d30fd478699575aa554badded'
                        key: {
                            sys_security_acl: '9ddc0a981e574c049feade54c49e1676'
                            sys_user_role: {
                                id: 'd3adcac70ac54b3099948b5521c77aab'
                                key: {
                                    name: 'x_1371958_test_jso.training_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'efe237dcacd04ce6b844c21b0f1cd971'
                        key: {
                            name: 'x_1371958_test_jso_enrollment'
                            element: 'request_date'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f268684444504d25a09e5e85cc2fd847'
                        key: {
                            document_key: 'e0a781404f374455aea9fed4a173300a'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'f34c45471aae419d97a2385c70a1c083'
                        key: {
                            dashboard: '50f39c343bce4928b7da881b3f6a39d2'
                            dashboard_tab: '20c2f374e0464e0881859ce274d0615e'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f34d91b2a4f6406880619e1a1b982175'
                        key: {
                            name: 'x_1371958_test_jso_training_session'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f61a0edebfb344e393e6d8fd5b7a6b5a'
                        key: {
                            sys_ui_section: {
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approval_date'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f6961b090321474982d96cefd82a9d3d'
                        key: {
                            document_key: '0838a3c3ffbc46ed9c4d0e484b0dce33'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f890cc39eb904f1b822d8700776e4188'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'rating'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f9e2b936cd4748838b312eea13a3b175'
                        key: {
                            name: 'x_1371958_test_jso_training_course'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fa204e9c15aa4593a29796da10a9500f'
                        key: {
                            sys_security_acl: 'fcfb7374525f431ab19d4e0b7500ef3b'
                            sys_user_role: {
                                id: '51d50285f49446048e9ea345460cc9bf'
                                key: {
                                    name: 'x_1371958_test_jso.training_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fb13f096a264467788200274c6fa54ef'
                        key: {
                            document_key: '0838a3c3ffbc46ed9c4d0e484b0dce33'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fc0def0c3b4d449db2ac0a3366088dde'
                        key: {
                            name: 'x_1371958_test_jso_feedback'
                            element: 'comment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'feb5d0a22a014c939189867d78abb6c4'
                        key: {
                            sys_ui_section: {
                                id: '57703aaef4844cee8cf6dd5b50e38857'
                                key: {
                                    name: 'x_1371958_test_jso_enrollment'
                                    caption: 'General'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'session'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ff724b3d8d3240a78c37e7a6397333cb'
                        key: {
                            document_key: 'eeade45ea9af445180a75f62559519ac'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                ]
            }
        }
    }
}
