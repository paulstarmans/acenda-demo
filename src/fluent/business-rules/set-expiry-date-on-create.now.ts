import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { setExpiryDateOnCreate } from '../../server/save_offer_applied_logic.js'

BusinessRule({
    $id: Now.ID['set_expiry_date_on_create'],
    name: 'Set Expiry Date on Create',
    table: 'x_snc_acenda_crm_e_save_offer_applied',
    when: 'before',
    action: ['insert'],
    script: setExpiryDateOnCreate,
    order: 100,
    active: true,
    description: 'Set expiry_date = today + offer.validity_days when creating save offer applied record'
})