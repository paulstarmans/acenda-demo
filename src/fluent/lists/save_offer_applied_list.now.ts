import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

export const save_offer_applied_list = List({
    table: 'x_snc_acenda_crm_e_save_offer_applied',
    view: default_view,
    columns: [
        { element: 'number', position: 0 },
        { element: 'x_snc_acenda_crm_e_customer', position: 1 },
        { element: 'x_snc_acenda_crm_e_offer', position: 2 },
        { element: 'x_snc_acenda_crm_e_offer_value', position: 3 },
        { element: 'x_snc_acenda_crm_e_status', position: 4 },
        { element: 'x_snc_acenda_crm_e_requested_by', position: 5 },
        { element: 'x_snc_acenda_crm_e_requested_date', position: 6 },
        { element: 'x_snc_acenda_crm_e_expiry_date', position: 7 },
    ],
})