import { gs, GlideRecord } from '@servicenow/glide';

/**
 * Notify BDM on Compliance Status Change
 * Sends email notification to BDM when compliance status changes to Non-Compliant or At Risk.
 * @param {Object} current - Current record
 * @param {Object} previous - Previous record
 */
export function notifyBDMOnComplianceStatusChange(current, previous) {
    const newStatus = current.getValue('x_snc_acenda_crm_e_u_compliance_status');
    const oldStatus = previous.getValue('x_snc_acenda_crm_e_u_compliance_status');
    if ((newStatus === 'non_compliant' || newStatus === 'at_risk') && newStatus !== oldStatus) {
        // Traverse relationship: current.channel_partner.service_organization.enterprise_partner_manager
        const channelPartner = current.getValue('channel_partner');
        if (channelPartner) {
            const cpGR = new GlideRecord('service_organization');
            cpGR.get(channelPartner);
            const enterprisePartnerManager = cpGR.getValue('enterprise_partner_manager');
            if (enterprisePartnerManager) {
                const bdmGR = new GlideRecord('sys_user');
                bdmGR.get(enterprisePartnerManager);
                const adviserName = current.getValue('name');
                const channelPartnerName = cpGR.getValue('name');
                const email = bdmGR.getValue('email');
                if (email) {
                    gs.eventQueue('compliance.status.changed', current, email, `${adviserName} (${channelPartnerName}) compliance status: ${newStatus}`);
                }
            }
        }
    }
}
