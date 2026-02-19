import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, DecimalColumn, IntegerColumn, BooleanColumn, DateColumn } from '@servicenow/sdk/core'

// Save Offer Catalogue Table
export const x_snc_acenda_crm_e_save_offer = Table({
    name: 'x_snc_acenda_crm_e_save_offer',
    label: 'Save Offer',
    schema: {
        x_snc_acenda_crm_e_offer_name: StringColumn({
            label: 'Offer Name',
            maxLength: 100,
            mandatory: true,
        }),
        x_snc_acenda_crm_e_offer_code: StringColumn({
            label: 'Offer Code',
            maxLength: 20,
            mandatory: true,
            attributes: {
                unique: true,
            },
        }),
        x_snc_acenda_crm_e_offer_type: ChoiceColumn({
            label: 'Offer Type',
            mandatory: true,
            choices: {
                premium_holiday: { label: 'Premium Holiday', sequence: 0 },
                premium_discount: { label: 'Premium Discount', sequence: 1 },
                payment_plan: { label: 'Payment Plan', sequence: 2 },
                cover_reduction: { label: 'Cover Reduction', sequence: 3 },
                goodwill_credit: { label: 'Goodwill Credit', sequence: 4 },
                benefit_adjustment: { label: 'Benefit Adjustment', sequence: 5 },
            },
        }),
        x_snc_acenda_crm_e_description: StringColumn({
            label: 'Description',
            maxLength: 2000,
        }),
        x_snc_acenda_crm_e_max_value: DecimalColumn({
            label: 'Maximum Offer Value',
        }),
        x_snc_acenda_crm_e_min_value: DecimalColumn({
            label: 'Minimum Offer Value',
            default: '0',
        }),
        x_snc_acenda_crm_e_validity_days: IntegerColumn({
            label: 'Offer Valid For (Days)',
            default: '30',
        }),
        x_snc_acenda_crm_e_eligibility_criteria: StringColumn({
            label: 'Eligibility Criteria',
            maxLength: 2000,
        }),
        x_snc_acenda_crm_e_terms_conditions: StringColumn({
            label: 'Terms and Conditions',
            maxLength: 4000,
        }),
        x_snc_acenda_crm_e_requires_approval: BooleanColumn({
            label: 'Requires Approval',
            default: true,
        }),
        x_snc_acenda_crm_e_approval_threshold: DecimalColumn({
            label: 'Auto-Approve If Value Below',
        }),
        x_snc_acenda_crm_e_applicable_products: StringColumn({
            label: 'Applicable Products',
            maxLength: 500,
            attributes: {
                hint: 'Comma-separated: Life, IP, TPD, Trauma, Super',
            },
        }),
        x_snc_acenda_crm_e_applicable_brands: StringColumn({
            label: 'Applicable Brands',
            maxLength: 200,
            attributes: {
                hint: 'Comma-separated: Acenda, Asteron, Resolution',
            },
        }),
        x_snc_acenda_crm_e_active: BooleanColumn({
            label: 'Active',
            default: true,
        }),
        x_snc_acenda_crm_e_start_date: DateColumn({
            label: 'Available From',
        }),
        x_snc_acenda_crm_e_end_date: DateColumn({
            label: 'Available Until',
        }),
    },
    actions: ['create', 'read', 'update', 'delete'],
    display: 'x_snc_acenda_crm_e_offer_name',
    accessible_from: 'package_private',
    allow_client_scripts: true,
    allow_new_fields: true,
    allow_ui_actions: true,
    allow_web_service_access: true,
    extensible: true,
    audit: true,
})