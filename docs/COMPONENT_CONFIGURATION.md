# UI Builder Component Configuration Guide

## 🧩 Component Overview

This guide provides detailed configuration instructions for all UI Builder components used in the BDM Partner Management workspace.

## 📊 Dashboard Components

### 1. Welcome Header Component

**Component Type**: Header/Banner  
**Purpose**: Personalized welcome message with current date

```json
{
  "component_type": "header",
  "name": "welcome_banner",
  "configuration": {
    "layout": {
      "columns": 12,
      "background": "gradient-primary",
      "padding": "large",
      "text_align": "left"
    },
    "data_binding": {
      "data_source": "current_user",
      "title_template": "Welcome, {{result[0].first_name.display_value | default:'User'}}",
      "subtitle_template": "{{current_date | date:'EEEE, MMMM d, yyyy'}}",
      "fallback": {
        "title": "Welcome, User",
        "subtitle": "Today"
      }
    },
    "styling": {
      "title": {
        "font_size": "2.2rem",
        "font_weight": "600",
        "color": "white",
        "margin_bottom": "8px"
      },
      "subtitle": {
        "font_size": "1.1rem",
        "color": "rgba(255,255,255,0.9)",
        "margin": "0"
      }
    }
  }
}
```

**Configuration Steps**:
1. Add Header component to page
2. Set data binding to `current_user` data source
3. Configure templates with user first name
4. Set gradient background styling
5. Test with different user accounts

### 2. Metrics Cards Component

**Component Type**: KPI/Metrics Cards  
**Purpose**: Display key business metrics in card layout

```json
{
  "component_type": "metrics_cards",
  "name": "key_metrics",
  "configuration": {
    "layout": {
      "columns": 12,
      "grid": "4_equal_columns",
      "gap": "medium"
    },
    "cards": [
      {
        "id": "total_partners",
        "title": "Total Channel Partners",
        "data_binding": {
          "data_source": "channel_partners_metrics", 
          "value": "{{result.stats.count | number}}",
          "fallback": "0"
        },
        "styling": {
          "icon": "business-outline",
          "color": "primary",
          "border_left": "4px solid #28a745"
        },
        "actions": {
          "click": {
            "type": "navigate",
            "target": "/now/workspace/bdm_partner_management/channel_partners"
          }
        }
      },
      {
        "id": "total_advisers", 
        "title": "Total Advisers",
        "data_binding": {
          "data_source": "advisers_metrics",
          "value": "{{result.stats.count | number}}",
          "fallback": "0"
        },
        "styling": {
          "icon": "people-outline",
          "color": "info",
          "border_left": "4px solid #17a2b8"
        },
        "actions": {
          "click": {
            "type": "navigate", 
            "target": "/now/workspace/bdm_partner_management/advisers"
          }
        }
      },
      {
        "id": "advisers_at_risk",
        "title": "Advisers At Risk", 
        "data_binding": {
          "value": "0",
          "note": "Future: {{compliance_metrics.at_risk | number}}"
        },
        "styling": {
          "icon": "warning-outline",
          "color": "warning", 
          "border_left": "4px solid #ffc107"
        }
      },
      {
        "id": "advisers_non_compliant",
        "title": "Advisers Non-Compliant",
        "data_binding": {
          "value": "0",
          "note": "Future: {{compliance_metrics.non_compliant | number}}"
        },
        "styling": {
          "icon": "alert-outline",
          "color": "danger",
          "border_left": "4px solid #dc3545"
        }
      }
    ]
  }
}
```

**Configuration Steps**:
1. Add Metrics/KPI component
2. Configure 4-column grid layout
3. Set up data bindings for each card
4. Configure icons and colors
5. Add click actions for navigation

### 3. Channel Partners Data Table

**Component Type**: Data Table  
**Purpose**: Main table showing channel partner information

