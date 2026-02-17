import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { cpdComplianceStatusCalculator } from '../../server/cpd_compliance_logic.js'

BusinessRule({
    $id: Now.ID['br_cpd_compliance'],
    name: 'CPD Compliance Status Calculator',
    table: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff',
    when: 'before',
    action: ['update'],
    script: cpdComplianceStatusCalculator,
    order: 100,
    active: true,
    description: 'Updates compliance status based on CPD hours before update when CPD Hours YTD changes.'
})
