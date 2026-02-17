import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

export const alva_pennington_workspace_view = List({
    table: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff',
    view: default_view,
    columns: [
        { element: 'name', position: 0 },
        { element: 'channel_partner', position: 1 },
        { element: 'x_snc_acenda_crm_e_u_far_number', position: 2 },
        { element: 'x_snc_acenda_crm_e_u_authority_level', position: 3 },
        { element: 'x_snc_acenda_crm_e_u_compliance_status', position: 4 },
        { element: 'x_snc_acenda_crm_e_u_cpd_hours_ytd', position: 5 },
        { element: 'x_snc_acenda_crm_e_u_cpd_hours_required', position: 6 },
        { element: 'x_snc_acenda_crm_e_u_adviser_tier', position: 7 },
        { element: 'x_snc_acenda_crm_e_u_appointment_date', position: 8 },
    ],
})
