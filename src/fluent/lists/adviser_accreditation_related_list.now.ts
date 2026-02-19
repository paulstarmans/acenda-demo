import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

export const adviser_accreditation_related_list = List({
    table: 'x_snc_acenda_crm_e_adviser_accreditation',
    view: default_view,
    parent: 'sn_csm_service_organization_external_staff',
    relationship: 'x_snc_acenda_crm_e_adviser',
    columns: [
        { element: 'x_snc_acenda_crm_e_product_type', position: 0 },
        { element: 'x_snc_acenda_crm_e_accreditation_date', position: 1 },
        { element: 'x_snc_acenda_crm_e_expiry_date', position: 2 },
        { element: 'x_snc_acenda_crm_e_status', position: 3 },
        { element: 'x_snc_acenda_crm_e_certificate_number', position: 4 },
    ],
})