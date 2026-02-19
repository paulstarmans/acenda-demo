# Save Offer Catalogue Implementation Guide

## Overview
The Save Offer Catalogue is a comprehensive system for managing retention offers within the 'Acenda CRM Extensions' ServiceNow application. This module allows business development managers and customer service teams to maintain a library of standardized offers that can be presented to customers to prevent policy cancellations.

## Table Structure

### x_snc_acenda_crm_e_save_offer
- **Label**: Save Offer
- **Purpose**: Central repository for all retention offer types

#### Field Specifications

| Field Name | Type | Label | Max Length | Required | Default | Description |
|------------|------|-------|------------|----------|---------|-------------|
| `x_snc_acenda_crm_e_offer_name` | String | Offer Name | 100 | ✓ | - | Display name for the offer |
| `x_snc_acenda_crm_e_offer_code` | String | Offer Code | 20 | ✓ | - | Unique identifier code (indexed) |
| `x_snc_acenda_crm_e_offer_type` | Choice | Offer Type | - | ✓ | - | Category of offer |
| `x_snc_acenda_crm_e_description` | String | Description | 2000 | - | - | Detailed offer description |
| `x_snc_acenda_crm_e_max_value` | Decimal | Maximum Offer Value | - | - | - | Highest monetary value allowed |
| `x_snc_acenda_crm_e_min_value` | Decimal | Minimum Offer Value | - | - | 0 | Lowest monetary value allowed |
| `x_snc_acenda_crm_e_validity_days` | Integer | Offer Valid For (Days) | - | - | 30 | How long the offer remains valid |
| `x_snc_acenda_crm_e_eligibility_criteria` | String | Eligibility Criteria | 2000 | - | - | Requirements for offer qualification |
| `x_snc_acenda_crm_e_terms_conditions` | String | Terms and Conditions | 4000 | - | - | Legal terms and conditions |
| `x_snc_acenda_crm_e_requires_approval` | Boolean | Requires Approval | - | - | true | Whether manager approval is needed |
| `x_snc_acenda_crm_e_approval_threshold` | Decimal | Auto-Approve If Value Below | - | - | - | Automatic approval limit |
| `x_snc_acenda_crm_e_applicable_products` | String | Applicable Products | 500 | - | - | Product types this offer applies to |
| `x_snc_acenda_crm_e_applicable_brands` | String | Applicable Brands | 200 | - | - | Brand restrictions for the offer |
| `x_snc_acenda_crm_e_active` | Boolean | Active | - | - | true | Whether the offer is currently available |
| `x_snc_acenda_crm_e_start_date` | Date | Available From | - | - | - | Offer availability start date |
| `x_snc_acenda_crm_e_end_date` | Date | Available Until | - | - | - | Offer availability end date |

#### Offer Types (Choices)

| Value | Label | Description |
|-------|-------|-------------|
| `premium_holiday` | Premium Holiday | Temporary suspension of premium payments |
| `premium_discount` | Premium Discount | Reduced premium rates for specified period |
| `payment_plan` | Payment Plan | Extended payment schedule options |
| `cover_reduction` | Cover Reduction | Reduced coverage with lower premiums |
| `goodwill_credit` | Goodwill Credit | Direct credit applied to customer account |
| `benefit_adjustment` | Benefit Adjustment | Modified policy benefits |

## Features Implemented

### 1. Table Definition
- **File**: `src/fluent/tables/x_snc_acenda_crm_e_save_offer.now.ts`
- Complete table schema with all required fields
- Proper data types and constraints
- Audit trail enabled
- Extensible design for future enhancements

### 2. List View Configuration
- **File**: `src/fluent/lists/save_offer_list.now.ts`
- Optimized column display showing key information:
  - Offer Code
  - Offer Name  
  - Offer Type
  - Maximum Value
  - Approval Threshold
  - Active Status

### 3. Sample Data
- **File**: `src/fluent/records/save_offer_sample_data.now.ts`
- Six pre-configured offer types covering common retention scenarios:

