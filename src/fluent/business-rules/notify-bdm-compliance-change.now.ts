import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { notifyBDMOnComplianceChange } from '../../server/cpd_compliance_logic.js'

BusinessRule({
    $id: Now.ID['notify_bdm_compliance_change'],
    name: 'Notify BDM on Compliance Status Change',
    table: 'sn_csm_service_organization_external_staff',
    when: 'after',
    action: ['update'],
    condition: 'current.u_compliance_status.changes() && (current.u_compliance_status == "at_risk" || current.u_compliance_status == "non_compliant")',
    script: notifyBDMOnComplianceChange,
    order: 200,
    active: true,
    description: 'Send email notification to BDM when adviser compliance status changes to at_risk or non_compliant'
})