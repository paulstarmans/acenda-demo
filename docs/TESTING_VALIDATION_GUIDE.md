# Save Offer Process Testing and Validation Guide

## Overview
This document provides comprehensive testing procedures for the Save Offer Process in the 'Acenda CRM Extensions' application. It includes test data setup, test scenarios, and validation procedures.

## Test Data Setup

### Prerequisites
1. Run the test data generator script
2. Verify role assignments for test users
3. Confirm custom fields exist on csm_consumer table
4. Ensure save offer catalogue is populated

### Test Data Generator Script

**Location**: `scripts/save_offer_test_data_generator.js`

**How to Run**:
1. Navigate to **System Definition > Fix Scripts**
2. Create new fix script with name: "Create Save Offer Test Data"
3. Copy and paste the script content
4. Click "Run fix script"

**What it Creates**:
- 5 test users with different roles
- 4 user groups for approval hierarchy
- 5 test customers in csm_consumer table with varying risk profiles
- 7 save offer applied records for different test scenarios

### Manual Role Assignment Required

After running the script, manually assign these roles:

| User | Role |
|------|------|
| emma.williams | sn_customerservice.csm_agent |
| james.mitchell | sn_customerservice.csm_agent |
| sarah.chen | sn_customerservice.manager |
| michael.roberts | sn_customerservice.manager |
| jennifer.walsh | sn_customerservice.manager |

## Test Users and Hierarchy

### User Roles and Groups

| Name | User ID | Role | Group | Approval Level |
|------|---------|------|-------|----------------|
| Emma Williams | emma.williams | CSM Agent | - | Requestor |
| James Mitchell | james.mitchell | CSM Agent | Retention Team Leads | Level 1 |
| Sarah Chen | sarah.chen | Manager | Retention Managers | Level 2 |
| Michael Roberts | michael.roberts | Manager | Retention Heads | Level 3 |
| Jennifer Walsh | jennifer.walsh | Manager | CX Directors | Level 4 |

## Test Customers

### Customer Profiles

| Name | Account # | Risk Score | Premium Value | Policy # | Product | Brand |
|------|-----------|------------|---------------|----------|---------|-------|
| Helen Carter | CUST-001234 | 72 (Critical) | $2,400/year | POL-LC-001234 | Life Cover | Acenda Life |
| Marcus Johnson | CUST-001235 | 58 (High) | $1,800/year | POL-IP-001235 | Income Protection | Asteron Life |
| Sarah Lee | CUST-001236 | 45 (Medium) | $960/year | POL-TPD-001236 | TPD Cover | Resolution Life |
| James Wilson | CUST-001237 | 25 (Low) | $3,600/year | POL-LC-001237 | Life Cover | Acenda Life |
| Priya Patel | CUST-001238 | 85 (Critical) | $4,200/year | POL-IP-001238 | Income Protection | Acenda Life |

## Test Scenarios

### Scenario 1: Auto-Approval Test ✅
- **Customer**: Helen Carter
- **Offer**: Goodwill Credit $100 (GC100)
- **Offer Value**: $75
- **Reason**: Service Issue
- **Expected Result**: Auto-approved (under $100 threshold)

**Validation Steps**:
1. Verify status = 'approved'
2. Verify approved_by is populated
3. Verify approval_date is populated
4. Verify no approval record created

### Scenario 2: Level 1 Approval Test ⏳
- **Customer**: Marcus Johnson  
- **Offer**: Premium Holiday - 30 Days (PH30)
- **Offer Value**: $95
- **Reason**: Affordability
- **Expected Result**: Pending approval, routed to Retention Team Leads

**Validation Steps**:
1. Verify status = 'pending_approval'
2. Verify assignment to Retention Team Leads group
3. Test approval by james.mitchell user
4. Verify status change to 'approved'

### Scenario 3: Level 2 Approval Test ⏳
- **Customer**: Sarah Lee
- **Offer**: Goodwill Credit $250 (GC250)  
- **Offer Value**: $250
- **Reason**: Claims Experience
- **Expected Result**: Pending approval, routed to Retention Managers

