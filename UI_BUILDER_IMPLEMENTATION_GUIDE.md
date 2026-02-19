# BDM Partner Management - UI Builder Workspace Implementation Guide

## 🏗️ Overview

This guide provides complete instructions for creating the BDM Partner Management workspace experience using ServiceNow UI Builder instead of the current UI Page approach.

## 📋 Prerequisites

1. **ServiceNow Instance Access**
   - Admin or workspace_admin role
   - UI Builder plugin activated
   - Now Experience Framework enabled

2. **Existing Data**
   - Channel Partners (`sn_prm_channel_partner`)
   - External Staff (`sn_csm_service_organization_external_staff`)
   - Adviser Accreditations (`x_snc_acenda_crm_e_adviser_accreditation`)

## 🚀 Implementation Steps

### Phase 1: Create Workspace Experience

#### Step 1: Access UI Builder
1. Navigate to **Now Experience UI → UI Builder**
2. Click **Create new experience**
3. Select **Configurable Workspace**
4. Choose **Start from template** or **Start from scratch**

#### Step 2: Workspace Configuration
```json
{
  "workspace": {
    "name": "BDM Partner Management",
    "description": "Business Development Manager workspace for channel partners and adviser compliance",
    "icon": "partner-outline",
    "url_suffix": "bdm_partner_management",
    "roles": [
      "sn_prm.channel_partner_writer",
      "sn_prm_sales.partner_sales_relationship_mgr"
    ],
    "landing_page": "dashboard"
  }
}
```

### Phase 2: Data Sources Setup

#### Data Source 1: Channel Partners Metrics
- **Name**: `channel_partners_metrics`
- **Type**: REST API Data Source
- **Endpoint**: `/api/now/stats/sn_prm_channel_partner`
- **Parameters**: `sysparm_count=true&sysparm_query=active=true`
- **Refresh Interval**: 5 minutes

#### Data Source 2: Advisers Metrics  
- **Name**: `advisers_metrics`
- **Type**: REST API Data Source
- **Endpoint**: `/api/now/stats/sn_csm_service_organization_external_staff`
- **Parameters**: `sysparm_count=true`
- **Refresh Interval**: 5 minutes

#### Data Source 3: Channel Partners List
- **Name**: `channel_partners_list`
- **Type**: REST API Data Source
- **Endpoint**: `/api/now/table/sn_prm_channel_partner`
- **Parameters**: `sysparm_display_value=all&sysparm_limit=20&sysparm_query=active=true^ORDERBYname`
- **Refresh Interval**: 2 minutes

#### Data Source 4: Advisers Requiring Attention
- **Name**: `advisers_attention`
- **Type**: REST API Data Source
- **Endpoint**: `/api/now/table/sn_csm_service_organization_external_staff`
- **Parameters**: `sysparm_display_value=all&sysparm_limit=10&sysparm_query=active=true^ORDERBYDESCsys_updated_on`
- **Refresh Interval**: 2 minutes

#### Data Source 5: Current User
- **Name**: `current_user`
- **Type**: REST API Data Source
- **Endpoint**: `/api/now/table/sys_user`
- **Parameters**: `sysparm_display_value=all&sysparm_query=user_name=javascript:gs.getUserName()&sysparm_limit=1`
- **Refresh Interval**: Session-based

### Phase 3: Page Structure

#### Page 1: Dashboard (Landing Page)

**Layout**: 12-column grid

**Section 1: Welcome Header (12 cols)**
```json
{
  "component": "header",
  "data_binding": "current_user",
  "template": "Welcome, {{result[0].first_name.display_value}}",
  "subtitle": "{{current_date | date:'EEEE, MMMM d, yyyy'}}",
  "background": "gradient-primary"
}
```

