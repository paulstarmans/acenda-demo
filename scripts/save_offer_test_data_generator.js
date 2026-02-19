// ============================================
// SAVE OFFER TEST DATA GENERATOR
// Creates comprehensive test data for Save Offer Process
// Run this script via System Definition > Fix Scripts
// ============================================

(function() {
    gs.info('====== SAVE OFFER TEST DATA GENERATOR ======');
    
    var results = {
        users: 0,
        groups: 0,
        customers: 0,
        offers: 0,
        errors: []
    };
    
    try {
        // ====== CREATE TEST GROUPS ======
        var groups = [
            {name: 'Retention Team Leads', desc: 'Team leads for customer retention'},
            {name: 'Retention Managers', desc: 'Managers for customer retention'},
            {name: 'Retention Heads', desc: 'Department heads for customer retention'},
            {name: 'CX Directors', desc: 'Customer Experience Directors'}
        ];
        
        var groupIds = {};
        for (var i = 0; i < groups.length; i++) {
            var group = groups[i];
            var grGr = new GlideRecord('sys_user_group');
            grGr.addQuery('name', group.name);
            grGr.query();
            
            if (!grGr.next()) {
                grGr.initialize();
                grGr.name = group.name;
                grGr.description = group.desc;
                grGr.active = true;
                grGr.type = 'normal';
                groupIds[group.name] = grGr.insert();
                results.groups++;
                gs.info('Created group: ' + group.name);
            } else {
                groupIds[group.name] = grGr.sys_id.toString();
                gs.info('Found existing group: ' + group.name);
            }
        }
        
        // ====== CREATE TEST USERS ======
        var testUsers = [
            {
                user_name: 'emma.williams',
                first_name: 'Emma',
                last_name: 'Williams',
                email: 'emma.williams@acenda.demo',
                title: 'Retention Agent',
                roles: ['sn_customerservice.csm_agent'],
                groups: []
            },
            {
                user_name: 'james.mitchell',
                first_name: 'James',
                last_name: 'Mitchell',
                email: 'james.mitchell@acenda.demo',
                title: 'Retention Team Lead',
                roles: ['sn_customerservice.csm_agent'],
                groups: ['Retention Team Leads']
            },
            {
                user_name: 'sarah.chen',
                first_name: 'Sarah',
                last_name: 'Chen',
                email: 'sarah.chen@acenda.demo',
                title: 'Retention Manager',
                roles: ['sn_customerservice.manager'],
                groups: ['Retention Managers']
            },
            {
                user_name: 'michael.roberts',
                first_name: 'Michael',
                last_name: 'Roberts',
                email: 'michael.roberts@acenda.demo',
                title: 'Retention Head',
                roles: ['sn_customerservice.manager'],
                groups: ['Retention Heads']
            },
            {
                user_name: 'jennifer.walsh',
                first_name: 'Jennifer',
                last_name: 'Walsh',
                email: 'jennifer.walsh@acenda.demo',
                title: 'CX Director',
                roles: ['sn_customerservice.manager'],
                groups: ['CX Directors']
            }
        ];
        
        var userIds = {};
        for (var j = 0; j < testUsers.length; j++) {
            var user = testUsers[j];
            var userGr = new GlideRecord('sys_user');
            userGr.addQuery('user_name', user.user_name);
            userGr.query();
            
            if (!userGr.next()) {
                userGr.initialize();
                userGr.user_name = user.user_name;
                userGr.first_name = user.first_name;
                userGr.last_name = user.last_name;
                userGr.email = user.email;
                userGr.active = true;
                userGr.user_password = 'Password123!';
                userGr.title = user.title;
                userGr.department = 'Customer Experience';
                userIds[user.user_name] = userGr.insert();
                results.users++;
                gs.info('Created user: ' + user.user_name);
                
                // Add to groups
                for (var k = 0; k < user.groups.length; k++) {
                    var groupName = user.groups[k];
                    if (groupIds[groupName]) {
                        var memberGr = new GlideRecord('sys_user_grmember');
                        memberGr.initialize();
                        memberGr.user = userIds[user.user_name];
                        memberGr.group = groupIds[groupName];
                        memberGr.insert();
                        gs.info('Added ' + user.user_name + ' to group ' + groupName);
                    }
                }
                
                // Add roles (simplified - in real environment would use proper role assignment)
                for (var l = 0; l < user.roles.length; l++) {
                    var role = user.roles[l];
                    gs.info('Note: Manually assign role "' + role + '" to user ' + user.user_name);
                }
            } else {
                userIds[user.user_name] = userGr.sys_id.toString();
                gs.info('Found existing user: ' + user.user_name);
            }
        }
        
        // ====== CREATE TEST CUSTOMERS (csm_consumer) ======
        var testCustomers = [
            {
                name: 'Helen Carter',
                account_number: 'CUST-001234',
                email: 'helen.carter@email.com',
                phone: '0412 345 678',
                risk_score: 72,
                premium_value: 2400,
                policy_number: 'POL-LC-001234',
                product_type: 'Life Cover',
                brand: 'Acenda Life'
            },
            {
                name: 'Marcus Johnson',
                account_number: 'CUST-001235',
                email: 'marcus.johnson@email.com',
                phone: '0423 456 789',
                risk_score: 58,
                premium_value: 1800,
                policy_number: 'POL-IP-001235',
                product_type: 'Income Protection',
                brand: 'Asteron Life'
            },
            {
                name: 'Sarah Lee',
                account_number: 'CUST-001236',
                email: 'sarah.lee@email.com',
                phone: '0434 567 890',
                risk_score: 45,
                premium_value: 960,
                policy_number: 'POL-TPD-001236',
                product_type: 'TPD Cover',
                brand: 'Resolution Life'
            },
            {
                name: 'James Wilson',
                account_number: 'CUST-001237',
                email: 'james.wilson@email.com',
                phone: '0445 678 901',
                risk_score: 25,
                premium_value: 3600,
                policy_number: 'POL-LC-001237',
                product_type: 'Life Cover',
                brand: 'Acenda Life'
            },
            {
                name: 'Priya Patel',
                account_number: 'CUST-001238',
                email: 'priya.patel@email.com',
                phone: '0456 789 012',
                risk_score: 85,
                premium_value: 4200,
                policy_number: 'POL-IP-001238',
                product_type: 'Income Protection',
                brand: 'Acenda Life'
            }
        ];
        
        var customerIds = {};
        for (var m = 0; m < testCustomers.length; m++) {
            var customer = testCustomers[m];
            var custGr = new GlideRecord('csm_consumer');
            custGr.addQuery('name', customer.name);
            custGr.query();
            
            if (!custGr.next()) {
                custGr.initialize();
                custGr.name = customer.name;
                custGr.account_number = customer.account_number;
                custGr.email = customer.email;
                custGr.phone = customer.phone;
                // Note: Custom fields may need to be created manually
                // custGr.u_lapse_risk_score = customer.risk_score;
                // custGr.u_premium_value_annual = customer.premium_value;
                // custGr.u_policy_number = customer.policy_number;
                // custGr.u_product_type = customer.product_type;
                // custGr.u_brand = customer.brand;
                custGr.active = true;
                customerIds[customer.name] = custGr.insert();
                results.customers++;
                gs.info('Created customer: ' + customer.name + ' (ID: ' + customerIds[customer.name] + ')');
            } else {
                customerIds[customer.name] = custGr.sys_id.toString();
                gs.info('Found existing customer: ' + customer.name);
            }
        }
        
        // ====== GET SAVE OFFER IDS ======
        var offerIds = {};
        var offerGr = new GlideRecord('x_snc_acenda_crm_e_save_offer');
        offerGr.query();
        while (offerGr.next()) {
            offerIds[offerGr.x_snc_acenda_crm_e_offer_code.toString()] = offerGr.sys_id.toString();
        }
        gs.info('Found ' + Object.keys(offerIds).length + ' offers in catalogue');
        
        // ====== CREATE TEST SAVE OFFER APPLIED RECORDS ======
        var testOfferScenarios = [
            {
                name: 'Auto-Approve Test',
                customer: 'Helen Carter',
                offer_code: 'GC100',
                value: 75,
                reason: 'service_issue',
                reason_details: 'Customer experienced service outage affecting policy',
                policy_number: 'POL-LC-001234'
            },
            {
                name: 'Level 1 Approval Test',
                customer: 'Marcus Johnson',
                offer_code: 'PH30',
                value: 95,
                reason: 'affordability',
                reason_details: 'Customer requested payment relief due to reduced income',
                policy_number: 'POL-IP-001235'
            },
            {
                name: 'Level 2 Approval Test',
                customer: 'Sarah Lee',
                offer_code: 'GC250',
                value: 250,
                reason: 'claims_experience',
                reason_details: 'Claim processing took longer than expected, customer dissatisfied',
                policy_number: 'POL-TPD-001236'
            },
            {
                name: 'Level 3 Approval Test',
                customer: 'James Wilson',
                offer_code: 'PH60',
                value: 750,
                reason: 'competitor',
                reason_details: 'Customer received competitive offer with better terms',
                policy_number: 'POL-LC-001237'
            },
            {
                name: 'Level 4 Approval Test',
                customer: 'Priya Patel',
                offer_code: 'PH60',
                value: 1500,
                reason: 'affordability',
                reason_details: 'Long-term customer (15 years), multiple policies, temporary financial hardship due to job loss',
                policy_number: 'POL-IP-001238'
            }
        ];
        
        // Get current user for requested_by field
        var currentUserId = gs.getUserID();
        var requestedById = userIds['emma.williams'] || currentUserId;
        
        for (var n = 0; n < testOfferScenarios.length; n++) {
            var scenario = testOfferScenarios[n];
            
            if (!customerIds[scenario.customer]) {
                gs.error('Customer not found: ' + scenario.customer);
                continue;
            }
            
            if (!offerIds[scenario.offer_code]) {
                gs.error('Offer not found: ' + scenario.offer_code);
                continue;
            }
            
            var soGr = new GlideRecord('x_snc_acenda_crm_e_save_offer_applied');
            soGr.initialize();
            soGr.x_snc_acenda_crm_e_customer = customerIds[scenario.customer];
            soGr.x_snc_acenda_crm_e_policy_number = scenario.policy_number;
            soGr.x_snc_acenda_crm_e_offer = offerIds[scenario.offer_code];
            soGr.x_snc_acenda_crm_e_offer_value = scenario.value;
            soGr.x_snc_acenda_crm_e_offer_reason = scenario.reason;
            soGr.x_snc_acenda_crm_e_reason_details = scenario.reason_details;
            soGr.x_snc_acenda_crm_e_requested_by = requestedById;
            soGr.x_snc_acenda_crm_e_notes = scenario.name + ' - Created by test data script';
            
            var offerId = soGr.insert();
            if (offerId) {
                results.offers++;
                gs.info('Created save offer: ' + scenario.name + ' (ID: ' + offerId + ')');
            } else {
                results.errors.push('Failed to create: ' + scenario.name);
            }
        }
        
        // ====== CREATE EXPIRY TEST SCENARIO ======
        if (customerIds['Marcus Johnson'] && offerIds['GC100']) {
            var expiryGr = new GlideRecord('x_snc_acenda_crm_e_save_offer_applied');
            expiryGr.initialize();
            expiryGr.x_snc_acenda_crm_e_customer = customerIds['Marcus Johnson'];
            expiryGr.x_snc_acenda_crm_e_policy_number = 'POL-IP-001235';
            expiryGr.x_snc_acenda_crm_e_offer = offerIds['GC100'];
            expiryGr.x_snc_acenda_crm_e_offer_value = 100;
            expiryGr.x_snc_acenda_crm_e_offer_reason = 'service_issue';
            expiryGr.x_snc_acenda_crm_e_reason_details = 'Expiry test scenario';
            expiryGr.x_snc_acenda_crm_e_requested_by = requestedById;
            expiryGr.x_snc_acenda_crm_e_status = 'pending_approval';
            expiryGr.x_snc_acenda_crm_e_notes = 'Expiry Test - Will be set to expired status';
            
            // Set expiry date to yesterday
            var yesterday = new GlideDateTime();
            yesterday.addDays(-1);
            expiryGr.x_snc_acenda_crm_e_expiry_date = yesterday.getDate();
            
            var expiryId = expiryGr.insert();
            if (expiryId) {
                results.offers++;
                gs.info('Created expiry test offer (ID: ' + expiryId + ')');
                
                // Update to trigger business rule
                expiryGr.get(expiryId);
                expiryGr.x_snc_acenda_crm_e_notes = 'Updated to trigger expiry business rule';
                expiryGr.update();
                gs.info('Triggered expiry business rule for offer: ' + expiryId);
            }
        }
        
    } catch (error) {
        results.errors.push('Script error: ' + error.message);
        gs.error('Test data creation error: ' + error.message);
    }
    
    // ====== SUMMARY ======
    gs.info('====== TEST DATA CREATION SUMMARY ======');
    gs.info('Users created: ' + results.users);
    gs.info('Groups created: ' + results.groups);
    gs.info('Customers created: ' + results.customers);
    gs.info('Save offers created: ' + results.offers);
    
    if (results.errors.length > 0) {
        gs.error('Errors encountered:');
        for (var e = 0; e < results.errors.length; e++) {
            gs.error('- ' + results.errors[e]);
        }
    }
    
    gs.info('====== NEXT STEPS ======');
    gs.info('1. Manually assign roles to users (roles cannot be assigned via script in some environments)');
    gs.info('2. Add custom fields to csm_consumer table if needed');
    gs.info('3. Run ATF tests to validate functionality');
    gs.info('4. Test approval workflows with different user roles');
    gs.info('====== TEST DATA CREATION COMPLETE ======');
    
})();