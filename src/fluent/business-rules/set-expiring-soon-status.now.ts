import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { setExpiringSoonStatus } from '../../server/accreditation_status_logic.js'

BusinessRule({
    $id: Now.ID['br_expiring_soon'],
    name: 'Set Expiring Soon Status',
    table: 'x_snc_acenda_crm_e_adviser_accreditation',
    when: 'before',
    action: ['update'],
    script: setExpiringSoonStatus,
    order: 100,
    active: true,
    description: 'If expiry_date is within 30 days of today AND status is Active, set status to Expiring Soon.'
})
