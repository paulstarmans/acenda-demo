import '@servicenow/sdk/global'
import {
    Table,
    ReferenceColumn,
    StringColumn,
    DecimalColumn,
    ChoiceColumn,
    DateTimeColumn,
    BooleanColumn,
    DateColumn,
} from '@servicenow/sdk/core'

// Save Offer Applied Table - extends sn_bom_financial_service (FSO case) for assignment and approval workflow
export const x_snc_acenda_crm_e_save_offer_applied = Table({
    name: 'x_snc_acenda_crm_e_save_offer_applied',
    label: 'Save Offer Applied',
    extends: 'sn_bom_financial_service',
    schema: {
        x_snc_acenda_crm_e_customer: ReferenceColumn({
            label: 'Customer',
            referenceTable: 'csm_consumer',
            mandatory: true,
            attributes: {
                encode_utf8: false,
            },
        }),
        x_snc_acenda_crm_e_policy_number: StringColumn({
            label: 'Policy Number',
            maxLength: 50,
        }),
        x_snc_acenda_crm_e_offer: ReferenceColumn({
            label: 'Save Offer',
            referenceTable: 'x_snc_acenda_crm_e_save_offer',
            mandatory: true,
            attributes: {
                encode_utf8: false,
            },
        }),
        x_snc_acenda_crm_e_offer_value: DecimalColumn({
            label: 'Offer Value',
            mandatory: true,
        }),
        x_snc_acenda_crm_e_offer_reason: ChoiceColumn({
            label: 'Reason for Offer',
            mandatory: true,
            choices: {
                affordability: { label: 'Affordability', sequence: 0 },
                competitor: { label: 'Competitor Offer', sequence: 1 },
                service_issue: { label: 'Service Issue', sequence: 2 },
                claims_experience: { label: 'Claims Experience', sequence: 3 },
                no_longer_needed: { label: 'No Longer Needed', sequence: 4 },
                other: { label: 'Other', sequence: 5 },
            },
            dropdown: 'dropdown_with_none',
        }),
        x_snc_acenda_crm_e_reason_details: StringColumn({
            label: 'Reason Details',
            maxLength: 2000,
        }),
        x_snc_acenda_crm_e_status: ChoiceColumn({
            label: 'Status',
            mandatory: true,
            default: 'pending_approval',
            choices: {
                pending_approval: { label: 'Pending Approval', sequence: 0 },
                approved: { label: 'Approved', sequence: 1 },
                rejected: { label: 'Rejected', sequence: 2 },
                applied: { label: 'Applied to Policy', sequence: 3 },
                expired: { label: 'Expired', sequence: 4 },
                cancelled: { label: 'Cancelled', sequence: 5 },
            },
            dropdown: 'dropdown_with_none',
        }),
        x_snc_acenda_crm_e_requested_by: ReferenceColumn({
            label: 'Requested By',
            referenceTable: 'sys_user',
            mandatory: true,
            default: 'javascript:gs.getUserID()',
            attributes: {
                encode_utf8: false,
            },
        }),
        x_snc_acenda_crm_e_requested_date: DateTimeColumn({
            label: 'Requested Date',
            default: 'javascript:new GlideDateTime().getDisplayValue()',
        }),
        x_snc_acenda_crm_e_approved_by: ReferenceColumn({
            label: 'Approved By',
            referenceTable: 'sys_user',
            attributes: {
                encode_utf8: false,
            },
        }),
        x_snc_acenda_crm_e_approval_date: DateTimeColumn({
            label: 'Approval Date',
        }),
        x_snc_acenda_crm_e_rejection_reason: StringColumn({
            label: 'Rejection Reason',
            maxLength: 1000,
        }),
        x_snc_acenda_crm_e_expiry_date: DateColumn({
            label: 'Offer Expiry Date',
        }),
        x_snc_acenda_crm_e_applied_date: DateTimeColumn({
            label: 'Applied to Policy Date',
        }),
        x_snc_acenda_crm_e_applied_by: ReferenceColumn({
            label: 'Applied By',
            referenceTable: 'sys_user',
            attributes: {
                encode_utf8: false,
            },
        }),
        x_snc_acenda_crm_e_customer_accepted: BooleanColumn({
            label: 'Customer Accepted',
            default: false,
        }),
        x_snc_acenda_crm_e_customer_response_date: DateTimeColumn({
            label: 'Customer Response Date',
        }),
        x_snc_acenda_crm_e_notes: StringColumn({
            label: 'Notes',
            maxLength: 2000,
        }),
        x_snc_acenda_crm_e_scripting_completed: BooleanColumn({
            label: 'Compliance Script Delivered',
            default: false,
        }),
        x_snc_acenda_crm_e_disclaimer_acknowledged: BooleanColumn({
            label: 'Disclaimer Acknowledged',
            default: false,
        }),
    },
    actions: ['read', 'update', 'create'],
    accessible_from: 'package_private',
    allow_client_scripts: true,
    allow_new_fields: true,
    allow_ui_actions: true,
    allow_web_service_access: true,
    extensible: false,
    audit: true,
    auto_number: {
        prefix: 'SOA',
        number: 1000,
        number_of_digits: 7,
    },
})
