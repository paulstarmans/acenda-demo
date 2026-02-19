// BDM Partner Management Workspace - Configuration Scripts
// Run these scripts in ServiceNow Scripts - Background

/**
 * SCRIPT 1: Environment Validation
 * Verifies all prerequisites are met before deployment
 */
function validateEnvironment() {
    var results = {
        plugins: {},
        tables: {},
        roles: {},
        users: {},
        summary: { errors: [], warnings: [], info: [] }
    };
    
    gs.info('=== BDM Workspace Environment Validation ===');
    
    // Check required plugins
    var requiredPlugins = {
        'com.snc.ui_builder': 'UI Builder',
        'com.sn_now_experience': 'Now Experience Framework', 
        'com.snc.prm': 'Partner Relationship Management'
    };
    
    for (var pluginId in requiredPlugins) {
        var isActive = gs.getProperty(pluginId + '.active', 'false') === 'true';
        results.plugins[pluginId] = {
            name: requiredPlugins[pluginId],
            active: isActive
        };
        
        if (isActive) {
            results.summary.info.push(requiredPlugins[pluginId] + ' plugin is active');
        } else {
            results.summary.errors.push(requiredPlugins[pluginId] + ' plugin is NOT active');
        }
    }
    
    // Check required tables
    var requiredTables = [
        'sn_prm_channel_partner',
        'sn_csm_service_organization_external_staff',
        'sys_user',
        'sys_user_role'
    ];
    
    requiredTables.forEach(function(tableName) {
        var gr = new GlideRecord(tableName);
        var exists = gr.isValid();
        var count = 0;
        
        if (exists) {
            gr.query();
            count = gr.getRowCount();
        }
        
        results.tables[tableName] = {
            exists: exists,
            recordCount: count
        };
        
        if (exists) {
            results.summary.info.push('Table ' + tableName + ' exists with ' + count + ' records');
            if (count === 0 && tableName !== 'sys_user_role') {
                results.summary.warnings.push('Table ' + tableName + ' exists but has no records');
            }
        } else {
            results.summary.errors.push('Required table ' + tableName + ' does not exist');
        }
    });
    
    // Check required roles
    var requiredRoles = [
        'sn_prm.channel_partner_writer',
        'sn_prm_sales.partner_sales_relationship_mgr'
    ];
    
    requiredRoles.forEach(function(roleName) {
        var role = new GlideRecord('sys_user_role');
        var exists = role.get('name', roleName);
        
        results.roles[roleName] = {
            exists: exists,
            sys_id: exists ? role.getUniqueValue() : null
        };
        
        if (exists) {
            results.summary.info.push('Role ' + roleName + ' exists');
        } else {
            results.summary.errors.push('Required role ' + roleName + ' does not exist');
        }
    });
    
    // Check test users
    var testUsers = ['alva.pennington']; // Add other test users
    
    testUsers.forEach(function(username) {
        var user = new GlideRecord('sys_user');
        var exists = user.get('user_name', username);
        
        results.users[username] = {
            exists: exists,
            active: exists ? user.active.toString() === 'true' : false,
            sys_id: exists ? user.getUniqueValue() : null
        };
        
        if (exists) {
            results.summary.info.push('User ' + username + ' exists and is ' + 
                (results.users[username].active ? 'active' : 'inactive'));
        } else {
            results.summary.warnings.push('Test user ' + username + ' does not exist');
        }
    });
    
    // Summary
    gs.info('=== VALIDATION RESULTS ===');
    gs.info('Errors: ' + results.summary.errors.length);
    gs.info('Warnings: ' + results.summary.warnings.length);
    gs.info('Info: ' + results.summary.info.length);
    
    results.summary.errors.forEach(function(error) {
        gs.error('ERROR: ' + error);
    });
    
    results.summary.warnings.forEach(function(warning) {
        gs.warn('WARNING: ' + warning);
    });
    
    results.summary.info.forEach(function(info) {
        gs.info('INFO: ' + info);
    });
    
    var deploymentReady = results.summary.errors.length === 0;
    gs.info('=== DEPLOYMENT READY: ' + deploymentReady + ' ===');
    
    return results;
}

/**
 * SCRIPT 2: Role Assignment for BDM Users
 * Assigns required roles to specified users
 */
