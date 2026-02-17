import { GlideDateTime, gs } from '@servicenow/glide';

/**
 * Checks and updates status for accreditation record based on expiry_date.
 * @param {Object} current - Current record
 * @param {Object} previous - Previous record
 */
export function setExpiringSoonStatus(current, previous) {
    const expiryDate = current.getValue('x_snc_acenda_crm_e_expiry_date');
    const status = current.getValue('x_snc_acenda_crm_e_status');
    if (!expiryDate || status !== 'active') return;

    const today = new GlideDateTime();
    const expiry = new GlideDateTime(expiryDate);
    const daysDiff = Math.floor((expiry.getNumericValue() - today.getNumericValue()) / (1000 * 60 * 60 * 24));
    if (daysDiff <= 30 && daysDiff >= 0) {
        current.setValue('x_snc_acenda_crm_e_status', 'expiring_soon');
    }
}

export function setExpiredStatus(current, previous) {
    const expiryDate = current.getValue('x_snc_acenda_crm_e_expiry_date');
    const status = current.getValue('x_snc_acenda_crm_e_status');
    if (!expiryDate || status === 'suspended') return;

    const today = new GlideDateTime();
    const expiry = new GlideDateTime(expiryDate);
    if (expiry.getNumericValue() < today.getNumericValue()) {
        current.setValue('x_snc_acenda_crm_e_status', 'expired');
    }
}
