# Save Offer Test Data Quick Reference

## How to Use the Test Data

### Step 1: Run the Test Data Generator
1. Navigate to **System Definition > Fix Scripts**
2. Create a new fix script named: "Create Save Offer Test Data"
3. Copy the content from `scripts/save_offer_test_data_generator.js`
4. Click "Run fix script"
5. Review the execution log for any errors

### Step 2: Manual Role Assignment
After running the script, assign these roles manually:

```
User: emma.williams
Role: sn_customerservice.csm_agent

User: james.mitchell  
Role: sn_customerservice.csm_agent

User: sarah.chen
Role: sn_customerservice.manager

User: michael.roberts
Role: sn_customerservice.manager

User: jennifer.walsh
Role: sn_customerservice.manager
```

### Step 3: Test Scenarios Created

The script creates these test scenarios automatically:

| Scenario | Customer | Offer | Value | Expected Result |
|----------|----------|-------|-------|----------------|
| Auto-Approve | Helen Carter | GC100 | $75 | Auto-approved |
| Level 1 Approval | Marcus Johnson | PH30 | $95 | Pending → Team Lead |
| Level 2 Approval | Sarah Lee | GC250 | $250 | Pending → Manager |
| Level 3 Approval | James Wilson | PH60 | $750 | Pending → Head |
| Level 4 Approval | Priya Patel | PH60 | $1,500 | Pending → Director |
| Expiry Test | Marcus Johnson | GC100 | $100 | Auto-expires |

### Step 4: Testing the Workflows

#### Test Auto-Approval:
1. Go to Save Offer Applied table
2. Find Helen Carter's record (Value: $75)
3. Verify status = "Approved"
4. Check approved_by and approval_date fields

#### Test Manual Approval:
1. Find Marcus Johnson's record (Value: $95)
2. Impersonate user: james.mitchell
3. Navigate to approval records or assigned tasks
4. Approve the request
5. Verify status changes to "Approved"

#### Test Expiry:
1. Find the expiry test record for Marcus Johnson
2. Check that status changed to "Expired" (business rule triggered automatically)

### Step 5: Create Additional Test Data

To create more test scenarios:

```javascript
// Example: Create high-value offer requiring director approval
var gr = new GlideRecord('x_snc_acenda_crm_e_save_offer_applied');
gr.initialize();
gr.x_snc_acenda_crm_e_customer = 'customer_sys_id';
gr.x_snc_acenda_crm_e_offer = 'offer_sys_id';  
gr.x_snc_acenda_crm_e_offer_value = 2000;
gr.x_snc_acenda_crm_e_offer_reason = 'competitor';
gr.x_snc_acenda_crm_e_reason_details = 'Customer has competing offer';
gr.x_snc_acenda_crm_e_policy_number = 'POL-TEST-001';
gr.insert();
```

## Test User Credentials

| Name | Username | Password | Role | Purpose |
|------|----------|----------|------|---------|
| Emma Williams | emma.williams | Password123! | Agent | Create offers |
| James Mitchell | james.mitchell | Password123! | Team Lead | Level 1 approval |
| Sarah Chen | sarah.chen | Password123! | Manager | Level 2 approval |
| Michael Roberts | michael.roberts | Password123! | Head | Level 3 approval |
| Jennifer Walsh | jennifer.walsh | Password123! | Director | Level 4 approval |

## Test Customer Data

| Customer | Account # | Risk Level | Premium | Policy | Use Case |
|----------|-----------|------------|---------|--------|----------|
| Helen Carter | CUST-001234 | Critical (72) | $2,400 | POL-LC-001234 | Auto-approval tests |
| Marcus Johnson | CUST-001235 | High (58) | $1,800 | POL-IP-001235 | Approval workflow tests |
| Sarah Lee | CUST-001236 | Medium (45) | $960 | POL-TPD-001236 | Standard approval tests |
| James Wilson | CUST-001237 | Low (25) | $3,600 | POL-LC-001237 | High-value tests |
| Priya Patel | CUST-001238 | Critical (85) | $4,200 | POL-IP-001238 | Director approval tests |

## Approval Thresholds by Offer

| Offer Code | Offer Name | Threshold | Auto-Approve | Manual Approve |
|------------|------------|-----------|--------------|----------------|
| GC100 | Goodwill Credit $100 | $100 | ≤ $100 | > $100 |
| GC250 | Goodwill Credit $250 | $0 | None | All amounts |
| PH30 | Premium Holiday 30 Days | $200 | ≤ $200 | > $200 |
| PH60 | Premium Holiday 60 Days | $500 | ≤ $500 | > $500 |
| PD10 | 10% Premium Discount | $150 | ≤ $150 | > $150 |
| PP12 | 12 Month Payment Plan | $0 | None | All amounts |

## Business Rule Testing

### Test Expiry Date Calculation:
```javascript
// Expected: expiry_date = today + offer.validity_days
// GC100 has validity_days = 30
// So expiry_date should be 30 days from creation date
```

### Test Auto-Approval Logic:
```javascript
// Expected: If offer_value <= offer.approval_threshold AND threshold > 0
// Then: status = 'approved', approved_by = current_user, approval_date = now
```

### Test Expired Status:
```javascript
// Expected: If expiry_date < today AND status = 'pending_approval' 
// Then: status = 'expired'
```

## Common Issues and Solutions

### Issue: Users not created
**Solution**: Check execution log for errors. User creation may fail if user already exists.

### Issue: Offers not auto-approved  
**Solution**: Verify approval threshold settings in save offer catalogue.

### Issue: Business rules not firing
**Solution**: Check business rule conditions and ensure fields are populated correctly.

### Issue: Related lists not showing
**Solution**: Verify customer references are set correctly.

### Issue: Approval workflow not routing
**Solution**: Confirm user group memberships and role assignments.

## Cleanup Script

To remove test data after testing:

```javascript
// WARNING: This will delete all test data!
var tables = [
    'x_snc_acenda_crm_e_save_offer_applied',
    'csm_consumer', 
    'sys_user',
    'sys_user_group'
];

// Add appropriate filters to only delete test records
// Run with caution!
```

## CSM Consumer Table Fields

If you need to add custom fields to the csm_consumer table for testing, here are the recommended fields:

- `u_lapse_risk_score` (Integer) - Customer lapse risk score
- `u_premium_value_annual` (Currency) - Annual premium value  
- `u_policy_number` (String) - Policy number
- `u_product_type` (String) - Product type
- `u_brand` (String) - Insurance brand

---

*Quick Reference Guide for Save Offer Test Data*
*Last updated: December 2024*