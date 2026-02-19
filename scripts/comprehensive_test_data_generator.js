/**
 * Comprehensive Test Data Generator for Acenda CRM Extensions
 * Creates test scenarios for:
 * 1. Save Offer Applied records with various approval levels
 * 2. Adviser Accreditation records with different statuses
 * 3. CPD Compliance scenarios
 * 4. Related list validation
 */

import { gs, GlideRecord } from '@servicenow/glide'

// Test Data Generation Functions
export function createComprehensiveTestData() {
    gs.info('Starting comprehensive test data generation...');
    
    // Step 1: Verify customers exist
    const customerIds = verifyCustomers();
    
    // Step 2: Create save offer applied test scenarios
    createSaveOfferTestScenarios(customerIds);
    
    // Step 3: Create adviser accreditation test data
    createAdviserAccreditationTestData();
    
    // Step 4: Create CPD compliance test data
    createCPDComplianceTestData();
    
    gs.info('Comprehensive test data generation completed!');
}

function verifyCustomers() {
    const customers = ['Helen Carter', 'Marcus Johnson', 'Sarah Lee', 'James Wilson', 'Priya Patel'];
    const customerIds = {};
    
    customers.forEach(name => {
        const gr = new GlideRecord('csm_consumer');
        gr.addQuery('name', name);
        gr.query();
        if (gr.next()) {
            customerIds[name] = gr.sys_id.toString();
            gs.info(`Found customer: ${name}`);
        } else {
            gs.warn(`Customer not found: ${name}`);
        }
    });
    
    return customerIds;
}

function createSaveOfferTestScenarios(customerIds) {
    // Get offer sys_ids
    const offers = {};
    const offerGr = new GlideRecord('x_snc_acenda_crm_e_save_offer');
    offerGr.query();
    while (offerGr.next()) {
        offers[offerGr.x_snc_acenda_crm_e_offer_code.toString()] = offerGr.sys_id.toString();
    }
    
    // Test scenarios based on user requirements
    const testScenarios = [
        {
            customer: 'Helen Carter',
            offer_code: 'GC100',
            value: 75,
            reason: 'service_issue',
            notes: 'Auto-approve test scenario - under threshold'
        },
        {
            customer: 'Marcus Johnson',
            offer_code: 'PH30',
            value: 95,
            reason: 'affordability',
            notes: 'Level 1 approval required'
        },
        {
            customer: 'Sarah Lee',
            offer_code: 'GC250',
            value: 250,
            reason: 'claims_experience',
            notes: 'Level 2 approval required'
        },
        {
            customer: 'James Wilson',
            offer_code: 'PH60',
            value: 750,
            reason: 'competitor',
            notes: 'Level 3 approval required'
        },
        {
            customer: 'Priya Patel',
            offer_code: 'PH60',
            value: 1500,
            reason: 'affordability',
            notes: 'Level 4 approval required - high value customer'
        }
    ];
    
    testScenarios.forEach(scenario => {
        if (customerIds[scenario.customer] && offers[scenario.offer_code]) {
            const soGr = new GlideRecord('x_snc_acenda_crm_e_save_offer_applied');
            soGr.initialize();
            soGr.x_snc_acenda_crm_e_customer = customerIds[scenario.customer];
            soGr.x_snc_acenda_crm_e_offer = offers[scenario.offer_code];
            soGr.x_snc_acenda_crm_e_offer_value = scenario.value;
            soGr.x_snc_acenda_crm_e_offer_reason = scenario.reason;
            soGr.x_snc_acenda_crm_e_notes = scenario.notes;
            soGr.x_snc_acenda_crm_e_status = 'pending_approval';
            
            const id = soGr.insert();
            gs.info(`Created save offer for ${scenario.customer}: ${id}`);
        }
    });
}

function createAdviserAccreditationTestData() {
    // Find some external staff records
    const staffGr = new GlideRecord('sn_csm_service_organization_external_staff');
    staffGr.addQuery('active', true);
    staffGr.setLimit(5);
    staffGr.query();
    
    const productTypes = ['life_insurance', 'income_protection', 'tpd', 'trauma', 'super_accumulation'];
    let count = 0;
    
    while (staffGr.next() && count < 10) {
        const accGr = new GlideRecord('x_snc_acenda_crm_e_adviser_accreditation');
        accGr.initialize();
        accGr.x_snc_acenda_crm_e_adviser = staffGr.sys_id;
        accGr.x_snc_acenda_crm_e_product_type = productTypes[count % productTypes.length];
        accGr.x_snc_acenda_crm_e_accreditation_date = '2024-01-01';
        
        // Create different expiry scenarios
        const scenarios = ['2025-03-15', '2024-12-31', '2025-01-20', '2025-06-30', '2024-11-15'];
        accGr.x_snc_acenda_crm_e_expiry_date = scenarios[count % scenarios.length];
        accGr.x_snc_acenda_crm_e_status = 'active';
        accGr.x_snc_acenda_crm_e_certificate_number = `CERT-${count + 1000}`;
        accGr.x_snc_acenda_crm_e_accrediting_body = 'Australian Financial Industry Association';
        
        const id = accGr.insert();
        gs.info(`Created adviser accreditation: ${id}`);
        count++;
    }
}

function createCPDComplianceTestData() {
    // Update some external staff records with CPD data
    const staffGr = new GlideRecord('sn_csm_service_organization_external_staff');
    staffGr.addQuery('active', true);
    staffGr.setLimit(10);
    staffGr.query();
    
    const scenarios = [
        { ytd: 20, required: 20, status: 'compliant' },
        { ytd: 15, required: 20, status: 'at_risk' },
        { ytd: 8, required: 20, status: 'non_compliant' },
        { ytd: 25, required: 30, status: 'at_risk' },
        { ytd: 5, required: 15, status: 'non_compliant' }
    ];
    
    let count = 0;
    while (staffGr.next() && count < scenarios.length) {
        const scenario = scenarios[count];
        staffGr.u_cpd_hours_ytd = scenario.ytd;
        staffGr.u_cpd_hours_required = scenario.required;
        staffGr.u_cpd_year_end = '2024-12-31';
        staffGr.u_compliance_status = scenario.status;
        
        staffGr.update();
        gs.info(`Updated CPD data for staff member: ${staffGr.name} (${scenario.status})`);
        count++;
    }
}

// Execute the test data generation
gs.info('=== ACENDA CRM EXTENSIONS TEST DATA GENERATOR ===');
createComprehensiveTestData();