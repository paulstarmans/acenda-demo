import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import workspacePage from '../../client/index.html'

// BDM Partner Management Workspace UI Page
export const bdm_workspace_page = UiPage({
    $id: Now.ID['bdm-workspace-page'],
    endpoint: 'x_snc_acenda_crm_e_bdm_workspace.do',
    html: workspacePage,
    direct: true
})