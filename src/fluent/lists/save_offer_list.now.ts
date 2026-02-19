import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

export const save_offer_list = List({
    table: 'x_snc_acenda_crm_e_save_offer',
    view: default_view,
    columns: [
        { element: 'x_snc_acenda_crm_e_offer_code', position: 0 },
        { element: 'x_snc_acenda_crm_e_offer_name', position: 1 },
        { element: 'x_snc_acenda_crm_e_offer_type', position: 2 },
        { element: 'x_snc_acenda_crm_e_max_value', position: 3 },
        { element: 'x_snc_acenda_crm_e_approval_threshold', position: 4 },
        { element: 'x_snc_acenda_crm_e_active', position: 5 },
    ],
})