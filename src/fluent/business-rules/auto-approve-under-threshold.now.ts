import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { autoApproveUnderThreshold } from '../../server/save_offer_applied_logic.js'

BusinessRule({
    $id: Now.ID['auto_approve_under_threshold'],
    name: 'Auto-Approve Under Threshold',
    table: 'x_snc_acenda_crm_e_save_offer_applied',
    when: 'before',
    action: ['insert'],
    condition: 'current.x_snc_acenda_crm_e_offer_value <= current.x_snc_acenda_crm_e_offer.x_snc_acenda_crm_e_approval_threshold && current.x_snc_acenda_crm_e_offer.x_snc_acenda_crm_e_approval_threshold > 0',
    script: autoApproveUnderThreshold,
    order: 200,
    active: true,
    description: 'Auto-approve save offer if value is under the approval threshold'
})