```json
{
  "component_type": "data_table",
  "name": "channel_partners_table",
  "configuration": {
    "layout": {
      "columns": 8,
      "title": "My Channel Partners",
      "show_title": true
    },
    "data_binding": {
      "data_source": "channel_partners_list",
      "refresh_interval": 120000
    },
    "columns": [
      {
        "field": "name.display_value",
        "label": "Name",
        "sortable": true,
        "searchable": true,
        "width": "30%",
        "renderer": {
          "type": "link",
          "url": "/sn_prm_channel_partner.do?sys_id={{sys_id.value}}",
          "target": "_blank",
          "styling": {
            "color": "#667eea",
            "font_weight": "600",
            "text_decoration": "underline"
          }
        }
      },
      {
        "field": "service_organization.display_value",
        "label": "Service Organization", 
        "sortable": true,
        "width": "25%"
      },
      {
        "field": "state.display_value",
        "label": "State",
        "sortable": true,
        "width": "15%"
      },
      {
        "field": "active.display_value",
        "label": "Status",
        "sortable": true,
        "width": "15%",
        "renderer": {
          "type": "status_badge",
          "conditions": [
            {
              "value": "true",
              "display": "Active",
              "class": "status-active",
              "color": "#28a745"
            },
            {
              "value": "false", 
              "display": "Inactive",
              "class": "status-inactive",
              "color": "#dc3545"
            }
          ]
        }
      },
      {
        "field": "actions",
        "label": "Actions",
        "width": "15%",
        "renderer": {
          "type": "button_group",
          "buttons": [
            {
              "label": "View",
              "icon": "eye-outline",
              "action": {
                "type": "navigate",
                "url": "/sn_prm_channel_partner.do?sys_id={{sys_id.value}}",
                "target": "_blank"
              },
              "styling": {
                "size": "small",
                "variant": "secondary"
              }
            }
          ]
        }
      }
    ],
    "features": {
      "search": {
        "enabled": true,
        "placeholder": "Search partners...",
        "fields": ["name.display_value", "service_organization.display_value"]
      },
      "pagination": {
        "enabled": true,
        "page_size": 10,
        "show_size_selector": true
      },
      "sorting": {
        "enabled": true,
        "default_sort": {
          "field": "name.display_value",
          "direction": "asc"
        }
      },
      "export": {
        "enabled": true,
        "formats": ["csv", "excel"]
      }
    },
    "empty_state": {
      "icon": "business-outline",
      "title": "No Channel Partners Found",
      "description": "No active channel partners match your criteria",
      "actions": [
        {
          "label": "Add New Partner",
          "action": {
            "type": "navigate",
            "url": "/sn_prm_channel_partner.do?sys_id=-1"
          }
        }
      ]
    }
  }
}
```

**Configuration Steps**:
1. Add Data Table component (8 columns wide)
2. Bind to `channel_partners_list` data source
3. Configure 5 columns with appropriate renderers
4. Enable search, pagination, sorting
5. Set up empty state message

### 4. Advisers Attention List

**Component Type**: List/Card List  
**Purpose**: Sidebar showing advisers requiring attention

```json
{
  "component_type": "list",
  "name": "advisers_attention_list",
  "configuration": {
    "layout": {
      "columns": 4,
      "title": "Advisers Requiring Attention",
      "show_title": true,
      "container_styling": {
        "background": "white",
        "padding": "20px",
        "border_radius": "8px",
        "box_shadow": "0 2px 10px rgba(0,0,0,0.1)"
      }
    },
    "data_binding": {
      "data_source": "advisers_attention",
      "refresh_interval": 120000
    },
    "list_item": {
      "template": {
        "title": "{{name.display_value}}",
        "subtitle": "{{channel_partner.display_value | default:'No Partner Assigned'}}",
        "description": "Recent activity",
        "avatar": {
          "type": "initials",
          "text": "{{name.display_value | initials}}",
          "background_color": "#667eea"
        }
      },
      "actions": {
        "click": {
          "type": "navigate",
          "url": "/sn_csm_service_organization_external_staff.do?sys_id={{sys_id.value}}",
          "target": "_blank"
        }
      },
      "styling": {
        "padding": "15px 0",
        "border_bottom": "1px solid #e9ecef",
        "hover_background": "#f8f9fa"
      }
    },
    "empty_state": {
      "icon": "checkmark-circle-outline",
      "title": "All Good!",
      "description": "No advisers requiring attention"
    }
  }
}
```

### 5. Quick Actions Component

**Component Type**: Button Group  
**Purpose**: Quick action buttons for common tasks

```json
{
  "component_type": "button_group",
  "name": "quick_actions",
  "configuration": {
    "layout": {
      "columns": 4,
      "title": "Quick Actions",
      "show_title": true,
      "container_styling": {
        "background": "white",
        "padding": "20px",
        "border_radius": "8px", 
        "box_shadow": "0 2px 10px rgba(0,0,0,0.1)",
        "margin_top": "20px"
      }
    },
    "buttons": [
      {
        "id": "view_all_partners",
        "label": "View All Channel Partners",
        "icon": "business-outline",
        "action": {
          "type": "navigate",
          "url": "/sn_prm_channel_partner_list.do",
          "target": "_blank"
        },
        "styling": {
          "variant": "primary",
          "full_width": true,
          "margin_bottom": "12px"
        }
      },
      {
        "id": "view_all_advisers",
        "label": "View All Advisers",
        "icon": "people-outline", 
        "action": {
          "type": "navigate",
          "url": "/sn_csm_service_organization_external_staff_list.do",
          "target": "_blank"
        },
        "styling": {
          "variant": "secondary",
          "full_width": true,
          "margin_bottom": "12px"
        }
      },
      {
        "id": "add_new_partner",
        "label": "Add New Channel Partner",
        "icon": "add-outline",
        "action": {
          "type": "navigate",
          "url": "/sn_prm_channel_partner.do?sys_id=-1",
          "target": "_blank"
        },
        "styling": {
          "variant": "success", 
          "full_width": true,
          "margin_bottom": "12px"
        }
      },
      {
        "id": "add_new_adviser",
        "label": "Add New Adviser",
        "icon": "person-add-outline",
        "action": {
          "type": "navigate",
          "url": "/sn_csm_service_organization_external_staff.do?sys_id=-1", 
          "target": "_blank"
        },
        "styling": {
          "variant": "success",
          "full_width": true
        }
      }
    ]
  }
}
```