function assignBDMRoles() {
    var users = [
        'alva.pennington'
        // Add more usernames as needed
    ];
    
    var roles = [
        'sn_prm.channel_partner_writer',
        'sn_prm_sales.partner_sales_relationship_mgr'
    ];
    
    gs.info('=== Assigning BDM Roles ===');
    
    users.forEach(function(username) {
        var user = new GlideRecord('sys_user');
        if (user.get('user_name', username)) {
            gs.info('Processing user: ' + username + ' (' + user.name + ')');
            
            roles.forEach(function(roleName) {
                var role = new GlideRecord('sys_user_role');
                if (role.get('name', roleName)) {
                    
                    // Check if user already has role
                    var existingRole = new GlideRecord('sys_user_has_role');
                    existingRole.addQuery('user', user.sys_id);
                    existingRole.addQuery('role', role.sys_id);
                    existingRole.query();
                    
                    if (existingRole.hasNext()) {
                        gs.info('  - Role ' + roleName + ' already assigned');
                    } else {
                        var userRole = new GlideRecord('sys_user_has_role');
                        userRole.user = user.sys_id;
                        userRole.role = role.sys_id;
                        userRole.granted_by = gs.getUserID();
                        var roleId = userRole.insert();
                        
                        if (roleId) {
                            gs.info('  - Successfully assigned role: ' + roleName);
                        } else {
                            gs.error('  - Failed to assign role: ' + roleName);
                        }
                    }
                } else {
                    gs.error('  - Role not found: ' + roleName);
                }
            });
        } else {
            gs.error('User not found: ' + username);
        }
    });
    
    gs.info('=== Role Assignment Complete ===');
}

/**
 * SCRIPT 3: Data Source Health Check
 * Tests all data source endpoints used by the workspace
 */
function testDataSources() {
    var endpoints = [
        {
            name: 'Channel Partners Count',
            url: '/api/now/stats/sn_prm_channel_partner?sysparm_count=true&sysparm_query=active=true'
        },
        {
            name: 'Advisers Count', 
            url: '/api/now/stats/sn_csm_service_organization_external_staff?sysparm_count=true'
        },
        {
            name: 'Channel Partners List',
            url: '/api/now/table/sn_prm_channel_partner?sysparm_display_value=all&sysparm_limit=5&sysparm_query=active=true'
        },
        {
            name: 'Advisers List',
            url: '/api/now/table/sn_csm_service_organization_external_staff?sysparm_display_value=all&sysparm_limit=5'
        },
        {
            name: 'Current User',
            url: '/api/now/table/sys_user?sysparm_display_value=all&sysparm_query=user_name=admin&sysparm_limit=1'
        }
    ];
    
    gs.info('=== Testing Data Sources ===');
    
    endpoints.forEach(function(endpoint) {
        gs.info('Testing: ' + endpoint.name);
        
        try {
            var request = new sn_ws.RESTMessageV2();
            request.setEndpoint('https://' + gs.getProperty('instance_name') + '.service-now.com' + endpoint.url);
            request.setHttpMethod('GET');
            request.setRequestHeader('Accept', 'application/json');
            request.setRequestHeader('Content-Type', 'application/json');
            
            var response = request.execute();
            var statusCode = response.getStatusCode();
            
            if (statusCode == 200) {
                var responseBody = response.getBody();
                var data = JSON.parse(responseBody);
                
                if (endpoint.url.indexOf('/stats/') > -1) {
                    var count = data.result && data.result.stats ? data.result.stats.count : 'unknown';
                    gs.info('  ✓ SUCCESS - Count: ' + count);
                } else if (endpoint.url.indexOf('/table/') > -1) {
                    var recordCount = data.result ? data.result.length : 0;
                    gs.info('  ✓ SUCCESS - Records: ' + recordCount);
                } else {
                    gs.info('  ✓ SUCCESS - Response received');
                }
            } else {
                gs.error('  ✗ FAILED - Status Code: ' + statusCode);
            }
            
        } catch (ex) {
            gs.error('  ✗ ERROR - ' + ex.message);
        }
    });
    
    gs.info('=== Data Source Testing Complete ===');
}

/**
 * SCRIPT 4: Workspace Performance Baseline
 * Establishes performance baselines for monitoring
 */
