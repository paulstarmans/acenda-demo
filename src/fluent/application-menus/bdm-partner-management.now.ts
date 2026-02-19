import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'

// BDM Partner Management workspace application menu
export const bdm_partner_management_menu = ApplicationMenu({
    $id: Now.ID['bdm_partner_mgmt_menu'],
    title: 'BDM Partner Management',
    hint: 'Workspace for Business Development Managers to manage channel partners, advisers, and compliance',
    description:
        'Australian financial services extensions for FSO including adviser compliance tracking and distribution analytics',
    active: true,
    roles: ['sn_prm.channel_partner_writer', 'sn_prm_sales.partner_sales_relationship_mgr'],
    order: 100,
})

// Home/Dashboard module
export const bdm_home_module = Record({
    $id: Now.ID['bdm_home_module'],
    table: 'sys_app_module',
    data: {
        title: 'Home',
        application: bdm_partner_management_menu.$id,
        link_type: 'DIRECT',
        query: 'x_snc_acenda_crm_e_bdm_workspace.do', // This will link to our workspace UI page
        hint: 'BDM Partner Management Dashboard',
        description: 'Main dashboard with metrics and quick actions',
        roles: ['sn_prm.channel_partner_writer', 'sn_prm_sales.partner_sales_relationship_mgr'],
        active: true,
        order: 100,
    },
})

// Channel Partners module
export const bdm_channel_partners_module = Record({
    $id: Now.ID['bdm_channel_partners_module'],
    table: 'sys_app_module',
    data: {
        title: 'Channel Partners',
        application: bdm_partner_management_menu.$id,
        link_type: 'LIST',
        name: 'sn_prm_channel_partner',
        hint: 'Manage channel partners',
        description: 'View and manage channel partner records',
        roles: ['sn_prm.channel_partner_writer', 'sn_prm_sales.partner_sales_relationship_mgr'],
        active: true,
        order: 200,
    },
})

// Advisers module
export const bdm_advisers_module = Record({
    $id: Now.ID['bdm_advisers_module'],
    table: 'sys_app_module',
    data: {
        title: 'Advisers',
        application: bdm_partner_management_menu.$id,
        link_type: 'LIST',
        name: 'sn_csm_service_organization_external_staff',
        hint: 'Manage advisers and compliance',
        description: 'View and manage adviser records and compliance status',
        roles: ['sn_prm.channel_partner_writer', 'sn_prm_sales.partner_sales_relationship_mgr'],
        active: true,
        order: 300,
    },
})

// Accreditations module
export const bdm_accreditations_module = Record({
    $id: Now.ID['bdm_accreditations_module'],
    table: 'sys_app_module',
    data: {
        title: 'Accreditations',
        application: bdm_partner_management_menu.$id,
        link_type: 'LIST',
        name: 'x_snc_acenda_crm_e_adviser_accreditation',
        hint: 'View adviser accreditations',
        description: 'Track product-level accreditations for advisers',
        roles: ['sn_prm.channel_partner_writer', 'sn_prm_sales.partner_sales_relationship_mgr'],
        active: true,
        order: 400,
    },
})

// Reports separator and placeholder
export const bdm_reports_separator = Record({
    $id: Now.ID['bdm_reports_separator'],
    table: 'sys_app_module',
    data: {
        title: 'Reports',
        application: bdm_partner_management_menu.$id,
        link_type: 'SEPARATOR',
        hint: 'Compliance and performance reports',
        description: 'Reports section for BDM analytics',
        roles: ['sn_prm.channel_partner_writer', 'sn_prm_sales.partner_sales_relationship_mgr'],
        active: true,
        order: 500,
    },
})

// Compliance Report placeholder
export const bdm_compliance_report_module = Record({
    $id: Now.ID['bdm_compliance_report_module'],
    table: 'sys_app_module',
    data: {
        title: 'Compliance Report',
        application: bdm_partner_management_menu.$id,
        link_type: 'DIRECT',
        query: 'bdm_compliance_report.do',
        hint: 'View compliance analytics',
        description: 'Adviser compliance status and trends report',
        roles: 'sn_prm.channel_partner_writer,sn_prm_sales.partner_sales_relationship_mgr,sn_prm.enterprise_partner_admin' as any,
        active: false, // Disabled until report is implemented
        order: 510,
        override_menu_roles: false,
        require_confirmation: false,
        sys_domain: 'global',
        sys_domain_path: '/',
        uncancelable: false,
    },
})
