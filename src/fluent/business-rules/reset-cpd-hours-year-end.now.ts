import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { resetCPDHoursOnYearEnd } from '../../server/cpd_compliance_logic.js'

BusinessRule({
    $id: Now.ID['reset_cpd_hours_year_end'],
    name: 'Reset CPD Hours on Year End',
    table: 'sn_csm_service_organization_external_staff',
    when: 'before',
    action: ['update'],
    condition: 'current.u_cpd_year_end.changes() && gs.dateCompare(current.u_cpd_year_end, gs.nowDate()) < 0',
    script: resetCPDHoursOnYearEnd,
    order: 50,
    active: true,
    description: 'Reset CPD hours to 0 and set new year end date when CPD year end date is in the past'
})