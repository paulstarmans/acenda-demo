# Customer Table Reference Update: customer_account → csm_consumer

## Overview
Updated all references from `customer_account` to `csm_consumer` throughout the Acenda CRM Extensions application to align with ServiceNow's Customer Service Management (CSM) consumer table standard.

## Files Updated

### 1. Table Definitions
**File**: `src/fluent/tables/x_snc_acenda_crm_e_save_offer_applied.now.ts`
- **Change**: Updated customer reference field to use `csm_consumer` table
- **Before**: `referenceTable: 'customer_account'`
- **After**: `referenceTable: 'csm_consumer'`

### 2. List Configurations  
**File**: `src/fluent/lists/save_offer_applied_related_list.now.ts`
- **Change**: Updated related list parent table reference
- **Before**: `parent: 'customer_account'`
- **After**: `parent: 'csm_consumer'`

### 3. Test Data Records
**File**: `src/fluent/records/test_customers.now.ts`
- **Change**: Updated all test customer records to use csm_consumer table
- **Before**: `table: 'customer_account'` (5 occurrences)
- **After**: `table: 'csm_consumer'` (5 occurrences)

### 4. Test Data Generator Script
**File**: `scripts/save_offer_test_data_generator.js`
- **Changes**:
  - Updated GlideRecord instantiation: `new GlideRecord('csm_consumer')`
  - Updated section comment: `// ====== CREATE TEST CUSTOMERS (csm_consumer) ======`
  - Updated instruction text: `'Add custom fields to csm_consumer table if needed'`

### 5. Documentation Updates
**File**: `docs/SAVE_OFFER_APPLIED_GUIDE.md`
- **Changes**:
  - Updated field description: `Reference to csm_consumer`
  - Updated integration section: `CSM Consumer Integration`
  - Updated related list description for csm_consumer form

**File**: `docs/TESTING_VALIDATION_GUIDE.md`
- **Changes**:
  - Updated prerequisites: `Confirm custom fields exist on csm_consumer table`
  - Updated test data description: `5 test customers in csm_consumer table`
  - Updated integration testing: `CSM Consumer Integration`
  - Updated related list testing: `csm_consumer form`

**File**: `docs/TEST_DATA_QUICK_REFERENCE.md`
- **Changes**:
  - Updated cleanup script table reference: `'csm_consumer'`
  - Added CSM Consumer table fields section with recommended custom fields

## Impact Assessment

### ✅ Positive Impacts:
1. **Standards Compliance**: Aligns with ServiceNow CSM best practices
2. **Integration**: Better integration with existing CSM workflows
3. **Data Consistency**: Uses standard ServiceNow consumer data model
4. **Future-Proofing**: Leverages ServiceNow's evolving CSM platform

### ⚠️ Considerations:
1. **Data Migration**: Existing customer_account data may need to be migrated
2. **Custom Fields**: Custom fields on customer_account may need to be recreated on csm_consumer
3. **Related Lists**: Existing related lists on customer_account forms will need updating
4. **Reports**: Any reports referencing customer_account will need updating

## Validation Steps Completed

1. ✅ **Code Compilation**: All files compile without errors
2. ✅ **Reference Integrity**: All table references updated consistently
3. ✅ **Documentation Sync**: All documentation reflects the changes
4. ✅ **Test Data**: Test scripts updated to use csm_consumer
5. ✅ **Build Success**: Application builds and installs successfully

## Post-Update Actions Required

### 1. CSM Consumer Table Setup
Add these custom fields to the `csm_consumer` table if they don't exist:

| Field Name | Type | Label | Description |
|------------|------|-------|-------------|
| `u_lapse_risk_score` | Integer | Lapse Risk Score | Customer retention risk score |
| `u_premium_value_annual` | Currency | Annual Premium Value | Total annual premium value |
| `u_policy_number` | String(50) | Policy Number | Primary policy number |
| `u_product_type` | String(100) | Product Type | Insurance product type |
| `u_brand` | String(50) | Brand | Insurance brand name |

### 2. Data Migration (If Required)
If existing customer data is in customer_account table:
```javascript
// Sample migration script
var custGr = new GlideRecord('customer_account');
custGr.query();
while (custGr.next()) {
    var consumerGr = new GlideRecord('csm_consumer');
    consumerGr.initialize();
    consumerGr.name = custGr.name;
    consumerGr.account_number = custGr.account_number;
    consumerGr.email = custGr.email;
    consumerGr.phone = custGr.phone;
    // Copy custom fields...
    consumerGr.insert();
}
```

### 3. Update Related Lists
Update any existing related lists on customer_account forms to reference csm_consumer instead.

### 4. Update Reports
Review and update any reports that previously referenced customer_account to use csm_consumer.

### 5. Update Integrations
Review any integrations or external systems that reference customer_account and update them to use csm_consumer.

## Testing Recommendations

1. **Test Data Script**: Run the updated test data generator script to verify it works with csm_consumer
2. **Related Lists**: Verify related lists appear correctly on csm_consumer forms
3. **Workflow Testing**: Test the complete save offer workflow with csm_consumer data
4. **Integration Testing**: Verify all integrations work with the new table reference

## Rollback Plan

If rollback is needed:
1. Revert all files to use `customer_account` references
2. Rebuild and reinstall the application
3. Update any data that was migrated to csm_consumer

## Benefits Realized

1. **ServiceNow Standard**: Now using ServiceNow's standard CSM consumer table
2. **Better Integration**: Leverages existing CSM functionality and workflows
3. **Scalability**: Built on ServiceNow's proven CSM architecture
4. **Maintenance**: Easier maintenance using standard ServiceNow patterns

---

*Update completed: December 2024*
*All references successfully updated from customer_account to csm_consumer*