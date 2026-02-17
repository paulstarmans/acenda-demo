import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

export const adviser_accreditation_list = List({
    table: 'x_snc_acenda_crm_e_adviser_accreditation',
    view: default_view,
    columns: [
        { element: 'x_snc_acenda_crm_e_adviser', position: 0 },
        { element: 'x_snc_acenda_crm_e_product_type', position: 1 },
        { element: 'x_snc_acenda_crm_e_status', position: 2 },
        { element: 'x_snc_acenda_crm_e_expiry_date', position: 3 },
    ],
})
