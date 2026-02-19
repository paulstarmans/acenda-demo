# BDM Partner Management Workspace - Deployment Guide

## 🚀 Deployment Overview

This guide provides step-by-step instructions for deploying the BDM Partner Management workspace from development through production environments.

## 📋 Pre-Deployment Checklist

### Prerequisites Verification
- [ ] ServiceNow Tokyo or later version
- [ ] UI Builder plugin activated
- [ ] Now Experience Framework enabled
- [ ] PRM plugin activated and configured
- [ ] Required roles created and assigned
- [ ] Test data available for validation
- [ ] Backup procedures in place

### Environment Requirements
- [ ] **Development**: UI Builder workspace created and tested
- [ ] **Test/UAT**: Clean environment for user acceptance testing
- [ ] **Production**: Production ServiceNow instance ready

### Documentation Readiness
- [ ] Technical documentation complete
- [ ] User training materials prepared
- [ ] Support procedures documented
- [ ] Change management approvals obtained

## 🏗️ Deployment Architecture

### Environment Flow
```
Development → Test/UAT → Production
     ↓           ↓          ↓
UI Builder → Update Set → Update Set
Workspace     Export      Import
```

### Component Dependencies
```
1. Core ServiceNow Platform
   ├── UI Builder Plugin
   ├── Now Experience Framework
   └── PRM Plugin
2. BDM Workspace
   ├── Data Sources (9 sources)
   ├── Pages (4 pages)
   ├── Components (15+ components)
   └── Navigation (5 menu items)
3. Security Configuration
   ├── Roles Assignment
   ├── ACL Configuration
   └── User Group Setup
```

## 📦 Export Process (Development to Test)

### Step 1: Export UI Builder Workspace

1. **Access UI Builder**
   - Navigate to **Now Experience UI → UI Builder**
   - Find "BDM Partner Management" workspace
   - Click workspace name to open

2. **Prepare for Export**
   - Verify all components are working
   - Test all data sources
   - Confirm responsive design
   - Document any custom configurations

3. **Export Workspace**
   ```bash
   # In UI Builder:
   1. Click "Export" button (top right)
   2. Select "Full Workspace Export"
   3. Include all dependencies: ☑️ Data Sources ☑️ Themes ☑️ Components
   4. Export Format: "Update Set"
   5. Click "Generate Export"
   6. Download .xml update set file
   ```

4. **Export Metadata**
   ```bash
   # Create update set for related metadata:
   1. System Update Sets → New Update Set
   2. Name: "BDM Workspace Support - v1.0"
   3. Capture:
      - User roles (if custom)
      - Access controls (if custom)
      - Supporting business rules
      - Menu configurations
   4. Complete update set
   5. Export to XML
   ```

### Step 2: Package Supporting Components

Create comprehensive deployment package:
```
BDM_Workspace_Deployment_v1.0/
├── 01_UI_Builder_Workspace.xml
├── 02_Supporting_Metadata.xml
├── 03_Configuration_Scripts.js
├── docs/
│   ├── DEPLOYMENT_NOTES.md
│   ├── ROLLBACK_PROCEDURES.md
│   └── TESTING_CHECKLIST.md
└── scripts/
    ├── pre_deployment_checks.js
    ├── post_deployment_validation.js
    └── rollback_scripts.js
```

## 📥 Import Process (Test/Production)

### Step 1: Pre-Import Verification

1. **Environment Health Check**
   ```javascript
   // Run in Scripts - Background
   // Verify prerequisites
   var checks = {
       uiBuilder: gs.getProperty('com.snc.ui_builder.active', 'false'),
       nowExperience: gs.getProperty('com.sn_now_experience.active', 'false'),
       prm: gs.getProperty('com.snc.prm.active', 'false')
   };
   
   gs.info('Environment Check: ' + JSON.stringify(checks));
   
   // Verify required tables exist
   var tables = ['sn_prm_channel_partner', 'sn_csm_service_organization_external_staff'];
   tables.forEach(function(table) {
       var gr = new GlideRecord(table);
       gs.info('Table ' + table + ' exists: ' + gr.isValid());
   });
   ```

2. **Backup Current State**
   ```bash
   # Create backup update set
   1. System Update Sets → New Update Set
   2. Name: "PRE_BDM_WORKSPACE_BACKUP_[DATE]"
   3. Capture current state of:
      - Existing workspaces
      - Related roles
      - Menu configurations
   4. Export as safety backup
   ```

