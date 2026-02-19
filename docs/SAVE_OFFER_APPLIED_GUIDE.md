# Save Offer Applied Implementation Guide

## Overview
The Save Offer Applied system tracks individual offer instances made to customers for retention purposes. This table extends the ServiceNow `task` table to inherit assignment, workflow, and approval capabilities, providing a complete lifecycle management system for customer retention offers.

## Table Structure

### x_snc_acenda_crm_e_save_offer_applied
- **Label**: Save Offer Applied
- **Extends**: task (inherits assignment, state, approval workflow fields)
- **Auto-numbering**: SOA0001000, SOA0001001, etc.

#### Custom Field Specifications

| Field Name | Type | Label | Required | Default | Description |
|------------|------|-------|----------|---------|-------------|
| `x_snc_acenda_crm_e_customer` | Reference | Customer | ✓ | - | Reference to csm_consumer |
| `x_snc_acenda_crm_e_policy_number` | String(50) | Policy Number | - | - | Customer's policy identifier |
| `x_snc_acenda_crm_e_offer` | Reference | Save Offer | ✓ | - | Reference to save offer catalogue |
| `x_snc_acenda_crm_e_offer_value` | Currency | Offer Value | ✓ | - | Monetary value of specific offer |
| `x_snc_acenda_crm_e_offer_reason` | Choice | Reason for Offer | ✓ | - | Why offer is being made |
| `x_snc_acenda_crm_e_reason_details` | String(2000) | Reason Details | - | - | Additional context for offer |
| `x_snc_acenda_crm_e_status` | Choice | Status | ✓ | pending_approval | Current offer status |
| `x_snc_acenda_crm_e_requested_by` | Reference | Requested By | ✓ | current user | Who initiated the offer |
| `x_snc_acenda_crm_e_requested_date` | DateTime | Requested Date | - | now | When offer was created |
| `x_snc_acenda_crm_e_approved_by` | Reference | Approved By | - | - | Manager who approved offer |
| `x_snc_acenda_crm_e_approval_date` | DateTime | Approval Date | - | - | When offer was approved |
| `x_snc_acenda_crm_e_rejection_reason` | String(1000) | Rejection Reason | - | - | Why offer was rejected |
| `x_snc_acenda_crm_e_expiry_date` | Date | Offer Expiry Date | - | calculated | When offer expires |
| `x_snc_acenda_crm_e_applied_date` | DateTime | Applied to Policy Date | - | - | When offer was applied |
| `x_snc_acenda_crm_e_applied_by` | Reference | Applied By | - | - | Who applied offer to policy |
| `x_snc_acenda_crm_e_customer_accepted` | Boolean | Customer Accepted | - | false | Customer's response |
| `x_snc_acenda_crm_e_customer_response_date` | DateTime | Customer Response Date | - | - | When customer responded |
| `x_snc_acenda_crm_e_notes` | String(2000) | Notes | - | - | General notes and comments |
| `x_snc_acenda_crm_e_scripting_completed` | Boolean | Compliance Script Delivered | - | false | Regulatory compliance |
| `x_snc_acenda_crm_e_disclaimer_acknowledged` | Boolean | Disclaimer Acknowledged | - | false | Legal disclaimer status |

#### Offer Reason Choices

| Value | Label | Description |
|-------|-------|-------------|
| `affordability` | Affordability | Customer cited financial hardship |
| `competitor` | Competitor Offer | Customer has competitive offer |
| `service_issue` | Service Issue | Retention due to service problems |
| `claims_experience` | Claims Experience | Poor claims experience |
| `no_longer_needed` | No Longer Needed | Coverage no longer required |
| `other` | Other | Other reason not listed |

#### Status Choices

| Value | Label | Description |
|-------|-------|-------------|
| `pending_approval` | Pending Approval | Awaiting manager approval |
| `approved` | Approved | Approved and ready to present |
| `rejected` | Rejected | Offer rejected by management |
| `applied` | Applied to Policy | Successfully applied to customer policy |
| `expired` | Expired | Offer expired before acceptance |
| `cancelled` | Cancelled | Offer cancelled before completion |

## Business Rules Implemented

### 1. Set Expiry Date on Create (Before Insert)
- **File**: `src/fluent/business-rules/set-expiry-date-on-create.now.ts`
- **Logic**: `expiry_date = today + offer.validity_days`
- **Purpose**: Automatically calculate when offer expires

### 2. Auto-Approve Under Threshold (Before Insert)
- **File**: `src/fluent/business-rules/auto-approve-under-threshold.now.ts`
- **Condition**: `offer_value <= offer.approval_threshold AND approval_threshold > 0`
- **Logic**: 
  - Set status = 'approved'
  - Set approved_by = current user
  - Set approval_date = now
- **Purpose**: Streamline approval for low-value offers

### 3. Set Expired Status (Before Update)
- **File**: `src/fluent/business-rules/set-expired-status.now.ts`
- **Condition**: `expiry_date < today AND status = 'pending_approval'`
- **Logic**: Set status = 'expired'
- **Purpose**: Automatically expire pending offers past their expiry date

## Server-Side Logic

### save_offer_applied_logic.js
Contains business logic functions:

