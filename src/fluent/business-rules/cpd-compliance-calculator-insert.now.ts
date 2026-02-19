import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { calculateCPDComplianceStatus } from '../../server/cpd_compliance_logic.js'

BusinessRule({
    $id: Now.ID['cpd_compliance_calculator_insert'],
    name: 'CPD Compliance Status Calculator - On Insert',
    table: 'sn_csm_service_organization_external_staff',
    when: 'before',
    action: ['insert'],
    condition: 'current.u_cpd_hours_ytd != ""',
    script: calculateCPDComplianceStatus,
    order: 100,
    active: true,
    description: 'Calculate CPD compliance status on record creation when CPD hours YTD is not empty'
})