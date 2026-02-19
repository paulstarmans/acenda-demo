import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

export const save_offer_applied_customer_related_list = List({
    table: 'x_snc_acenda_crm_e_save_offer_applied',
    view: default_view,
    parent: 'csm_consumer',
    relationship: 'x_snc_acenda_crm_e_customer',
    columns: [
        { element: 'number', position: 0 },
        { element: 'x_snc_acenda_crm_e_policy_number', position: 1 },
        { element: 'x_snc_acenda_crm_e_offer', position: 2 },
        { element: 'x_snc_acenda_crm_e_offer_value', position: 3 },
        { element: 'x_snc_acenda_crm_e_status', position: 4 },
        { element: 'x_snc_acenda_crm_e_requested_date', position: 5 },
        { element: 'x_snc_acenda_crm_e_expiry_date', position: 6 },
    ],
})