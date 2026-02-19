import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { calculateCPDComplianceStatus } from '../../server/cpd_compliance_logic.js'

BusinessRule({
    $id: Now.ID['cpd_compliance_calculator'],
    name: 'CPD Compliance Status Calculator',
    table: 'sn_csm_service_organization_external_staff',
    when: 'before',
    action: ['update'],
    condition: 'current.u_cpd_hours_ytd.changes()',
    script: calculateCPDComplianceStatus,
    order: 100,
    active: true,
    description: 'Calculate CPD compliance status when CPD hours YTD changes'
})