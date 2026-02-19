import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'

export function setExpiryDateOnCreate(current) {
    if (!current.x_snc_acenda_crm_e_offer || !current.x_snc_acenda_crm_e_offer.x_snc_acenda_crm_e_validity_days) {
        return;
    }
    
    const validityDays = parseInt(current.x_snc_acenda_crm_e_offer.x_snc_acenda_crm_e_validity_days) || 30;
    
    // Calculate expiry date
    const today = new GlideDateTime();
    today.addDaysUTC(validityDays);
    
    current.x_snc_acenda_crm_e_expiry_date = today.getDate().toString();
    
    gs.info('Save Offer Applied: Set expiry date to ' + current.x_snc_acenda_crm_e_expiry_date + ' for offer ' + current.x_snc_acenda_crm_e_offer.x_snc_acenda_crm_e_offer_code);
}

export function autoApproveUnderThreshold(current) {
    if (!current.x_snc_acenda_crm_e_offer) {
        return;
    }
    
    const offerValue = parseFloat(current.x_snc_acenda_crm_e_offer_value) || 0;
    const approvalThreshold = parseFloat(current.x_snc_acenda_crm_e_offer.x_snc_acenda_crm_e_approval_threshold) || 0;
    
    // Check if auto-approval conditions are met
    if (approvalThreshold > 0 && offerValue <= approvalThreshold) {
        current.x_snc_acenda_crm_e_status = 'approved';
        current.x_snc_acenda_crm_e_approved_by = gs.getUserID();
        
        const now = new GlideDateTime();
        current.x_snc_acenda_crm_e_approval_date = now.getDisplayValue();
        
        gs.info('Save Offer Applied: Auto-approved offer ' + current.x_snc_acenda_crm_e_offer.x_snc_acenda_crm_e_offer_code + 
                ' with value $' + offerValue + ' (threshold: $' + approvalThreshold + ')');
    }
}

export function setExpiredStatus(current) {
    if (current.x_snc_acenda_crm_e_status != 'pending_approval') {
        return;
    }
    
    if (!current.x_snc_acenda_crm_e_expiry_date) {
        return;
    }
    
    const today = new GlideDateTime();
    const expiryDate = new GlideDateTime();
    expiryDate.setValue(current.x_snc_acenda_crm_e_expiry_date);
    
    if (expiryDate.before(today)) {
        current.x_snc_acenda_crm_e_status = 'expired';
        gs.info('Save Offer Applied: Set status to expired for offer ' + current.number + ' (expiry date: ' + current.x_snc_acenda_crm_e_expiry_date + ')');
    }
}