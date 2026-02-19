# Data Sources Configuration Guide

## 📊 Overview

This document provides detailed specifications for all data sources used in the BDM Partner Management workspace. Each data source is configured as a REST API data source in UI Builder.

## 🔧 Data Source Templates

### Template Structure
```json
{
  "name": "data_source_name",
  "type": "REST API Data Source",
  "endpoint": "/api/now/...",
  "method": "GET",
  "parameters": {
    "sysparm_display_value": "all",
    "sysparm_limit": "number",
    "sysparm_query": "encoded_query"
  },
  "headers": {
    "Accept": "application/json",
    "X-UserToken": "{{user_token}}"
  },
  "cache_duration": "300000",
  "auto_refresh": true
}
```

## 📈 Core Data Sources

### 1. Channel Partners Metrics
**Purpose**: Dashboard KPI - Total active channel partners count

```json
{
  "name": "channel_partners_metrics",
  "description": "Count of active channel partners for dashboard metrics",
  "endpoint": "/api/now/stats/sn_prm_channel_partner",
  "method": "GET",
  "parameters": {
    "sysparm_count": "true",
    "sysparm_query": "active=true"
  },
  "cache_duration": "300000",
  "expected_response": {
    "result": {
      "stats": {
        "count": "number"
      }
    }
  },
  "fallback_value": 0,
  "error_handling": "display_cached_or_zero"
}
```

**Implementation Steps**:
1. UI Builder → Data Sources → Add Data Source
2. Name: `channel_partners_metrics`  
3. Type: REST API Data Source
4. URL: `/api/now/stats/sn_prm_channel_partner?sysparm_count=true&sysparm_query=active=true`
5. Cache: 5 minutes
6. Test with preview

### 2. Advisers Metrics  
**Purpose**: Dashboard KPI - Total advisers count

```json
{
  "name": "advisers_metrics", 
  "description": "Count of all external staff advisers",
  "endpoint": "/api/now/stats/sn_csm_service_organization_external_staff",
  "method": "GET",
  "parameters": {
    "sysparm_count": "true"
  },
  "cache_duration": "300000",
  "expected_response": {
    "result": {
      "stats": {
        "count": "number"
      }
    }
  },
  "fallback_value": 0,
  "error_handling": "display_cached_or_zero"
}
```

### 3. Compliance Metrics (Future Enhancement)
**Purpose**: Dashboard KPIs - At risk and non-compliant adviser counts

```json
{
  "name": "compliance_metrics",
  "description": "Count of advisers by compliance status",
  "endpoint": "/api/now/aggregate/sn_csm_service_organization_external_staff",
  "method": "GET", 
  "parameters": {
    "sysparm_group_by": "u_compliance_status",
    "sysparm_count": "true",
    "sysparm_display_value": "all"
  },
  "cache_duration": "180000",
  "transformation": {
    "at_risk": "{{result | where:'u_compliance_status.display_value':'At Risk' | first | get:'stats.count' | default:0}}",
    "non_compliant": "{{result | where:'u_compliance_status.display_value':'Non-Compliant' | first | get:'stats.count' | default:0}}"
  },
  "note": "Requires u_compliance_status field on external staff table"
}
```

### 4. Channel Partners List
**Purpose**: Main dashboard table showing channel partners

```json
{
  "name": "channel_partners_list",
  "description": "List of active channel partners for dashboard table",
  "endpoint": "/api/now/table/sn_prm_channel_partner",
  "method": "GET",
  "parameters": {
    "sysparm_display_value": "all",
    "sysparm_limit": "20",
    "sysparm_query": "active=true^ORDERBYname",
    "sysparm_fields": "sys_id,name,service_organization,state,active,sys_updated_on"
  },
  "cache_duration": "120000",
  "expected_response": {
    "result": [
      {
        "sys_id": {"display_value": "string", "value": "string"},
        "name": {"display_value": "string", "value": "string"},
        "service_organization": {"display_value": "string", "value": "string"},
        "state": {"display_value": "string", "value": "string"}, 
        "active": {"display_value": "string", "value": "boolean"}
      }
    ]
  },
  "error_handling": "display_cached_or_empty"
}
```

**Data Binding Examples**:
- Table Column: `{{name.display_value}}`
- Status Badge: `{{active.display_value | equals:'true' | ternary:'Active':'Inactive'}}`
- Link URL: `/sn_prm_channel_partner.do?sys_id={{sys_id.value}}`

### 5. Advisers Requiring Attention
**Purpose**: Sidebar list showing advisers needing attention

```json
{
  "name": "advisers_attention",
  "description": "Recent advisers requiring attention",
  "endpoint": "/api/now/table/sn_csm_service_organization_external_staff", 
  "method": "GET",
  "parameters": {
    "sysparm_display_value": "all",
    "sysparm_limit": "10", 
    "sysparm_query": "active=true^ORDERBYDESCsys_updated_on",
    "sysparm_fields": "sys_id,name,channel_partner,email,sys_updated_on"
  },
  "cache_duration": "120000",
  "expected_response": {
    "result": [
      {
        "sys_id": {"display_value": "string", "value": "string"},
        "name": {"display_value": "string", "value": "string"},
        "channel_partner": {"display_value": "string", "value": "string"},
        "email": {"display_value": "string", "value": "string"}
      }
    ]
  },
  "transformation": {
    "display_text": "{{name.display_value}}",
    "subtitle": "{{channel_partner.display_value | default:'No Partner Assigned'}}",
    "description": "Recent activity"
  }
}
```

### 6. Current User Information
**Purpose**: Welcome banner personalization

