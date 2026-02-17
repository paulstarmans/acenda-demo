import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, DecimalColumn, DateColumn } from '@servicenow/sdk/core'

// Extend sn_csm_service_organization_external_staff with Australian adviser fields
export const x_snc_acenda_crm_e_sn_csm_service_organization_external_staff = Table({
    name: 'x_snc_acenda_crm_e_sn_csm_service_organization_external_staff',
    schema: {
        x_snc_acenda_crm_e_u_far_number: StringColumn({
            label: [
                {
                    hint: 'Financial Adviser Register number from ASIC',
                    label: 'FAR Number',
                    plural: 'FAR Numbers',
                    language: 'en',
                },
            ],
            maxLength: 12,
        }),
        x_snc_acenda_crm_e_u_authority_level: ChoiceColumn({
            label: 'Authority Level',
            choices: {
                general_advice: { label: 'General Advice Only', sequence: 0 },
                personal_risk: { label: 'Personal Advice - Risk', sequence: 1 },
                personal_risk_super: { label: 'Personal Advice - Risk & Super', sequence: 2 },
                personal_smsf: { label: 'Personal Advice - SMSF Specialist', sequence: 3 },
            },
            dropdown: 'dropdown_with_none',
        }),
        x_snc_acenda_crm_e_u_cpd_hours_ytd: DecimalColumn({
            label: 'CPD Hours YTD',
            maxLength: 6,
            default: 0,
        }),
        x_snc_acenda_crm_e_u_cpd_hours_required: DecimalColumn({
            label: 'CPD Hours Required',
            maxLength: 6,
            default: 40,
        }),
        x_snc_acenda_crm_e_u_cpd_year_end: DateColumn({
            label: 'CPD Year End Date',
        }),
        x_snc_acenda_crm_e_u_compliance_status: ChoiceColumn({
            label: 'Compliance Status',
            choices: {
                compliant: { label: 'Compliant', sequence: 0 },
                at_risk: { label: 'At Risk', sequence: 1 },
                non_compliant: { label: 'Non-Compliant', sequence: 2 },
                suspended: { label: 'Suspended', sequence: 3 },
            },
            default: 'compliant',
            dropdown: 'dropdown_with_none',
        }),
        x_snc_acenda_crm_e_u_last_asic_check: DateColumn({
            label: 'Last ASIC Verification',
        }),
        x_snc_acenda_crm_e_u_adviser_tier: ChoiceColumn({
            label: 'Adviser Tier',
            choices: {
                bronze: { label: 'Bronze', sequence: 0 },
                silver: { label: 'Silver', sequence: 1 },
                gold: { label: 'Gold', sequence: 2 },
                platinum: { label: 'Platinum', sequence: 3 },
            },
            dropdown: 'dropdown_with_none',
        }),
        x_snc_acenda_crm_e_u_appointment_date: DateColumn({
            label: 'Panel Appointment Date',
        }),
    },
    display: 'x_snc_acenda_crm_e_u_authority_level',
    label: 'Acenda Advisor External Staff',
})
