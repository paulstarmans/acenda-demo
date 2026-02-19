# CSM Consumer Related List Configuration Guide

## Overview
This guide explains how to add the Save Offer Applied related list to the csm_consumer workspace view/form.

## Automatic Configuration ✅

The Save Offer Applied related list has been automatically configured via Fluent API with the following settings:

- **Parent Table**: `csm_consumer`
- **Child Table**: `x_snc_acenda_crm_e_save_offer_applied`
- **Relationship Field**: `x_snc_acenda_crm_e_customer`
- **List Name**: `save_offer_applied_customer_related_list`

### Columns Displayed:
1. Number (SOA0001000, etc.)
2. Policy Number
3. Save Offer (from catalogue)
4. Offer Value ($)
5. Status
6. Requested Date
7. Expiry Date

## Manual Configuration (If Needed)

If the related list doesn't appear automatically on csm_consumer forms, follow these steps:

### Step 1: Verify Related List Exists

1. Navigate to **System UI > Lists**
2. Filter by:
   - **Table**: `x_snc_acenda_crm_e_save_offer_applied`
   - **Parent**: `csm_consumer`
3. Verify the related list record exists

### Step 2: Add to CSM Consumer Form

1. Navigate to **System UI > Forms**
2. Search for forms on table: `csm_consumer`
3. Open the default form or workspace form
4. In the form design:
   - Add a new section called "Save Offers" (if desired)
   - Add the related list: **Save Offer Applied**
   - Position it appropriately on the form

### Step 3: Configure Related List Appearance

1. Navigate to **System UI > Related Lists**
2. Find the Save Offer Applied related list for csm_consumer
3. Configure display settings:
   - **Title**: Save Offers Applied
   - **Show insert**: true (to allow creating new offers)
   - **Show delete**: false (for audit purposes)
   - **Show edit**: true
   - **Maximum entries**: 25

### Step 4: Test the Configuration

1. Navigate to a csm_consumer record
2. Scroll to the related lists section
3. Verify "Save Offers Applied" appears
4. Test creating a new save offer from the related list

## Workspace Experience Configuration

### For Agent Workspace:
If using Agent Workspace for CSM:

1. Navigate to **Workspace Experience > Agent Workspace**
2. Edit the Consumer workspace experience
3. Add the Save Offer Applied related list to the appropriate tab
4. Configure columns and actions as needed

### For Service Portal:
If using Service Portal widgets:

1. Create or modify the consumer detail widget
2. Add the Save Offer Applied related list component
3. Configure the widget properties
4. Test in the portal environment

## Troubleshooting

### Related List Not Showing

**Issue**: Related list doesn't appear on csm_consumer form

**Solutions**:
1. Check if the related list record exists in `sys_ui_list`
2. Verify the parent/child relationship is correct
3. Ensure the form has been updated to include the related list
4. Clear browser cache and refresh the form

### No Data Appearing

**Issue**: Related list shows but no records appear

**Solutions**:
1. Verify test data exists in `x_snc_acenda_crm_e_save_offer_applied`
2. Check that the customer reference field is populated
3. Confirm the relationship field name matches
4. Test with a known csm_consumer record that has offers

### Permission Issues

**Issue**: Users can't see or interact with the related list

**Solutions**:
1. Verify users have read access to `x_snc_acenda_crm_e_save_offer_applied`
2. Check ACLs on the table
3. Ensure proper role assignments
4. Test with admin user to confirm functionality

## Verification Script

Run this script to verify the related list configuration:

```javascript
// Verification script for Save Offer Applied related list
var listGr = new GlideRecord('sys_ui_list');
listGr.addQuery('name', 'x_snc_acenda_crm_e_save_offer_applied');
listGr.addQuery('parent', 'csm_consumer');
listGr.query();

if (listGr.next()) {
    gs.info('✅ Related list found:');
    gs.info('  - List ID: ' + listGr.sys_id);
    gs.info('  - Parent: ' + listGr.parent);
    gs.info('  - Relationship: ' + listGr.relationship);
    
    // Check for related list elements
    var elementGr = new GlideRecord('sys_ui_list_element');
    elementGr.addQuery('list_id', listGr.sys_id);
    elementGr.query();
    
    gs.info('  - Columns configured: ' + elementGr.getRowCount());
    
} else {
    gs.error('❌ Related list not found - may need manual configuration');
}

// Check for test data
var offerGr = new GlideRecord('x_snc_acenda_crm_e_save_offer_applied');
offerGr.query();
gs.info('📊 Save Offer Applied records: ' + offerGr.getRowCount());

// Check for csm_consumer records
var consumerGr = new GlideRecord('csm_consumer');
consumerGr.query();
gs.info('👥 CSM Consumer records: ' + consumerGr.getRowCount());
```

## Best Practices

### Form Layout
- Position the Save Offers related list in a logical section
- Consider grouping with other financial/policy related lists
- Use clear section headers like "Customer Offers" or "Retention Activities"

### Column Configuration
- Show essential information: Number, Offer, Value, Status, Date
- Hide internal fields like sys_id or technical references
- Order columns by importance to the business user

### Access Control
- Ensure agents can create and view offers
- Restrict approval actions to appropriate roles
- Maintain audit trail visibility for compliance

### Performance
- Limit the number of records displayed (suggest 25-50)
- Use appropriate indexes on the customer reference field
- Consider pagination for high-volume customers

---

*Configuration Guide for CSM Consumer Save Offer Related List*
*Last updated: December 2024*