```json
{
  "name": "current_user",
  "description": "Current logged-in user information",
  "endpoint": "/api/now/table/sys_user",
  "method": "GET", 
  "parameters": {
    "sysparm_display_value": "all",
    "sysparm_query": "user_name=javascript:gs.getUserName()",
    "sysparm_limit": "1",
    "sysparm_fields": "sys_id,first_name,last_name,name,email"
  },
  "cache_duration": "3600000",
  "expected_response": {
    "result": [
      {
        "first_name": {"display_value": "string", "value": "string"},
        "last_name": {"display_value": "string", "value": "string"},
        "name": {"display_value": "string", "value": "string"}
      }
    ]
  },
  "transformation": {
    "welcome_name": "{{result[0].first_name.display_value | default:'User'}}"
  }
}
```

## 📋 Extended Data Sources (For Additional Pages)

### 7. Channel Partners Extended  
**Purpose**: Full channel partners page with all fields

```json
{
  "name": "channel_partners_extended",
  "description": "Complete channel partner data for dedicated page",
  "endpoint": "/api/now/table/sn_prm_channel_partner",
  "method": "GET",
  "parameters": {
    "sysparm_display_value": "all", 
    "sysparm_limit": "100",
    "sysparm_query": "active=true^ORDERBYname"
  },
  "pagination": {
    "enabled": true,
    "page_size": 25
  },
  "features": {
    "search": true,
    "filter": true,
    "sort": true,
    "export": true
  }
}
```

### 8. Advisers Extended
**Purpose**: Full advisers page with all fields

```json
{
  "name": "advisers_extended", 
  "description": "Complete adviser data for dedicated page",
  "endpoint": "/api/now/table/sn_csm_service_organization_external_staff",
  "method": "GET",
  "parameters": {
    "sysparm_display_value": "all",
    "sysparm_limit": "100", 
    "sysparm_query": "active=true^ORDERBYchannel_partner,name"
  },
  "pagination": {
    "enabled": true,
    "page_size": 25
  },
  "features": {
    "search": true,
    "filter": true, 
    "sort": true,
    "export": true
  }
}
```

### 9. Accreditations List
**Purpose**: Accreditations page data

```json
{
  "name": "accreditations_list",
  "description": "Adviser accreditation records",
  "endpoint": "/api/now/table/x_snc_acenda_crm_e_adviser_accreditation", 
  "method": "GET",
  "parameters": {
    "sysparm_display_value": "all",
    "sysparm_limit": "100",
    "sysparm_query": "ORDERBYDESCx_snc_acenda_crm_e_expiry_date"
  },
  "pagination": {
    "enabled": true,
    "page_size": 25
  },
  "features": {
    "search": true,
    "filter": true,
    "sort": true,
    "export": true
  }
}
```

## 🔧 Configuration Instructions

### Step 1: Create Each Data Source
1. **UI Builder** → **Data Sources** → **Add Data Source**
2. **Name**: Use exact names from specifications
3. **Type**: REST API Data Source
4. **Configuration**: Copy JSON parameters

### Step 2: Test Data Sources
```javascript
// Test query in ServiceNow
// Navigate to: System Web Services → REST API Explorer
// Test each endpoint with parameters
```

### Step 3: Configure Cache Settings
- **Metrics**: 5 minutes (300000ms)
- **Lists**: 2 minutes (120000ms)  
- **User Info**: 1 hour (3600000ms)

### Step 4: Set up Error Handling
```json
{
  "error_handling": {
    "on_error": "display_cached_data",
    "fallback_message": "Data temporarily unavailable",
    "retry_interval": 30000,
    "max_retries": 3
  }
}
```

## 🧪 Testing Data Sources

### Test Queries
Run these in REST API Explorer to validate data:

```bash
# Channel Partners Count
GET /api/now/stats/sn_prm_channel_partner?sysparm_count=true&sysparm_query=active=true

# Advisers Count  
GET /api/now/stats/sn_csm_service_organization_external_staff?sysparm_count=true

# Channel Partners List
GET /api/now/table/sn_prm_channel_partner?sysparm_display_value=all&sysparm_limit=5&sysparm_query=active=true

# Current User
GET /api/now/table/sys_user?sysparm_display_value=all&sysparm_query=user_name=javascript:gs.getUserName()&sysparm_limit=1
```

### Expected Results
- **Counts**: Return numeric values
- **Lists**: Return arrays with display_value/value objects
- **User**: Return single user record

## 🚨 Troubleshooting

### Common Issues

**Issue**: Data source returns empty results
**Solution**: 
- Check table permissions for user roles
- Verify encoded query syntax
- Test in REST API Explorer first

**Issue**: Slow performance
**Solution**:
- Add sysparm_fields to limit returned columns
- Increase cache duration for stable data
- Add proper database indexes

**Issue**: Authentication errors
**Solution**:
- Verify user has API access
- Check role permissions on tables
- Ensure X-UserToken header is included

### Performance Optimization

```json
{
  "optimization_tips": {
    "limit_fields": "Use sysparm_fields to return only needed columns",
    "efficient_queries": "Use indexed fields in sysparm_query",
    "appropriate_caching": "Balance freshness vs performance",
    "pagination": "Enable for large datasets",
    "lazy_loading": "Load data only when components are visible"
  }
}
```

## 📊 Data Source Monitoring

### Metrics to Track
- **Response Times**: Average API response time
- **Error Rates**: Percentage of failed requests  
- **Cache Hit Rates**: Effectiveness of caching
- **Data Freshness**: Time since last refresh

### Monitoring Setup
1. **ServiceNow Stats**: Built-in API performance metrics
2. **Custom Logging**: Log data source performance
3. **Alerts**: Set up alerts for high error rates
4. **Dashboards**: Monitor data source health