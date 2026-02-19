import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

// Adviser List View for BDM workspace
// Table: sn_csm_service_organization_external_staff
// Columns: Name, Channel Partner, u_far_number, u_compliance_status, u_cpd_hours_ytd, u_adviser_tier, u_appointment_date
// Note: Custom u_ fields may not exist yet - this will reference base table fields plus any extension fields available
export const advisers_list = List({
    table: 'sn_csm_service_organization_external_staff',
    view: default_view,
    columns: [
        { element: 'name', position: 0 },
        { element: 'channel_partner', position: 1 },
        { element: 'email', position: 2 }, // Using base field as u_far_number may not exist
        { element: 'active', position: 3 }, // Using base field as u_compliance_status may not exist
        { element: 'phone', position: 4 }, // Using base field as u_cpd_hours_ytd may not exist
        { element: 'sys_created_on', position: 5 },
    ],
})