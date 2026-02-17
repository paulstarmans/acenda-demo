import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '2aea6191f9f7408294d9e6ebf68d9198'
                    }
                    br_cpd_compliance: {
                        table: 'sys_script'
                        id: 'd906754f53cd4d56adb14c7f19bbab1a'
                    }
                    br_daily_job: {
                        table: 'sys_script'
                        id: '8613b7ccf3444bf38b5397b42ed4333f'
                    }
                    br_expired: {
                        table: 'sys_script'
                        id: 'd99004e59f14423da14d034b0b7a09d8'
                    }
                    br_expiring_soon: {
                        table: 'sys_script'
                        id: 'f21dfe5028aa427dbd37f2ddaab901aa'
                    }
                    br_notify_bdm: {
                        table: 'sys_script'
                        id: 'ff5b2b1eaf2340d7b0bb928362ec69b0'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '2aa974fbed314391b5871d8e0a9023dc'
                    }
                    src_server_accreditation_status_logic_js: {
                        table: 'sys_module'
                        id: 'd5ef060c68584723a4d9a0e439611bbc'
                    }
                    src_server_cpd_compliance_logic_js: {
                        table: 'sys_module'
                        id: '3316eb1ff69b4310b812f4c50cb2f2f2'
                    }
                    src_server_daily_accreditation_status_job_js: {
                        table: 'sys_module'
                        id: 'a89870ffb8124a7aa6b8a2cb4122832b'
                    }
                    src_server_notify_bdm_on_compliance_status_change_js: {
                        table: 'sys_module'
                        id: 'b971832fd2ca42f588d3e9cc5c367e7b'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice'
                        id: '07822f48a3d74223bb515ef08a8a8470'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                            value: 'trauma'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0ca05bc183734214964d3ac781464a69'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0cb9e75b00b24bad9f8e4d6a263be444'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_adviser_tier'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '11594b53b2124ef4b5a1e2e4eafb9c30'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_accreditation_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '12e255addfa541f3a4f568a701273041'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '15b0173bedd041979d7c9906d8093bf9'
                        key: {
                            list_id: {
                                id: '399fce92ab4049459797eac705a946f1'
                                key: {
                                    name: 'x_snc_acenda_crm_e_adviser_accreditation'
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
                            element: 'x_snc_acenda_crm_e_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1b2a81a07ff84c40ac272d665418af95'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d887995f63e4d59b492ee43018ab4be'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_cpd_year_end'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1dd62d3fb5d648cbbe7eee503ab12c09'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_compliance_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '20bd64e9c39f4e53ae009fbf540c23a2'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_adviser_tier'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '21bd3b3d8ca64faf88dba27ae7d4d0af'
                        key: {
                            list_id: {
                                id: '399fce92ab4049459797eac705a946f1'
                                key: {
                                    name: 'x_snc_acenda_crm_e_adviser_accreditation'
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
                            element: 'x_snc_acenda_crm_e_adviser'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '278bab8c69df469f8d8627f2f9578578'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_status'
                            value: 'suspended'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a8092a7b0734d79bb96e7ed7945ee1f'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2e18c6825d6c4bc5ae5e93af603f1d9a'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_far_number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '31fad103a4f1483d839968b3f8b7b503'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_last_asic_check'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3488ef08bc3d450ca30b425bc647ad8c'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_accrediting_body'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3892172343f9405dadef9d469c0d2db1'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_adviser'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '399fce92ab4049459797eac705a946f1'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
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
                        id: '3c6e120e0ab9408fbfcda3ebbdea1584'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3ffacee6cb6d4f0ba515779918cc8cc9'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_adviser_tier'
                            value: 'bronze'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '436afc18b32f4bbea7f7afc70f57d4dc'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_authority_level'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '43a42371d06f43788b51b9f1596e9347'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_expiry_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '453a4fbe6fb34fabae35cc06fec8f006'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_compliance_status'
                            value: 'at_risk'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4752b7d867364b46912daebfe9c3b621'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4832a1ae08b0432ea79a5c96b980c22e'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                            value: 'tpd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '49a84becee9446febcdcc37e9425bcd9'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_compliance_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4f4170e9defe4e51ae89170cd1bd84ac'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_adviser'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52f3ce478a954d71a9604b91305efea2'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_authority_level'
                            value: 'personal_risk'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '53bbbc21d0b546c68bd9f3abba8649e1'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'x_snc_acenda_crm_e_u_cpd_hours_ytd'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5577ebcd7f1e494dbc4cabd403264265'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_cpd_hours_ytd'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '566a2d3f60274a97b85372df77d20f17'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_compliance_status'
                            value: 'suspended'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5bd09660e7f3467685f27954fd52bf6f'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_last_asic_check'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5c11eee5dd8d471f9bfe87514984d1cf'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5d9d03cdcf14465093966af21d8d88c9'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'x_snc_acenda_crm_e_u_compliance_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '617624af4445479392cc55bc08a7578e'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_adviser_tier'
                            value: 'silver'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '627cd1df370d4992a42d8baf75abcec5'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '68dc643233fb474d871a1bb7eb5785d0'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_authority_level'
                            value: 'personal_risk_super'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b2df1f7e52349bf9afd0a39e1564610'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_cpd_year_end'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6e97b6a5ed694e7596393ccc187db69d'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                            value: 'life_insurance'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6f029437ae084301bcafda4e2ea224c7'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_appointment_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7014d7f8a4aa4a419efdedc042aeff18'
                        key: {
                            list_id: {
                                id: '399fce92ab4049459797eac705a946f1'
                                key: {
                                    name: 'x_snc_acenda_crm_e_adviser_accreditation'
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
                            element: 'x_snc_acenda_crm_e_product_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '72d88dd774fd4c2e924fbef0e6713d42'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_appointment_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '74af5da96c364cbead81ef76e6e17800'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '74e79b88b8af410cbb6780255bfccccf'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_certificate_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '753139ef60a144cc94950face59fb275'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_cpd_hours_ytd'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '77797cb51b864b1fb7258083060476b9'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'channel_partner'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7f271c6205a4452fa5e77dcbf755b214'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_authority_level'
                            value: 'personal_smsf'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '86534a7b316549d6b6a187562b55c565'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_accreditation_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8908193c7cb9444f948bdc52a3a7456f'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'x_snc_acenda_crm_e_u_appointment_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c954d5ad3fc452cb2783782ede68039'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_far_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '92c798ca456c4a2394f67b531aed5b2d'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                        table: 'sys_dictionary'
                        id: '9511f00224314a84babba6fe6c3d9e6d'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '952548a05abc4ab785b91acd52bbd98e'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                            value: 'super_accumulation'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '97b8a502be0742fca3af73c78c26081f'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'x_snc_acenda_crm_e_u_adviser_tier'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9b7a38ae1e684ee29e088e134a60ba52'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_authority_level'
                            value: 'general_advice'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9e1bdb0d8f7e44c8bdbb2f2108620ac0'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_authority_level'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a8702bb3da924f139427d287172db2ad'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_accrediting_body'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'adad7f1a1a3446c2b77dc8efe4fa6cb0'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_expiry_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b28c88b239c5490982b5a7cd865a2736'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b921079e8b3840da88a76bdeac06f098'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_adviser_tier'
                            value: 'gold'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bfccd399f79241ae830f80ce2cc4ac7a'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_adviser_tier'
                            value: 'platinum'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c22d68ccbf4b49929fd268bf499852af'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c4253adc90994c7f8985307b283e13a6'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                            value: 'super_pension'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c541e775cee84a2a80481841e7e29745'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_compliance_status'
                            value: 'non_compliant'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c748eeb7484f4182b3ae543d3406621f'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_authority_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c8765885e26a4b749c6525cc72cf26d5'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c93d4d3097db4169ae315f9a2b0d61c5'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_compliance_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cf5ae9e702444d8fb7efa744dbffee2c'
                        key: {
                            list_id: {
                                id: '399fce92ab4049459797eac705a946f1'
                                key: {
                                    name: 'x_snc_acenda_crm_e_adviser_accreditation'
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
                            element: 'x_snc_acenda_crm_e_expiry_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd0ac1a026cd143b9965b47dc56385463'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'x_snc_acenda_crm_e_u_cpd_hours_required'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd31658825b7e49e0af59c235d82e6890'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_status'
                            value: 'expired'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd3457c54d3274a7f86feb69d0154dbfe'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_certificate_number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd531b080623e4ba59b2e5f53d2162db2'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_adviser_tier'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'db603fe71b534121bf0e438086401e2a'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'x_snc_acenda_crm_e_u_authority_level'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e3a40b394d1548d1ac51cad73f9869ae'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e4a4920e37624bf1ade5c7a509af8a66'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_status'
                            value: 'active'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f0fe608890804d4695fe8a3252fa12e7'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_cpd_hours_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f266ba88b731466eb958c03ce0477d94'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_cpd_hours_required'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f3f4ee5c4c294393af1bfa666d0b5ee1'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'x_snc_acenda_crm_e_u_compliance_status'
                            value: 'compliant'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4094cea8ba94174a56b5b57e8e9f6a8'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_product_type'
                            value: 'income_protection'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f925e630f02145e899c62b070bf10ff8'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fb0a2132683c488db525b4d51a6eb107'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_status'
                            value: 'expiring_soon'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fb4c6be21f5e4ff4b390e5da245e327a'
                        key: {
                            name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'fb806275e76f40658128a4f7fd2f15bf'
                        key: {
                            list_id: {
                                id: '92c798ca456c4a2394f67b531aed5b2d'
                                key: {
                                    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff'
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
                            element: 'x_snc_acenda_crm_e_u_far_number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ff104482c3cd4df1ab733bfd96c08d77'
                        key: {
                            name: 'x_snc_acenda_crm_e_adviser_accreditation'
                            element: 'x_snc_acenda_crm_e_status'
                        }
                    },
                ]
            }
        }
    }
}
