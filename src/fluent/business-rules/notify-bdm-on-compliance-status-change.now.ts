import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { notifyBDMOnComplianceStatusChange } from '../../server/notify_bdm_on_compliance_status_change.js'

BusinessRule({
    $id: Now.ID['br_notify_bdm'],
    name: 'Notify BDM on Compliance Status Change',
    table: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff',
    when: 'after',
    action: ['update'],
    script: notifyBDMOnComplianceStatusChange,
    order: 110,
    active: true,
    description: 'Sends email notification to BDM when compliance status changes to Non-Compliant or At Risk.'
})
