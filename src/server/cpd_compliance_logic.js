import { gs, GlideEmailOutbound, GlideDateTime } from '@servicenow/glide'

export function calculateCPDComplianceStatus(current) {
    const cpdHoursYtd = parseInt(current.u_cpd_hours_ytd) || 0;
    const cpdHoursRequired = parseInt(current.u_cpd_hours_required) || 0;
    
    if (cpdHoursRequired === 0) {
        return; // No calculation needed if no hours required
    }
    
    if (cpdHoursYtd >= cpdHoursRequired) {
        current.u_compliance_status = 'compliant';
    } else if (cpdHoursYtd >= (cpdHoursRequired * 0.75)) {
        current.u_compliance_status = 'at_risk';
    } else {
        current.u_compliance_status = 'non_compliant';
    }
}

export function notifyBDMOnComplianceChange(current, previous) {
    // Check if compliance status changed to at_risk or non_compliant
    if (!previous || current.u_compliance_status == previous.u_compliance_status) {
        return;
    }
    
    if (current.u_compliance_status != 'at_risk' && current.u_compliance_status != 'non_compliant') {
        return;
    }
    
    // Get BDM by traversing the relationship
    const bdm = current.channel_partner.service_organization.enterprise_partner_manager;
    
    if (!bdm || !bdm.email) {
        gs.warn('CPD Compliance: No BDM email found for adviser ' + current.name);
        return;
    }
    
    // Send email notification
    const mail = new GlideEmailOutbound();
    mail.setTo(bdm.email.toString());
    mail.setSubject('Adviser Compliance Alert: ' + current.name + ' is now ' + current.u_compliance_status.getDisplayValue());
    
    const body = `Dear ${bdm.first_name},

Adviser ${current.name} from ${current.channel_partner.name} has a compliance status change:

Status: ${current.u_compliance_status.getDisplayValue()}
CPD Hours Completed: ${current.u_cpd_hours_ytd}
CPD Hours Required: ${current.u_cpd_hours_required}
CPD Year End: ${current.u_cpd_year_end}

Please follow up to ensure compliance requirements are met.

View Adviser Record: https://${gs.getProperty('instance_name')}.service-now.com/nav_to.do?uri=sn_csm_service_organization_external_staff.do?sys_id=${current.sys_id}

Best regards,
System Notification`;
    
    mail.setBody(body);
    mail.send();
    
    gs.info('CPD Compliance notification sent to BDM ' + bdm.name + ' for adviser ' + current.name);
}

export function resetCPDHoursOnYearEnd(current) {
    const now = new GlideDateTime();
    const yearEndDate = new GlideDateTime();
    yearEndDate.setValue(current.u_cpd_year_end);
    
    if (yearEndDate.before(now)) {
        // Reset CPD hours
        current.u_cpd_hours_ytd = 0;
        
        // Set new year end date (one year from today)
        const newYearEnd = new GlideDateTime();
        newYearEnd.addYears(1);
        current.u_cpd_year_end = newYearEnd.getDate().toString();
        
        // Recalculate compliance status
        calculateCPDComplianceStatus(current);
        
        gs.info('CPD hours reset for adviser ' + current.name + ' due to year end');
    }
}