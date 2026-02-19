//Add your Fluent APIs here and in other now.ts files under src/fluent

// Export tables
export * from './tables/x_snc_acenda_crm_adviser_accreditation.now'
export * from './tables/x_snc_acenda_crm_e_save_offer.now'
export * from './tables/x_snc_acenda_crm_e_save_offer_applied.now'

// Export lists
export * from './lists/adviser_accreditation_list.now'
export * from './lists/adviser_accreditation_related_list.now'
export * from './lists/advisers_list.now'
export * from './lists/advisers_attention_list.now'
export * from './lists/channel_partners_list.now'
export * from './lists/save_offer_list.now'
export * from './lists/save_offer_applied_list.now'
export * from './lists/save_offer_applied_related_list.now'

// Export business rules
export * from './business-rules/set-expired-status.now'
export * from './business-rules/set-expiring-soon-status.now'
export * from './business-rules/daily-accreditation-status-job.now'
export * from './business-rules/cpd-compliance-calculator.now'
export * from './business-rules/cpd-compliance-calculator-insert.now'
export * from './business-rules/notify-bdm-compliance-change.now'
export * from './business-rules/reset-cpd-hours-year-end.now'
export * from './business-rules/set-expiry-date-on-create.now'
export * from './business-rules/auto-approve-under-threshold.now'

// Export application menus
export * from './application-menus/bdm-partner-management.now'

// Export UI pages
export * from './ui-pages/bdm-workspace.now'

// Export records/sample data
export * from './records/save_offer_sample_data.now'
export * from './records/test_users_and_groups.now'
export * from './records/test_customers.now'