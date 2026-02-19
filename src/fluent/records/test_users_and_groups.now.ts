import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Test Users for Save Offer Process

// 1. Retention Agent
export const test_user_emma_williams = Record({
    $id: Now.ID['test_user_emma_williams'],
    table: 'sys_user',
    data: {
        user_name: 'emma.williams',
        first_name: 'Emma',
        last_name: 'Williams',
        email: 'emma.williams@acenda.demo',
        active: true,
        user_password: 'Password123!',
        phone: '0412 345 678',
        title: 'Retention Agent',
        department: 'Customer Experience',
        company: 'e7c1f3d53790200044e0bfc8bcbe5deb', // ACME Corp sys_id (default company)
    },
})

// 2. Retention Team Lead
export const test_user_james_mitchell = Record({
    $id: Now.ID['test_user_james_mitchell'],
    table: 'sys_user',
    data: {
        user_name: 'james.mitchell',
        first_name: 'James',
        last_name: 'Mitchell',
        email: 'james.mitchell@acenda.demo',
        active: true,
        user_password: 'Password123!',
        phone: '0423 456 789',
        title: 'Retention Team Lead',
        department: 'Customer Experience',
        company: 'e7c1f3d53790200044e0bfc8bcbe5deb',
    },
})

// 3. Retention Manager  
export const test_user_sarah_chen = Record({
    $id: Now.ID['test_user_sarah_chen'],
    table: 'sys_user',
    data: {
        user_name: 'sarah.chen',
        first_name: 'Sarah',
        last_name: 'Chen',
        email: 'sarah.chen@acenda.demo',
        active: true,
        user_password: 'Password123!',
        phone: '0434 567 890',
        title: 'Retention Manager',
        department: 'Customer Experience',
        company: 'e7c1f3d53790200044e0bfc8bcbe5deb',
    },
})

// 4. Retention Head
export const test_user_michael_roberts = Record({
    $id: Now.ID['test_user_michael_roberts'],
    table: 'sys_user',
    data: {
        user_name: 'michael.roberts',
        first_name: 'Michael',
        last_name: 'Roberts',
        email: 'michael.roberts@acenda.demo',
        active: true,
        user_password: 'Password123!',
        phone: '0445 678 901',
        title: 'Retention Head',
        department: 'Customer Experience',
        company: 'e7c1f3d53790200044e0bfc8bcbe5deb',
    },
})

// 5. CX Director
export const test_user_jennifer_walsh = Record({
    $id: Now.ID['test_user_jennifer_walsh'],
    table: 'sys_user',
    data: {
        user_name: 'jennifer.walsh',
        first_name: 'Jennifer',
        last_name: 'Walsh',
        email: 'jennifer.walsh@acenda.demo',
        active: true,
        user_password: 'Password123!',
        phone: '0456 789 012',
        title: 'CX Director',
        department: 'Customer Experience',
        company: 'e7c1f3d53790200044e0bfc8bcbe5deb',
    },
})

// Test Groups
export const retention_team_leads_group = Record({
    $id: Now.ID['retention_team_leads_group'],
    table: 'sys_user_group',
    data: {
        name: 'Retention Team Leads',
        description: 'Team leads for customer retention',
        active: true,
        type: 'normal',
    },
})

export const retention_managers_group = Record({
    $id: Now.ID['retention_managers_group'], 
    table: 'sys_user_group',
    data: {
        name: 'Retention Managers',
        description: 'Managers for customer retention',
        active: true,
        type: 'normal',
    },
})

export const retention_heads_group = Record({
    $id: Now.ID['retention_heads_group'],
    table: 'sys_user_group',
    data: {
        name: 'Retention Heads',
        description: 'Department heads for customer retention',
        active: true,
        type: 'normal',
    },
})

export const cx_directors_group = Record({
    $id: Now.ID['cx_directors_group'],
    table: 'sys_user_group',
    data: {
        name: 'CX Directors',
        description: 'Customer Experience Directors',
        active: true,
        type: 'normal',
    },
})