function establishPerformanceBaseline() {
    gs.info('=== Establishing Performance Baseline ===');
    
    var metrics = {
        timestamp: new GlideDateTime().getDisplayValue(),
        system: {
            nodes: gs.getProperty('glide.cluster.node_count', '1'),
            version: gs.getProperty('glide.buildtag', 'unknown')
        },
        data_volume: {},
        response_times: {}
    };
    
    // Measure data volumes
    var tables = ['sn_prm_channel_partner', 'sn_csm_service_organization_external_staff'];
    
    tables.forEach(function(tableName) {
        var start = new Date().getTime();
        var gr = new GlideRecord(tableName);
        gr.query();
        var count = gr.getRowCount();
        var end = new Date().getTime();
        
        metrics.data_volume[tableName] = {
            count: count,
            query_time_ms: end - start
        };
        
        gs.info('Table ' + tableName + ': ' + count + ' records, query time: ' + (end - start) + 'ms');
    });
    
    // Test API response times
    var apiTests = [
        '/api/now/stats/sn_prm_channel_partner?sysparm_count=true',
        '/api/now/table/sn_prm_channel_partner?sysparm_limit=10'
    ];
    
    apiTests.forEach(function(endpoint) {
        var start = new Date().getTime();
        
        try {
            var request = new sn_ws.RESTMessageV2();
            request.setEndpoint('https://' + gs.getProperty('instance_name') + '.service-now.com' + endpoint);
            request.setHttpMethod('GET');
            request.setRequestHeader('Accept', 'application/json');
            
            var response = request.execute();
            var end = new Date().getTime();
            
            metrics.response_times[endpoint] = {
                status_code: response.getStatusCode(),
                response_time_ms: end - start,
                success: response.getStatusCode() == 200
            };
            
            gs.info('API ' + endpoint + ': ' + (end - start) + 'ms, Status: ' + response.getStatusCode());
            
        } catch (ex) {
            metrics.response_times[endpoint] = {
                error: ex.message,
                success: false
            };
            gs.error('API ' + endpoint + ' failed: ' + ex.message);
        }
    });
    
    // Store baseline in system properties
    gs.setProperty('bdm.workspace.baseline.timestamp', metrics.timestamp);
    gs.setProperty('bdm.workspace.baseline.data', JSON.stringify(metrics));
    
    gs.info('=== Performance Baseline Established ===');
    gs.info('Baseline stored in system properties with prefix "bdm.workspace.baseline"');
    
    return metrics;
}

/**
 * SCRIPT 5: User Group Creation
 * Creates BDM user group with appropriate roles
 */
function createBDMUserGroup() {
    gs.info('=== Creating BDM User Group ===');
    
    var groupName = 'BDM Partner Managers';
    var groupDescription = 'Business Development Managers responsible for partner and adviser management';
    
    // Check if group already exists
    var existingGroup = new GlideRecord('sys_user_group');
    if (existingGroup.get('name', groupName)) {
        gs.info('Group "' + groupName + '" already exists with sys_id: ' + existingGroup.getUniqueValue());
        return existingGroup.getUniqueValue();
    }
    
    // Create new group
    var group = new GlideRecord('sys_user_group');
    group.name = groupName;
    group.description = groupDescription;
    group.active = true;
    group.type = 'itil'; // Standard ServiceNow group
    var groupId = group.insert();
    
    if (groupId) {
        gs.info('Successfully created group: ' + groupName + ' (' + groupId + ')');
        
        // Assign roles to group
        var roles = [
            'sn_prm.channel_partner_writer',
            'sn_prm_sales.partner_sales_relationship_mgr'
        ];
        
        roles.forEach(function(roleName) {
            var role = new GlideRecord('sys_user_role');
            if (role.get('name', roleName)) {
                var groupRole = new GlideRecord('sys_group_has_role');
                groupRole.group = groupId;
                groupRole.role = role.sys_id;
                groupRole.granted_by = gs.getUserID();
                var groupRoleId = groupRole.insert();
                
                if (groupRoleId) {
                    gs.info('  - Assigned role ' + roleName + ' to group');
                } else {
                    gs.error('  - Failed to assign role ' + roleName + ' to group');
                }
            } else {
                gs.error('  - Role not found: ' + roleName);
            }
        });
        
        gs.info('Group creation complete. Add users to this group to grant BDM access.');
        return groupId;
        
    } else {
        gs.error('Failed to create group: ' + groupName);
        return null;
    }
}

// ===== EXECUTION INSTRUCTIONS =====
// 
// Run these functions individually based on your deployment needs:
//
// 1. Pre-deployment validation:
//    validateEnvironment();
//
// 2. Create user group (recommended):
//    createBDMUserGroup();
//
// 3. Assign roles to individual users:
//    assignBDMRoles();
//
// 4. Test data source connectivity:
//    testDataSources();
//
// 5. Establish performance monitoring baseline:
//    establishPerformanceBaseline();
//
// Example: Run validation before deployment
validateEnvironment();