#### setExpiryDateOnCreate(current)
- Calculates expiry date based on offer validity period
- Handles missing or invalid validity days (defaults to 30)
- Uses GlideDateTime for date calculations

#### autoApproveUnderThreshold(current) 
- Compares offer value to approval threshold
- Auto-approves qualifying offers
- Sets approval user and timestamp

#### setExpiredStatus(current)
- Checks if offer has expired
- Only affects pending approval status
- Logs status changes for audit

## Form Layout Organization

### Section: Customer & Policy
- Customer (required reference)
- Policy Number

### Section: Offer Details  
- Save Offer (required reference)
- Offer Value (required currency)
- Reason for Offer (required choice)
- Reason Details (text area)

### Section: Status & Approval
- Status (choice with default)
- Requested By (user reference)
- Requested Date (auto-populated)
- Approved By (user reference)
- Approval Date (auto-populated)
- Rejection Reason (when rejected)

### Section: Application
- Customer Accepted (checkbox)
- Customer Response Date
- Applied Date (when applied to policy)
- Applied By (who applied it)
- Expiry Date (calculated automatically)

### Section: Compliance
- Compliance Script Delivered (checkbox)
- Disclaimer Acknowledged (checkbox)
- Notes (general comments)

## List Views

### Main List View
Displays key information for offer tracking:
- Number (SOA0001000)
- Customer
- Offer (from catalogue)
- Offer Value ($)
- Status
- Requested By
- Requested Date
- Expiry Date

### Related List on Customer Account
Shows customer-specific offer history:
- Number
- Policy Number
- Offer
- Offer Value
- Status
- Requested Date
- Expiry Date

## Workflow Integration

### Task Table Inheritance
Inheriting from `task` provides:
- **Assignment**: Assign offers to specific users/groups
- **State Management**: Track workflow states
- **Approval Process**: Built-in approval workflows
- **Work Notes**: Communication and updates
- **SLA Management**: Time-based metrics
- **Activity Stream**: Complete audit trail

### Assignment Scenarios
- **Initial**: Assigned to requesting agent
- **Approval**: Assigned to manager for approval
- **Application**: Assigned to policy admin for application
- **Customer Contact**: Assigned to sales team for customer presentation

## Integration Points

### CSM Consumer Integration
- Related list shows all offers for customer on csm_consumer form
- Quick access to customer information
- Policy number linking for cross-reference

### Save Offer Catalogue Integration
- Reference to approved offers only
- Inherits offer rules and thresholds
- Auto-calculation of expiry dates

### User Management Integration
- Tracks all user interactions
- Audit trail of approvals and actions
- Role-based access control

## Reporting and Analytics

### Key Metrics
- Offer success rates by type
- Average time to approval
- Expiry rates and reasons
- Customer acceptance rates
- Value distribution analysis

### Suggested Reports
- **Pending Approvals**: Offers awaiting management approval
- **Expiring Soon**: Offers expiring in next 7 days
- **Customer Retention Success**: Applied offers by customer
- **Agent Performance**: Offers by requesting agent
- **Approval Turnaround**: Time from request to approval

## Usage Workflows

### Standard Offer Process
1. **Create**: Agent creates offer for customer
2. **Auto-Calculate**: System sets expiry date
3. **Auto-Approve**: Low-value offers auto-approved
4. **Manual Approval**: High-value offers require manager approval
5. **Present**: Approved offers presented to customer
6. **Accept/Decline**: Customer responds
7. **Apply**: Accepted offers applied to policy
8. **Complete**: Offer marked as applied

### Approval Workflow
1. **Threshold Check**: System checks if approval needed
2. **Assignment**: Assigned to appropriate manager
3. **Review**: Manager reviews offer details
4. **Decision**: Approve or reject with reason
5. **Notification**: Requesting agent notified
6. **Next Step**: Approved offers ready for customer presentation

## Security and Access Control

### Recommended Permissions
- **Create**: Customer service representatives
- **Approve**: Team leaders and managers
- **Apply**: Policy administrators
- **View All**: Managers and supervisors
- **Admin**: Application administrators

### Audit Requirements
- All offer changes logged
- Approval decisions tracked
- Customer interactions recorded
- Compliance activities documented

## Best Practices

### Offer Creation
1. Always include detailed reason for offer
2. Verify customer and policy information
3. Select appropriate offer from catalogue
4. Document specific circumstances

### Approval Management
1. Review offer reason and details
2. Consider customer value and risk
3. Check policy history and claims
4. Document approval/rejection rationale

### Customer Presentation
1. Ensure compliance scripting completed
2. Get customer acknowledgment of disclaimers
3. Document customer response accurately
4. Follow up on accepted offers promptly

### Policy Application
1. Verify customer acceptance before applying
2. Update policy systems accurately
3. Confirm application with customer
4. Document completion date and details

## Troubleshooting

### Common Issues

1. **Expiry Date Not Set**: Check offer validity days configuration
2. **Auto-Approval Not Working**: Verify threshold settings and offer value
3. **Status Not Updating**: Check business rule conditions and order
4. **Related List Missing**: Verify customer reference field relationship

### Error Prevention
- Validate offer value against limits
- Confirm customer account exists
- Check offer catalogue availability
- Ensure proper user permissions

---

*Last updated: December 2024*
*Version: 1.0*
*Created for: Acenda CRM Extensions*