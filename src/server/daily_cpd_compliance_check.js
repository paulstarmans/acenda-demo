import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'

export function dailyCPDComplianceCheck() {
    let recordsUpdated = 0;
    let recordsReset = 0;
    
    const gr = new GlideRecord('sn_csm_service_organization_external_staff');
    gr.addQuery('active', true);
    gr.query();
    
    while (gr.next()) {
        let updated = false;
        const now = new GlideDateTime();
        
        // Check if CPD year end has passed
        if (gr.u_cpd_year_end && gr.u_cpd_year_end != '') {
            const yearEndDate = new GlideDateTime();
            yearEndDate.setValue(gr.u_cpd_year_end);
            
            if (yearEndDate.before(now)) {
                // Reset CPD hours
                gr.u_cpd_hours_ytd = 0;
                
                // Set new year end date (one year from today)
                const newYearEnd = new GlideDateTime();
                newYearEnd.addYears(1);
                gr.u_cpd_year_end = newYearEnd.getDate().toString();
                
                recordsReset++;
                updated = true;
            }
        }
        
        // Recalculate compliance status
        const cpdHoursYtd = parseInt(gr.u_cpd_hours_ytd) || 0;
        const cpdHoursRequired = parseInt(gr.u_cpd_hours_required) || 0;
        
        if (cpdHoursRequired > 0) {
            let newStatus = '';
            
            if (cpdHoursYtd >= cpdHoursRequired) {
                newStatus = 'compliant';
            } else if (cpdHoursYtd >= (cpdHoursRequired * 0.75)) {
                newStatus = 'at_risk';
            } else {
                newStatus = 'non_compliant';
            }
            
            if (gr.u_compliance_status != newStatus) {
                gr.u_compliance_status = newStatus;
                updated = true;
            }
        }
        
        if (updated) {
            gr.update();
            recordsUpdated++;
        }
    }
    
    gs.info(`Daily CPD Compliance Check completed: ${recordsUpdated} records updated, ${recordsReset} records had CPD hours reset`);
}