**Section 2: Key Metrics (12 cols, 4-column grid)**
```json
{
  "component": "metric_cards",
  "layout": "4_column_grid",
  "cards": [
    {
      "title": "Total Channel Partners",
      "value": "{{channel_partners_metrics.result.stats.count}}",
      "icon": "building-outline",
      "color": "primary"
    },
    {
      "title": "Total Advisers",
      "value": "{{advisers_metrics.result.stats.count}}",
      "icon": "people-outline", 
      "color": "info"
    },
    {
      "title": "Advisers At Risk",
      "value": "0",
      "icon": "warning-outline",
      "color": "warning"
    },
    {
      "title": "Advisers Non-Compliant", 
      "value": "0",
      "icon": "alert-outline",
      "color": "danger"
    }
  ]
}
```

**Section 3: Main Content (8 cols)**
```json
{
  "component": "data_table",
  "title": "My Channel Partners",
  "data_source": "channel_partners_list",
  "columns": [
    {
      "field": "name.display_value",
      "label": "Name",
      "sortable": true,
      "link": "/sn_prm_channel_partner.do?sys_id={{sys_id.value}}"
    },
    {
      "field": "service_organization.display_value", 
      "label": "Service Organization"
    },
    {
      "field": "state.display_value",
      "label": "State"
    },
    {
      "field": "active.display_value",
      "label": "Status",
      "renderer": "status_badge"
    }
  ],
  "actions": [
    {
      "label": "View All",
      "action": "navigate",
      "target": "/sn_prm_channel_partner_list.do"
    },
    {
      "label": "Add New",
      "action": "navigate", 
      "target": "/sn_prm_channel_partner.do?sys_id=-1"
    }
  ],
  "features": {
    "search": true,
    "pagination": true,
    "export": true
  }
}
```

**Section 4: Sidebar (4 cols)**
```json
{
  "component": "card_container",
  "cards": [
    {
      "component": "list",
      "title": "Advisers Requiring Attention",
      "data_source": "advisers_attention",
      "item_template": {
        "title": "{{name.display_value}}",
        "subtitle": "{{channel_partner.display_value}}",
        "description": "Recent activity",
        "link": "/sn_csm_service_organization_external_staff.do?sys_id={{sys_id.value}}"
      }
    },
    {
      "component": "button_group",
      "title": "Quick Actions",
      "buttons": [
        {
          "label": "View All Channel Partners",
          "action": "navigate",
          "target": "/sn_prm_channel_partner_list.do",
          "style": "primary"
        },
        {
          "label": "View All Advisers", 
          "action": "navigate",
          "target": "/sn_csm_service_organization_external_staff_list.do",
          "style": "secondary"
        },
        {
          "label": "Add New Channel Partner",
          "action": "navigate",
          "target": "/sn_prm_channel_partner.do?sys_id=-1",
          "style": "success"
        },
        {
          "label": "Add New Adviser",
          "action": "navigate", 
          "target": "/sn_csm_service_organization_external_staff.do?sys_id=-1",
          "style": "success"
        }
      ]
    }
  ]
}
```

#### Page 2: Channel Partners
```json
{
  "page": "channel_partners",
  "title": "Channel Partners",
  "components": [
    {
      "component": "data_table",
      "data_source": "channel_partners_extended",
      "full_page": true,
      "advanced_features": {
        "search": true,
        "filters": true,
        "sorting": true,
        "export": true,
        "bulk_actions": true
      }
    }
  ]
}
```

#### Page 3: Advisers
```json
{
  "page": "advisers", 
  "title": "Advisers",
  "components": [
    {
      "component": "data_table",
      "data_source": "advisers_extended",
      "full_page": true,
      "advanced_features": {
        "search": true,
        "filters": true,
        "sorting": true,
        "export": true,
        "bulk_actions": true
      }
    }
  ]
}
```

#### Page 4: Accreditations
```json
{
  "page": "accreditations",
  "title": "Accreditations", 
  "components": [
    {
      "component": "data_table",
      "data_source": "accreditations_list",
      "full_page": true,
      "advanced_features": {
        "search": true,
        "filters": true,
        "sorting": true,
        "export": true
      }
    }
  ]
}
```

### Phase 4: Navigation Configuration