### Step 2: Import Update Sets

1. **Import Supporting Metadata First**
   ```bash
   # Import order is important:
   1. System Update Sets → Retrieved Update Sets
   2. Import "02_Supporting_Metadata.xml"
   3. Preview update set
   4. Resolve any conflicts
   5. Commit update set
   6. Verify no errors in system logs
   ```

2. **Import UI Builder Workspace**
   ```bash
   1. Now Experience UI → UI Builder
   2. Click "Import" button
   3. Select "01_UI_Builder_Workspace.xml"
   4. Review import preview:
      - Data sources (should show 9)
      - Pages (should show 4)  
      - Components (should show 15+)
   5. Resolve any conflicts
   6. Complete import
   7. Verify workspace appears in workspace list
   ```

### Step 3: Post-Import Configuration

1. **Configure Data Sources**
   ```javascript
   // Verify data source connectivity
   // Run in Scripts - Background
   var dataSources = [
       'channel_partners_metrics',
       'advisers_metrics', 
       'channel_partners_list',
       'advisers_attention',
       'current_user'
   ];
   
   dataSources.forEach(function(source) {
       // Test data source connection
       // Log results
       gs.info('Testing data source: ' + source);
   });
   ```

2. **Verify Security Configuration**
   ```javascript
   // Check role assignments
   var roles = ['sn_prm.channel_partner_writer', 'sn_prm_sales.partner_sales_relationship_mgr'];
   roles.forEach(function(roleName) {
       var role = new GlideRecord('sys_user_role');
       if (role.get('name', roleName)) {
           gs.info('Role exists: ' + roleName);
       } else {
           gs.error('Missing role: ' + roleName);
       }
   });
   ```

3. **Configure Navigation**
   - Verify workspace appears in application navigator
   - Test menu items load correctly
   - Confirm role-based access works

## 🧪 Post-Deployment Validation

### Step 1: Technical Validation

1. **Functional Testing**
   ```bash
   # Test checklist:
   - [ ] Workspace loads without errors
   - [ ] All data sources return data
   - [ ] Components render correctly
   - [ ] Navigation works properly
   - [ ] Search functionality works
   - [ ] Mobile responsive design functions
   - [ ] Cross-browser compatibility confirmed
   ```

2. **Performance Testing**
   ```bash
   # Performance benchmarks:
   - [ ] Dashboard loads < 3 seconds
   - [ ] Data tables load < 2 seconds
   - [ ] Search responds < 1 second
   - [ ] Navigation < 500ms
   ```

3. **Security Testing**
   ```bash
   # Security validation:
   - [ ] Role-based access works
   - [ ] Unauthorized users blocked
   - [ ] Data filtering by permissions
   - [ ] Audit logs capture access
   ```

### Step 2: Business Validation

1. **User Acceptance Testing**
   - Create test user accounts
   - Provide user guide to testers
   - Execute business scenarios
   - Collect feedback and issues

2. **Integration Testing**
   - Test with actual business data
   - Verify data accuracy
   - Test workflow integration
   - Validate reporting capabilities

## 👥 User Setup and Training

### Step 1: Role Assignment

1. **Assign Roles to Users**
   ```javascript
   // Script to assign roles (run as admin)
   var users = ['alva.pennington', 'john.doe', 'jane.smith']; // Add actual usernames
   var roles = ['sn_prm.channel_partner_writer', 'sn_prm_sales.partner_sales_relationship_mgr'];
   
   users.forEach(function(username) {
       var user = new GlideRecord('sys_user');
       if (user.get('user_name', username)) {
           roles.forEach(function(roleName) {
               var role = new GlideRecord('sys_user_role');
               if (role.get('name', roleName)) {
                   var userRole = new GlideRecord('sys_user_has_role');
                   userRole.user = user.sys_id;
                   userRole.role = role.sys_id;
                   userRole.insert();
                   gs.info('Assigned ' + roleName + ' to ' + username);
               }
           });
       }
   });
   ```

2. **Create User Groups** (Optional but recommended)
   ```bash
   1. System Security → Users and Groups → Groups
   2. Create "BDM Partner Managers" group
   3. Assign BDM roles to group
   4. Add users to group
   5. Manage access through group membership
   ```

### Step 2: Training Rollout

1. **Phase 1: Power Users (Week 1)**
   - Select 3-5 experienced BDM users
   - Provide comprehensive training
   - Use as change champions

