import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { dailyCPDComplianceCheck } from '../../server/daily_cpd_compliance_check.js'

// Note: This creates a business rule that can be converted to a scheduled job
// The actual scheduled job needs to be created manually in ServiceNow
// Schedule: Daily at 7:00 AM
BusinessRule({
    $id: Now.ID['daily_cpd_compliance_check_job'],
    name: 'Daily CPD Compliance Check Job',
    table: 'sys_trigger', // Temporary table - this will be used as reference for scheduled script
    when: 'async',
    action: ['insert'],
    script: dailyCPDComplianceCheck,
    active: false, // Set to false since this is a template for scheduled job
    description: 'Daily scheduled job to check and update CPD compliance status for all active advisers. Run daily at 7:00 AM.',
    $meta: {
        installMethod: 'demo'
    }
})