# CPD Compliance Management Implementation Guide

## Overview
This document describes the CPD (Continuing Professional Development) compliance management system implemented for the 'Acenda CRM Extensions' ServiceNow application. The system automatically tracks and manages adviser CPD compliance status and sends notifications to Business Development Managers (BDMs).

## Prerequisites

### Required Fields on sn_csm_service_organization_external_staff Table
The following custom fields must be added to the `sn_csm_service_organization_external_staff` table:

| Field Name | Type | Label | Required | Description |
|------------|------|-------|----------|-------------|
| `u_cpd_hours_ytd` | Integer | CPD Hours YTD | No | Current year's completed CPD hours |
| `u_cpd_hours_required` | Integer | CPD Hours Required | No | Required CPD hours per year |
| `u_compliance_status` | Choice | Compliance Status | No | Current compliance status |
| `u_cpd_year_end` | Date | CPD Year End | No | Date when CPD year ends |

### Compliance Status Choice Values
The `u_compliance_status` field should have these choice values:
- `compliant` - Compliant
- `at_risk` - At Risk  
- `non_compliant` - Non Compliant

## Business Rules Implemented

### 1. CPD Compliance Status Calculator (Before Update)
- **File**: `src/fluent/business-rules/cpd-compliance-calculator.now.ts`
- **Trigger**: When `u_cpd_hours_ytd` changes on update
- **Logic**: 
  - If CPD hours YTD ≥ required hours: status = 'compliant'
  - If CPD hours YTD ≥ 75% of required hours: status = 'at_risk' 
  - Otherwise: status = 'non_compliant'

### 2. CPD Compliance Status Calculator - On Insert (Before Insert)
- **File**: `src/fluent/business-rules/cpd-compliance-calculator-insert.now.ts`
- **Trigger**: When record is created and `u_cpd_hours_ytd` is not empty
- **Logic**: Same calculation logic as above

### 3. Notify BDM on Compliance Status Change (After Update)
- **File**: `src/fluent/business-rules/notify-bdm-compliance-change.now.ts`
- **Trigger**: When `u_compliance_status` changes to 'at_risk' or 'non_compliant'
- **Logic**: 
  - Traverses relationship to find BDM: `current.channel_partner.service_organization.enterprise_partner_manager`
  - Sends email notification with adviser details and compliance status

### 4. Reset CPD Hours on Year End (Before Update)
- **File**: `src/fluent/business-rules/reset-cpd-hours-year-end.now.ts`
- **Trigger**: When `u_cpd_year_end` changes and the date is in the past
- **Logic**:
  - Sets `u_cpd_hours_ytd` to 0
  - Sets `u_cpd_year_end` to one year from today
  - Recalculates compliance status

## Scheduled Job

### Daily CPD Compliance Check
- **File**: `src/server/daily_cpd_compliance_check.js`
- **Schedule**: Should be configured to run daily at 7:00 AM
- **Logic**:
  - Queries all active external staff records
  - Checks for expired CPD year end dates and resets hours
  - Recalculates compliance status for all records
  - Logs summary of updated records

**Manual Setup Required**: Create a scheduled script execution job in ServiceNow:
1. Navigate to **System Definition > Scheduled Jobs**
2. Create new scheduled script execution
3. Set name: "Daily CPD Compliance Check"
4. Set schedule: Daily at 7:00 AM
5. Set script: Import and call `dailyCPDComplianceCheck()` function

## Email Notification Template

The system sends automatic email notifications to BDMs when adviser compliance status changes to 'at_risk' or 'non_compliant'.

### Email Details:
- **Subject**: "Adviser Compliance Alert: [Adviser Name] is now [Status]"
- **Recipient**: BDM email (via relationship traversal)
- **Content**: Includes adviser details, compliance status, CPD hours, and direct link to adviser record

## Server-Side Scripts

### cpd_compliance_logic.js
Contains the core business logic functions:
- `calculateCPDComplianceStatus(current)` - Calculates and sets compliance status
- `notifyBDMOnComplianceChange(current, previous)` - Sends email notifications to BDMs
- `resetCPDHoursOnYearEnd(current)` - Resets CPD hours when year ends

### daily_cpd_compliance_check.js
Contains the scheduled job logic:
- `dailyCPDComplianceCheck()` - Main function for daily compliance checking

## Testing and Validation

### Test Scenarios
1. **Compliance Calculation**:
   - Update adviser's CPD hours and verify status calculation
   - Test with different hour values (0%, 50%, 75%, 100% of required)

2. **Email Notifications**:
   - Change compliance status to 'at_risk' or 'non_compliant'
   - Verify BDM receives email notification
   - Check email content accuracy

3. **Year End Reset**:
   - Set CPD year end date in the past
   - Update record and verify hours reset to 0
   - Verify new year end date is set correctly

4. **Scheduled Job**:
   - Run daily compliance check manually
   - Verify correct records are updated
   - Check system logs for job execution summary

## Relationship Dependencies

The notification system requires these relationship paths to exist:
```
sn_csm_service_organization_external_staff
  └── channel_partner (Reference)
      └── service_organization (Reference)
          └── enterprise_partner_manager (Reference to User)
```

## Installation Notes

1. All business rules are automatically installed with the application
2. The scheduled job requires manual setup (see above)
3. Custom fields on `sn_csm_service_organization_external_staff` must be created manually
4. Verify relationship paths exist for BDM notifications

## Troubleshooting

### Common Issues:
1. **Email notifications not sent**: 
   - Check BDM email relationship path
   - Verify email configuration in ServiceNow

2. **Compliance status not calculated**:
   - Verify custom fields exist and have correct values
   - Check business rule conditions and order

3. **Scheduled job not running**:
   - Verify job is created and scheduled correctly
   - Check system logs for execution errors

## Maintenance

### Regular Tasks:
- Monitor scheduled job execution logs
- Verify email delivery success rates
- Review compliance calculation accuracy
- Update business rules if compliance requirements change

---

*Last updated: December 2024*
*Version: 1.0*