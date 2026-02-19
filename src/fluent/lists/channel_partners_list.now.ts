import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

// Channel Partner List View for BDM workspace
// Table: sn_prm_channel_partner
// Columns: Name, Service Organization, State, Active, Number of Advisers
export const channel_partners_list = List({
    table: 'sn_prm_channel_partner',
    view: default_view,
    columns: [
        { element: 'name', position: 0 },
        { element: 'service_organization', position: 1 },
        { element: 'state', position: 2 },
        { element: 'active', position: 3 },
        { element: 'sys_created_on', position: 4 },
    ],
})