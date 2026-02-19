# Technical Requirements for CPD Compliance Management

## Custom Field Setup Requirements

### sn_csm_service_organization_external_staff Table Modifications

The following custom fields must be added to the base ServiceNow table `sn_csm_service_organization_external_staff` to support CPD compliance management:

#### Field Specifications

| Field | Details |
|-------|---------|
| **Column Name** | `u_cpd_hours_ytd` |
| **Type** | Integer |
| **Label** | CPD Hours YTD |
| **Max Length** | 40 |
| **Default Value** | 0 |
| **Mandatory** | No |
| **Display** | Yes |

| Field | Details |
|-------|---------|
| **Column Name** | `u_cpd_hours_required` |
| **Type** | Integer |
| **Label** | CPD Hours Required |
| **Max Length** | 40 |
| **Default Value** | 40 |
| **Mandatory** | No |
| **Display** | Yes |

| Field | Details |
|-------|---------|
| **Column Name** | `u_compliance_status` |
| **Type** | Choice |
| **Label** | Compliance Status |
| **Choices** | See below |
| **Default Value** | compliant |
| **Mandatory** | No |
| **Display** | Yes |

| Field | Details |
|-------|---------|
| **Column Name** | `u_cpd_year_end` |
| **Type** | Date |
| **Label** | CPD Year End |
| **Mandatory** | No |
| **Display** | Yes |

#### Choice Values for u_compliance_status

| Value | Label | Sequence |
|-------|-------|----------|
| `compliant` | Compliant | 0 |
| `at_risk` | At Risk | 1 |
| `non_compliant` | Non Compliant | 2 |

## Manual Setup Instructions

### Step 1: Add Custom Fields

1. Navigate to **System Definition > Tables**
2. Search for and open `sn_csm_service_organization_external_staff`
3. In the **Columns** tab, create each field using the specifications above

### Step 2: Create Scheduled Job

1. Navigate to **System Definition > Scheduled Jobs**
2. Click **New**
3. Select **Scheduled Script Execution**
4. Fill in the details:
   - **Name**: Daily CPD Compliance Check
   - **Active**: true
   - **Run**: Daily
   - **Run time**: 07:00:00
   - **Time zone**: Your organization's timezone
   - **Script**:
   ```javascript
   // Import the compliance check function
   var complianceModule = require('x_snc_acenda_crm_e/daily_cpd_compliance_check');
   complianceModule.dailyCPDComplianceCheck();
   ```

### Step 3: Configure Form Layout

Add the new fields to the form layout for `sn_csm_service_organization_external_staff`:

1. Navigate to **System UI > Forms**
2. Search for forms on table `sn_csm_service_organization_external_staff`
3. Add the following fields to appropriate sections:
   - CPD Hours YTD
   - CPD Hours Required
   - Compliance Status
   - CPD Year End

### Step 4: Add to List Views

Update list views to include compliance information:

1. Navigate to **System UI > Lists**
2. Search for lists on table `sn_csm_service_organization_external_staff`
3. Consider adding these columns to relevant list views:
   - Compliance Status
   - CPD Hours YTD
   - CPD Year End

## Verification Steps

### Test the Installation

1. **Create Test Data**:
   - Find or create an adviser record
   - Set CPD Hours Required = 40
   - Set CPD Hours YTD = 20
   - Save and verify Compliance Status = "At Risk"

2. **Test Email Notifications**:
   - Ensure the adviser has a channel partner with a BDM assigned
   - Change CPD Hours YTD to 10
   - Save and verify BDM receives email notification

3. **Test Scheduled Job**:
   - Run the scheduled job manually
   - Check system logs for execution confirmation
   - Verify records are processed correctly

## Data Relationship Verification

Ensure these relationship paths exist and are properly configured:

```
sn_csm_service_organization_external_staff (Adviser)
  ├── channel_partner → sn_csm_channel_partner
      └── service_organization → sn_csm_service_organization
          └── enterprise_partner_manager → sys_user (BDM)
```

## Security and Access Control

### Required Roles for Administration

- **admin** - Full system administration
- **x_snc_acenda_crm_e.admin** - Application-specific administration (if role exists)

### Required Permissions

- Read/Write access to `sn_csm_service_organization_external_staff` table
- Read access to related tables for BDM lookup
- Email sending permissions for notifications

## Performance Considerations

### Indexing Recommendations

Consider adding database indexes on:
- `u_compliance_status` field for filtering
- `u_cpd_year_end` field for scheduled job queries
- `active` field if not already indexed

### Monitoring

- Monitor scheduled job execution time and performance
- Track email notification delivery success rates
- Review business rule execution logs for performance issues

---

*Last updated: December 2024*
*Created for: Acenda CRM Extensions v1.0*