**Validation Steps**:
1. Verify status = 'pending_approval'
2. Verify assignment to Retention Managers group
3. Test approval by sarah.chen user
4. Verify status change to 'approved'

### Scenario 4: Level 3 Approval Test ⏳
- **Customer**: James Wilson
- **Offer**: Premium Holiday - 60 Days (PH60)
- **Offer Value**: $750  
- **Reason**: Competitor Offer
- **Expected Result**: Pending approval, routed to Retention Heads

**Validation Steps**:
1. Verify status = 'pending_approval'
2. Verify assignment to Retention Heads group
3. Test approval by michael.roberts user
4. Verify status change to 'approved'

### Scenario 5: Level 4 Approval Test ⏳
- **Customer**: Priya Patel
- **Offer**: Premium Holiday - 60 Days (PH60)
- **Offer Value**: $1,500
- **Reason**: Affordability
- **Expected Result**: Pending approval, routed to CX Directors

**Validation Steps**:
1. Verify status = 'pending_approval'  
2. Verify assignment to CX Directors group
3. Test approval by jennifer.walsh user
4. Verify status change to 'approved'

### Scenario 6: Expiry Test ⏰
- **Customer**: Marcus Johnson
- **Offer**: Goodwill Credit $100 (GC100)
- **Offer Value**: $100
- **Expiry Date**: Set to yesterday
- **Expected Result**: Status changes to 'expired'

**Validation Steps**:
1. Create offer with expiry date in the past
2. Update the record (triggers business rule)
3. Verify status changes to 'expired'

## Business Rule Testing

### 1. Set Expiry Date on Create
**Test Steps**:
1. Create new save offer applied record
2. Select offer with validity_days = 30
3. Save record
4. Verify expiry_date = today + 30 days

### 2. Auto-Approve Under Threshold  
**Test Steps**:
1. Create offer with value = $75
2. Use offer GC100 (threshold = $100)
3. Save record
4. Verify auto-approval occurs

### 3. Set Expired Status
**Test Steps**:
1. Create offer with status = 'pending_approval'
2. Set expiry_date to yesterday
3. Update record
4. Verify status changes to 'expired'

## Manual Testing Procedures

### Creating Test Offers

1. **Navigate to Save Offer Applied**:
   - Go to Save Offer Applied table
   - Click "New"

2. **Fill Required Fields**:
   - Customer: Select test customer
   - Save Offer: Select from catalogue
   - Offer Value: Enter test amount
   - Reason for Offer: Select appropriate reason

3. **Submit and Validate**:
   - Click "Submit"  
   - Check business rule execution
   - Verify expected status and assignments

### Testing Approval Workflow

1. **Impersonate Approver**:
   - Use "Impersonate User" feature
   - Select appropriate approver for level

2. **Review Approval**:
   - Navigate to assigned records
   - Review offer details
   - Make approval decision

3. **Validate Outcome**:
   - Check status change
   - Verify audit trail
   - Confirm notifications sent

### Testing Customer Interaction

1. **Customer Acceptance**:
   - Set customer_accepted = true
   - Set customer_response_date = now
   - Update record

2. **Apply to Policy**:
   - Use "Apply to Policy" UI action
   - Verify applied_date is set
   - Check applied_by field

### Testing Compliance

1. **Compliance Script**:
   - Check scripting_completed checkbox
   - Add notes about compliance delivery

2. **Disclaimer Acknowledgment**:
   - Check disclaimer_acknowledged checkbox
   - Document customer acknowledgment

## Automated Testing with ATF

### ATF Test Suite Structure

Create test suite: "Save Offer Process Tests"

### Test 1: Auto-Approval Under Threshold
```javascript
// Test Steps:
// 1. Create save offer with value $75 (under $100 threshold for GC100)
// 2. Assert status = 'approved'  
// 3. Assert approved_by is populated
// 4. Assert approval_date is populated

// Implementation:
// - Use ATF Create Record step
// - Use ATF Record Query step to validate
// - Use ATF Field Value Assertion
```

