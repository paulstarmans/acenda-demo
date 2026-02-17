import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { dailyAccreditationStatusCheck } from '../../server/daily_accreditation_status_job.js'

BusinessRule({
    $id: Now.ID['br_daily_job'],
    name: 'Daily Accreditation Status Check',
    table: 'x_snc_acenda_crm_e_adviser_accreditation',
    when: 'async',
    action: ['update'],
    script: dailyAccreditationStatusCheck,
    order: 120,
    active: true,
    description: 'Scheduled job to update accreditation statuses and send notifications. Intended to run daily at 6:00 AM.'
})
