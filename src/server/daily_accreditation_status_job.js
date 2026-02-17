import { GlideRecord, GlideDateTime, gs } from '@servicenow/glide';

/**
 * Daily Accreditation Status Check
 * Runs daily at 6:00 AM. Updates status and sends email notification if status changes to Expiring Soon.
 */
export function dailyAccreditationStatusCheck() {
    const table = 'x_snc_acenda_crm_e_adviser_accreditation';
    const gr = new GlideRecord(table);
    gr.query();
    while (gr.next()) {
        const expiryDate = gr.getValue('x_snc_acenda_crm_e_expiry_date');
        const status = gr.getValue('x_snc_acenda_crm_e_status');
        if (!expiryDate) continue;

        const today = new GlideDateTime();
        const expiry = new GlideDateTime(expiryDate);
        const daysDiff = Math.floor((expiry.getNumericValue() - today.getNumericValue()) / (1000 * 60 * 60 * 24));
        let newStatus = status;
        if (daysDiff <= 30 && daysDiff >= 0 && status === 'active') {
            newStatus = 'expiring_soon';
        } else if (expiry.getNumericValue() < today.getNumericValue() && status !== 'suspended') {
            newStatus = 'expired';
        }
        if (newStatus !== status) {
            gr.setValue('x_snc_acenda_crm_e_status', newStatus);
            gr.update();
            if (newStatus === 'expiring_soon') {
                // Send email notification to adviser.user
                const adviser = gr.getValue('x_snc_acenda_crm_e_adviser');
                if (adviser) {
                    const adviserGR = new GlideRecord('sn_csm_service_organization_external_staff');
                    adviserGR.get(adviser);
                    const userSysId = adviserGR.getValue('user');
                    if (userSysId) {
                        gs.eventQueue('accreditation.expiring_soon', gr, userSysId);
                    }
                }
            }
        }
    }
}