### Test 2: Expiry Date Calculation
```javascript
// Test Steps:
// 1. Get validity_days from offer record (e.g., 30)
// 2. Create save offer
// 3. Assert expiry_date = today + validity_days

// Implementation:
// - Use ATF Server Side Script to calculate expected date
// - Use ATF Record Query and Field Value Assertion
```

### Test 3: Approval Workflow
```javascript
// Test Steps:
// 1. Create save offer with value requiring approval
// 2. Assert status = 'pending_approval'
// 3. Impersonate approver and approve
// 4. Assert status = 'approved'

// Implementation:
// - Use ATF Impersonate User step
// - Use ATF Update Record step for approval
// - Use ATF Field Value Assertion
```

## Performance Testing

### Load Testing Scenarios

1. **Bulk Offer Creation**:
   - Create 100 offers simultaneously
   - Verify business rules execute correctly
   - Check database performance

2. **Approval Queue Load**:
   - Create 50 offers requiring approval
   - Test approval interface performance
   - Verify notification delivery

### Performance Benchmarks

- **Offer Creation**: < 2 seconds
- **Auto-Approval**: < 1 second  
- **Manual Approval**: < 3 seconds
- **Status Update**: < 1 second

## Integration Testing

### CSM Consumer Integration
1. Verify related list appears on csm_consumer form
2. Test filtering by customer
3. Validate cross-references work correctly

### Save Offer Catalogue Integration  
1. Test offer selection from catalogue
2. Verify threshold calculations
3. Check validity period inheritance

### User Management Integration
1. Test role-based access control
2. Verify group assignments work
3. Check user impersonation for testing

## Error Handling Testing

### Invalid Data Scenarios

1. **Missing Required Fields**:
   - Customer not specified
   - Offer not selected
   - Offer value not provided

2. **Invalid References**:  
   - Non-existent customer ID
   - Deleted offer reference
   - Invalid user assignments

3. **Business Rule Failures**:
   - Offer without validity days
   - Threshold calculation errors
   - Date calculation issues

### Error Recovery Testing

1. Test transaction rollback on errors
2. Verify error messages are user-friendly
3. Check logging and audit trail integrity

## Reporting and Analytics Testing

### Test Report Accuracy

1. **Offer Status Report**:
   - Verify pending counts
   - Check approval turnaround times
   - Validate success rates

2. **Customer Analytics**:
   - Test customer offer history
   - Verify retention success metrics
   - Check cross-customer comparisons

3. **Agent Performance**:
   - Test offer creation by agent
   - Verify approval success rates
   - Check processing times

## Security Testing

### Access Control Testing

1. **Role-Based Access**:
   - Test each user role's permissions
   - Verify restricted access works
   - Check field-level security

2. **Data Protection**:
   - Test customer data privacy
   - Verify audit trail security
   - Check sensitive field access

### Penetration Testing

1. Test SQL injection protection
2. Verify XSS protection
3. Check privilege escalation prevention

## User Acceptance Testing

### UAT Scenarios

1. **End-to-End Workflow**:
   - Agent creates offer
   - Manager approves offer
   - Customer accepts offer
   - Offer applied to policy

2. **Exception Handling**:
   - Offer rejection workflow
   - Offer expiration handling
   - Customer rejection process

3. **Compliance Verification**:
   - Script delivery tracking
   - Disclaimer acknowledgment
   - Audit trail completeness

## Production Readiness Checklist

### Pre-Deployment Validation

- [ ] All ATF tests pass
- [ ] Performance benchmarks met
- [ ] Security testing completed
- [ ] User training completed
- [ ] Documentation updated
- [ ] Rollback plan prepared

### Post-Deployment Monitoring

- [ ] Error rates < 1%
- [ ] Performance within benchmarks
- [ ] User adoption tracking
- [ ] Business rule execution monitoring
- [ ] Audit trail integrity checks

---

*Last updated: December 2024*
*Version: 1.0*
*Created for: Acenda CRM Extensions Testing*