import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Test Customers for Save Offer Process

// 1. Helen Carter - Critical Risk
export const test_customer_helen_carter = Record({
    $id: Now.ID['test_customer_helen_carter'],
    table: 'csm_consumer',
    data: {
        name: 'Helen Carter',
        account_number: 'CUST-001234',
        email: 'helen.carter@email.com',
        phone: '0412 345 678',
        u_lapse_risk_score: 72,
        u_premium_value_annual: 2400,
        u_policy_number: 'POL-LC-001234',
        u_product_type: 'Life Cover',
        u_brand: 'Acenda Life',
        active: true,
        account_manager: 'emma.williams',
    },
})

// 2. Marcus Johnson - High Risk
export const test_customer_marcus_johnson = Record({
    $id: Now.ID['test_customer_marcus_johnson'],
    table: 'csm_consumer',
    data: {
        name: 'Marcus Johnson',
        account_number: 'CUST-001235',
        email: 'marcus.johnson@email.com', 
        phone: '0423 456 789',
        u_lapse_risk_score: 58,
        u_premium_value_annual: 1800,
        u_policy_number: 'POL-IP-001235',
        u_product_type: 'Income Protection',
        u_brand: 'Asteron Life',
        active: true,
        account_manager: 'emma.williams',
    },
})

// 3. Sarah Lee - Medium Risk  
export const test_customer_sarah_lee = Record({
    $id: Now.ID['test_customer_sarah_lee'],
    table: 'csm_consumer',
    data: {
        name: 'Sarah Lee',
        account_number: 'CUST-001236',
        email: 'sarah.lee@email.com',
        phone: '0434 567 890',
        u_lapse_risk_score: 45,
        u_premium_value_annual: 960,
        u_policy_number: 'POL-TPD-001236',
        u_product_type: 'TPD Cover',
        u_brand: 'Resolution Life',
        active: true,
        account_manager: 'james.mitchell',
    },
})

// 4. James Wilson - Low Risk
export const test_customer_james_wilson = Record({
    $id: Now.ID['test_customer_james_wilson'],
    table: 'csm_consumer',
    data: {
        name: 'James Wilson',
        account_number: 'CUST-001237',
        email: 'james.wilson@email.com',
        phone: '0445 678 901',
        u_lapse_risk_score: 25,
        u_premium_value_annual: 3600,
        u_policy_number: 'POL-LC-001237',
        u_product_type: 'Life Cover',
        u_brand: 'Acenda Life',
        active: true,
        account_manager: 'sarah.chen',
    },
})

// 5. Priya Patel - Critical Risk, High Value
export const test_customer_priya_patel = Record({
    $id: Now.ID['test_customer_priya_patel'],
    table: 'csm_consumer',
    data: {
        name: 'Priya Patel',
        account_number: 'CUST-001238',
        email: 'priya.patel@email.com',
        phone: '0456 789 012',
        u_lapse_risk_score: 85,
        u_premium_value_annual: 4200,
        u_policy_number: 'POL-IP-001238',
        u_product_type: 'Income Protection',
        u_brand: 'Acenda Life',
        active: true,
        account_manager: 'michael.roberts',
    },
})