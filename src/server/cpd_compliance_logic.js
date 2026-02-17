import { gs } from '@servicenow/glide';

/**
 * CPD Compliance Status Calculator
 * Updates compliance status based on CPD hours.
 * @param {Object} current - Current record
 * @param {Object} previous - Previous record
 */
export function cpdComplianceStatusCalculator(current, previous) {
    const ytd = parseFloat(current.getValue('x_snc_acenda_crm_e_u_cpd_hours_ytd')) || 0;
    const required = parseFloat(current.getValue('x_snc_acenda_crm_e_u_cpd_hours_required')) || 40;
    let newStatus = 'non_compliant';
    if (ytd >= required) {
        newStatus = 'compliant';
    } else if (ytd >= required * 0.75) {
        newStatus = 'at_risk';
    }
    current.setValue('x_snc_acenda_crm_e_u_compliance_status', newStatus);
}