#### Main Navigation
```json
{
  "navigation": {
    "items": [
      {
        "label": "Home", 
        "icon": "home-outline",
        "page": "dashboard"
      },
      {
        "label": "Channel Partners",
        "icon": "business-outline", 
        "page": "channel_partners"
      },
      {
        "label": "Advisers",
        "icon": "people-outline",
        "page": "advisers"
      },
      {
        "label": "Accreditations",
        "icon": "school-outline", 
        "page": "accreditations"
      },
      {
        "label": "Reports",
        "icon": "stats-chart-outline",
        "type": "separator",
        "items": [
          {
            "label": "Compliance Report",
            "action": "navigate",
            "target": "/sys_report.do"
          }
        ]
      }
    ]
  }
}
```

## 🛠️ Step-by-Step Creation Process

### Step 1: Create Workspace
1. **UI Builder** → **Create Experience** → **Configurable Workspace**
2. **Name**: "BDM Partner Management"
3. **URL Suffix**: "bdm_partner_management"
4. **Roles**: Add the PRM roles

### Step 2: Configure Data Sources
1. **Data Sources tab** → **Add Data Source**
2. Create each data source listed above
3. Test each data source with sample queries

### Step 3: Build Dashboard Page
1. **Pages tab** → **Add Page** → **Dashboard**
2. **Layout** → Select 12-column grid
3. **Add Components** in this order:
   - Header component (12 cols)
   - Metric cards (12 cols, 4-column grid)
   - Data table (8 cols)
   - Card container (4 cols)

### Step 4: Configure Data Bindings
1. **Select each component**
2. **Data tab** → **Bind to data source**
3. **Configure field mappings**
4. **Set refresh intervals**

### Step 5: Add Additional Pages
1. **Channel Partners page** with full data table
2. **Advisers page** with full data table  
3. **Accreditations page** with full data table

### Step 6: Configure Navigation
1. **Navigation tab** → **Configure menu**
2. **Add navigation items** for each page
3. **Set icons and labels**
4. **Configure page routing**

### Step 7: Theming & Styling
1. **Theme tab** → **Select ServiceNow theme**
2. **Customize colors** to match branding
3. **Configure responsive breakpoints**
4. **Test mobile layout**

### Step 8: Publish & Deploy
1. **Preview** → Test all functionality
2. **Publish** → Make available to users
3. **Export** → Create update set for other environments

## 🎯 User Assignment

After creating the workspace:

1. **Role Assignment** → Same as before:
   - `sn_prm.channel_partner_writer`
   - `sn_prm_sales.partner_sales_relationship_mgr`

2. **Access URL**: 
   - `https://[instance].service-now.com/now/workspace/bdm_partner_management`

## 🔄 Migration from UI Page

### Option 1: Replace Application Menu
Update the existing application menu to point to the new workspace:
```javascript
query: 'now/workspace/bdm_partner_management'
```

### Option 2: Parallel Deployment
- Keep existing UI Page for comparison
- Gradually migrate users to new workspace
- Retire UI Page after validation

## 📱 Mobile Optimization

UI Builder workspaces are automatically mobile-optimized with:
- **Responsive layouts**
- **Touch-friendly interactions** 
- **Offline capabilities**
- **Push notifications** (if configured)

## 🧪 Testing Checklist

- [ ] Dashboard loads with all metrics
- [ ] Channel Partners table displays correctly
- [ ] Search and filters work
- [ ] Navigation between pages works
- [ ] Quick actions open correct forms
- [ ] Mobile layout is responsive
- [ ] Data refreshes automatically
- [ ] User permissions are enforced

## 🚀 Advanced Features

### Custom Components
If needed, create custom components for:
- Australian compliance indicators
- Specialized financial services widgets
- Custom charts and visualizations

### Integration Options
- **Push notifications** for compliance alerts
- **Mobile app** deployment
- **Embedded analytics** 
- **Third-party integrations**

## 📊 Performance Optimization

- **Data source caching** (5-minute intervals)
- **Lazy loading** for large tables
- **Progressive loading** for dashboard
- **Offline mode** for mobile users

---

This implementation will provide a much more maintainable and user-friendly experience compared to the current UI Page approach!