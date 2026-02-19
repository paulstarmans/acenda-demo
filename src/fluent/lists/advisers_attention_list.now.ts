import '@servicenow/sdk/global'
import { List, default_view } from '@servicenow/sdk/core'

// Advisers requiring attention for BDM dashboard
// This will be used for the "Advisers Requiring Attention" component
// Filters will be applied programmatically in the UI component
export const advisers_attention_list = List({
    table: 'sn_csm_service_organization_external_staff',
    view: default_view,
    columns: [
        { element: 'name', position: 0 },
        { element: 'channel_partner', position: 1 },
        { element: 'email', position: 2 },
        { element: 'active', position: 3 },
        { element: 'sys_updated_on', position: 4 },
    ],
})