## 📄 Full Page Components

### 6. Extended Data Table (Full Page)

**Component Type**: Data Table (Full Page)  
**Purpose**: Complete data tables for dedicated pages

```json
{
  "component_type": "data_table",
  "name": "full_page_table",
  "configuration": {
    "layout": {
      "columns": 12,
      "full_page": true,
      "show_header": true
    },
    "features": {
      "advanced_search": {
        "enabled": true,
        "fields": ["name", "service_organization", "state"],
        "operators": ["contains", "equals", "starts_with"]
      },
      "advanced_filtering": {
        "enabled": true,
        "filter_groups": [
          {
            "label": "Status",
            "field": "active.display_value",
            "type": "radio",
            "options": ["Active", "Inactive"]
          },
          {
            "label": "State",
            "field": "state.display_value", 
            "type": "checkbox",
            "options": ["NSW", "VIC", "QLD", "SA", "WA", "TAS", "NT", "ACT"]
          }
        ]
      },
      "bulk_actions": {
        "enabled": true,
        "actions": [
          {
            "label": "Export Selected",
            "action": "export_selection"
          },
          {
            "label": "Update Status",
            "action": "bulk_update",
            "field": "active"
          }
        ]
      },
      "column_management": {
        "enabled": true,
        "hideable_columns": ["service_organization", "state"],
        "resizable": true,
        "reorderable": true
      }
    }
  }
}
```

## 🎨 Styling and Theming

### Global Styles
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #6c757d; 
  --success-color: #28a745;
  --warning-color: #ffc107;
  --danger-color: #dc3545;
  --info-color: #17a2b8;
}

.metric-card {
  transition: transform 0.2s ease;
}

.metric-card:hover {
  transform: translateY(-2px);
}

.status-active {
  background: #d4edda;
  color: #155724;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-inactive {
  background: #f8d7da;
  color: #721c24;
  padding: 4px 12px;
  border-radius: 20px; 
  font-size: 0.85rem;
  font-weight: 600;
}
```

### Responsive Breakpoints
```json
{
  "responsive": {
    "mobile": {
      "max_width": "767px",
      "modifications": {
        "metrics_cards": {
          "grid": "2_column_stack"
        },
        "main_table": {
          "columns": 12,
          "hide_columns": ["service_organization", "state"]
        },
        "sidebar": {
          "position": "bottom",
          "columns": 12
        }
      }
    },
    "tablet": {
      "min_width": "768px",
      "max_width": "1023px",
      "modifications": {
        "metrics_cards": {
          "grid": "2x2_grid"
        }
      }
    }
  }
}
```

## 🔧 Component Configuration Steps

### Step-by-Step Implementation

**1. Dashboard Page Setup**
1. Create new page in UI Builder
2. Set 12-column grid layout
3. Add header component (12 cols)
4. Add metrics component (12 cols)
5. Add main table (8 cols)
6. Add sidebar container (4 cols)

**2. Data Binding**
1. Select each component
2. Go to Data tab
3. Select appropriate data source
4. Configure field mappings
5. Set refresh intervals

**3. Styling Configuration**
1. Select component
2. Go to Style tab
3. Configure colors, fonts, spacing
4. Set hover effects
5. Configure responsive behavior

**4. Action Configuration**
1. Select interactive elements
2. Go to Actions tab
3. Configure click/tap actions
4. Set navigation targets
5. Test action behavior

## 🧪 Testing Components

### Component Testing Checklist
- [ ] Data loads correctly
- [ ] Styling matches design  
- [ ] Actions work as expected
- [ ] Responsive design functions
- [ ] Error states display properly
- [ ] Loading states show correctly
- [ ] Empty states are informative
- [ ] Performance is acceptable

### Browser Testing
Test all components in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Android Chrome)

## 🚨 Troubleshooting Components

### Common Issues

**Data not displaying**:
- Check data source connection
- Verify field mappings
- Test data source independently
- Check user permissions

**Styling not applied**:
- Clear browser cache
- Check CSS specificity
- Verify theme settings
- Test in incognito mode

**Actions not working**:
- Check action configuration
- Verify URL targets
- Test with browser developer tools
- Check for JavaScript errors

**Performance issues**:
- Optimize data queries
- Increase cache durations
- Implement lazy loading
- Reduce component complexity