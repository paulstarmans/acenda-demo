import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { setExpiredStatus } from '../../server/save_offer_applied_logic.js'

BusinessRule({
    $id: Now.ID['br_expired_save_offer'],
    name: 'Set Expired Status - Save Offer',
    table: 'x_snc_acenda_crm_e_save_offer_applied',
    when: 'before',
    action: ['update'],
    condition: 'current.x_snc_acenda_crm_e_expiry_date < gs.nowDate() && current.x_snc_acenda_crm_e_status == "pending_approval"',
    script: setExpiredStatus,
    order: 100,
    active: true,
    description: 'Set status to expired if expiry date has passed and status is still pending approval'
})