2. **Phase 2: Department Rollout (Week 2-3)**
   - Train remaining BDM team members
   - Use power users as support
   - Collect feedback and issues

3. **Phase 3: Organization-wide (Week 4+)**
   - Extend to other departments if applicable
   - Monitor adoption and usage
   - Provide ongoing support

## 📊 Go-Live Procedures

### Step 1: Go-Live Preparation

1. **Final Pre-Production Testing**
   - Execute full test suite
   - Performance testing with production data volumes
   - Security penetration testing
   - Disaster recovery testing

2. **Communication Plan**
   ```bash
   # Stakeholder communication:
   - [ ] Executive sponsor notification
   - [ ] User community announcement  
   - [ ] IT support team briefing
   - [ ] Change management notification
   - [ ] Training schedule communication
   ```

3. **Support Readiness**
   - Help desk procedures documented
   - Support team trained
   - Escalation procedures defined
   - Monitoring alerts configured

### Step 2: Go-Live Execution

1. **Production Deployment** (Maintenance Window)
   ```bash
   # Deployment timeline (2-hour window):
   Hour 1:
   - [ ] Import supporting metadata (30 min)
   - [ ] Import workspace (30 min)
   
   Hour 2:  
   - [ ] Configuration validation (30 min)
   - [ ] User access testing (15 min)
   - [ ] Go-live decision (15 min)
   ```

2. **Go-Live Validation**
   - Test with real user accounts
   - Verify data accuracy
   - Confirm performance meets targets
   - Execute smoke tests

3. **User Notification**
   - Send go-live notification
   - Provide quick start guide
   - Share support contact information
   - Schedule optional training sessions

## 📈 Post-Deployment Monitoring

### Day 1-3: Critical Monitoring
- [ ] Monitor error logs every 2 hours
- [ ] Track user login success rates
- [ ] Monitor performance metrics
- [ ] Collect immediate user feedback
- [ ] Address critical issues immediately

### Week 1: Stabilization
- [ ] Daily performance reports
- [ ] User adoption tracking
- [ ] Issue trend analysis
- [ ] Training effectiveness measurement
- [ ] Documentation updates based on feedback

### Month 1: Optimization
- [ ] Performance optimization
- [ ] User experience improvements
- [ ] Additional training if needed
- [ ] Expand functionality based on feedback
- [ ] Plan next iteration features

## 🔄 Rollback Procedures

### Emergency Rollback (Critical Issues)

1. **Immediate Actions**
   ```bash
   # If critical failure occurs:
   1. Disable workspace immediately
   2. Restore from backup update set
   3. Notify all stakeholders
   4. Document failure cause
   5. Initiate investigation
   ```

2. **Rollback Steps**
   ```javascript
   // Deactivate workspace
   // Run in Scripts - Background
   var workspace = new GlideRecord('sys_ux_lib_workspace');
   if (workspace.get('name', 'BDM Partner Management')) {
       workspace.active = false;
       workspace.update();
       gs.info('Workspace deactivated');
   }
   ```

### Planned Rollback (Controlled)

1. **User Communication**
   - Notify users of planned rollback
   - Provide timeline and reasons
   - Set expectations for resolution

2. **Data Preservation**
   - Export any user data created
   - Document configuration changes
   - Preserve user feedback and issues

3. **Environment Restoration**
   - Restore from backup update sets
   - Verify system stability
   - Test basic functionality

## 📚 Success Metrics

### Technical Metrics
- **Deployment Success Rate**: 100% (no failed deployments)
- **Post-Deployment Issues**: < 3 critical issues in first week
- **System Uptime**: > 99.9% after go-live
- **Performance**: Meet all defined performance targets

### Business Metrics  
- **User Adoption**: > 80% of BDM users actively using workspace within 30 days
- **User Satisfaction**: > 4.0/5.0 rating in post-implementation survey
- **Task Efficiency**: > 25% reduction in partner management task time
- **Data Quality**: > 95% data accuracy in partner/adviser records

### Support Metrics
- **Support Tickets**: < 10 tickets per 100 users in first month
- **Training Completion**: > 90% of users complete training
- **Self-Service Success**: > 70% of questions answered via documentation
- **Issue Resolution Time**: < 4 hours for critical issues, < 24 hours for non-critical

---

**Deployment Timeline Summary**: 2-4 weeks from development completion to full production rollout, depending on organization size and change management requirements.