#### PH30 - Premium Holiday 30 Days
- **Code**: PH30
- **Type**: Premium Holiday
- **Max Value**: $500
- **Approval Threshold**: $200
- **Validity**: 30 days

#### PH60 - Premium Holiday 60 Days  
- **Code**: PH60
- **Type**: Premium Holiday
- **Max Value**: $1000
- **Approval Threshold**: $500
- **Validity**: 60 days

#### PD10 - 10% Premium Discount
- **Code**: PD10
- **Type**: Premium Discount
- **Max Value**: $300
- **Approval Threshold**: $150
- **Validity**: 365 days

#### PP12 - 12 Month Payment Plan
- **Code**: PP12
- **Type**: Payment Plan
- **Max Value**: No limit
- **Approval Threshold**: No limit
- **Validity**: 30 days

#### GC100 - Goodwill Credit $100
- **Code**: GC100
- **Type**: Goodwill Credit
- **Max Value**: $100
- **Approval Threshold**: $100
- **Validity**: 30 days

#### GC250 - Goodwill Credit $250
- **Code**: GC250
- **Type**: Goodwill Credit
- **Max Value**: $250
- **Approval Threshold**: $0 (requires approval)
- **Validity**: 30 days

## Usage Guidelines

### Creating New Offers

1. Navigate to the Save Offer table
2. Click **New** to create a new offer
3. Complete required fields:
   - Offer Name (descriptive title)
   - Offer Code (unique identifier)
   - Offer Type (select from dropdown)
4. Configure value limits and approval thresholds
5. Set applicable products and brands
6. Define eligibility criteria and terms
7. Set availability dates if applicable
8. Save and activate the offer

### Form Layout Organization

The form is organized into logical sections:

#### Offer Details
- Basic offer identification and description
- Active status flag

#### Value & Validity  
- Monetary limits and approval thresholds
- Offer validity period
- Approval requirements

#### Eligibility
- Customer qualification criteria
- Product and brand applicability
- Legal terms and conditions

#### Availability
- Date range for offer availability
- Seasonal or campaign-specific timing

### Best Practices

1. **Unique Offer Codes**: Ensure all offer codes are unique and follow a consistent naming convention
2. **Clear Descriptions**: Write detailed descriptions that help staff understand when to use each offer
3. **Appropriate Thresholds**: Set approval thresholds that balance customer service with risk management
4. **Regular Review**: Periodically review and update offers based on business performance
5. **Date Management**: Use start/end dates for seasonal offers or limited-time campaigns

## Integration Points

### Potential Integrations
- Policy management systems for offer application
- Approval workflow systems for manager sign-off
- Customer communication systems for offer presentation
- Reporting systems for offer usage analytics

### Relationship Opportunities
- Link offers to specific customer segments
- Connect to complaint or cancellation processes
- Integrate with customer satisfaction surveys

## Reporting and Analytics

### Key Metrics to Track
- Offer usage frequency by type
- Success rates for retention
- Approval turnaround times
- Value distribution analysis
- Product/brand performance

### Suggested Reports
- Most effective offers by retention rate
- Offers requiring frequent approval
- Seasonal usage patterns
- Cost analysis by offer type

## Security and Access Control

### Recommended Permissions
- **Read**: All customer service representatives
- **Create/Update**: Senior customer service staff, team leaders
- **Approve**: Managers and above
- **Admin**: Application administrators only

### Audit Trail
- All changes are automatically logged
- Audit history includes who, what, when
- Critical for compliance and analysis

## Future Enhancements

### Potential Additions
1. **Workflow Integration**: Automated approval processes
2. **Customer Targeting**: Link offers to customer segments or risk profiles
3. **Usage Analytics**: Built-in reporting and dashboards
4. **API Integration**: Connect to external systems for real-time offer validation
5. **Personalization**: Dynamic offer calculation based on customer data

---

*Last updated: December 2024*
*Version: 1.0*
*Created for: Acenda CRM Extensions*