import '@servicenow/sdk/global'
import { Table, ReferenceColumn, ChoiceColumn, DateColumn, StringColumn } from '@servicenow/sdk/core'

// Adviser Accreditation Table
export const x_snc_acenda_crm_e_adviser_accreditation = Table({
    name: 'x_snc_acenda_crm_e_adviser_accreditation',
    label: 'Adviser Accreditation',
    schema: {
        x_snc_acenda_crm_e_adviser: ReferenceColumn({
            label: 'Adviser',
            referenceTable: 'sn_csm_service_organization_external_staff',
            mandatory: true,
        }),
        x_snc_acenda_crm_e_product_type: ChoiceColumn({
            label: 'Product Type',
            mandatory: true,
            choices: {
                life_insurance: { label: 'Life Insurance', sequence: 0 },
                income_protection: { label: 'Income Protection', sequence: 1 },
                tpd: { label: 'TPD', sequence: 2 },
                trauma: { label: 'Trauma', sequence: 3 },
                super_accumulation: { label: 'Superannuation - Accumulation', sequence: 4 },
                super_pension: { label: 'Superannuation - Pension', sequence: 5 },
            },
        }),
        x_snc_acenda_crm_e_accreditation_date: DateColumn({
            label: 'Accreditation Date',
            mandatory: true,
        }),
        x_snc_acenda_crm_e_expiry_date: DateColumn({
            label: 'Expiry Date',
            mandatory: true,
        }),
        x_snc_acenda_crm_e_status: ChoiceColumn({
            label: 'Status',
            choices: {
                active: { label: 'Active', sequence: 0 },
                expiring_soon: { label: 'Expiring Soon', sequence: 1 },
                expired: { label: 'Expired', sequence: 2 },
                suspended: { label: 'Suspended', sequence: 3 },
            },
            default: 'active',
        }),
        x_snc_acenda_crm_e_certificate_number: StringColumn({
            label: 'Certificate Number',
            maxLength: 50,
        }),
        x_snc_acenda_crm_e_accrediting_body: StringColumn({
            label: 'Accrediting Body',
            maxLength: 100,
        }),
        x_snc_acenda_crm_e_notes: StringColumn({
            label: 'Notes',
            maxLength: 1000,
        }),
    },
    actions: ['create', 'read', 'update', 'delete'],
    display: 'x_snc_acenda_crm_e_adviser',
    accessible_from: 'package_private',
    allow_client_scripts: true,
    allow_new_fields: true,
    allow_ui_actions: true,
    allow_web_service_access: true,
    extensible: true,
    audit: true,
})
