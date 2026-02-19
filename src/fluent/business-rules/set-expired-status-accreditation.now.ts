import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { setExpiredStatus } from '../../server/accreditation_status_logic.js'

BusinessRule({
    $id: Now.ID['br_expired_accreditation'],
    name: 'Set Expired Status',
    table: 'x_snc_acenda_crm_e_adviser_accreditation',
    when: 'before',
    action: ['update'],
    script: setExpiredStatus,
    order: 100,
    active: true,
    description: 'If expiry_date < today AND status is not Suspended, set status to Expired.'
})