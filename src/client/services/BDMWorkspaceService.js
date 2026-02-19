// BDM Workspace Data Service
// Handles all API calls for the BDM Partner Management workspace

export class BDMWorkspaceService {
  constructor() {
    this.headers = {
      "Accept": "application/json",
      "X-UserToken": window.g_ck
    };
  }

  // Get key metrics for dashboard
  async getMetrics() {
    try {
      const [channelPartners, advisers, atRiskAdvisers, nonCompliantAdvisers] = await Promise.all([
        this.getChannelPartnersCount(),
        this.getAdvisersCount(),
        this.getAtRiskAdvisersCount(),
        this.getNonCompliantAdvisersCount()
      ]);

      return {
        channelPartners,
        advisers,
        atRiskAdvisers,
        nonCompliantAdvisers
      };
    } catch (error) {
      console.error('Error fetching metrics:', error);
      return {
        channelPartners: 0,
        advisers: 0,
        atRiskAdvisers: 0,
        nonCompliantAdvisers: 0
      };
    }
  }

  async getChannelPartnersCount() {
    const response = await fetch('/api/now/stats/sn_prm_channel_partner?sysparm_count=true&sysparm_query=active=true', {
      headers: this.headers
    });
    const data = await response.json();
    return data.result?.stats?.count || 0;
  }

  async getAdvisersCount() {
    const response = await fetch('/api/now/stats/sn_csm_service_organization_external_staff?sysparm_count=true', {
      headers: this.headers
    });
    const data = await response.json();
    return data.result?.stats?.count || 0;
  }

  async getAtRiskAdvisersCount() {
    // This would filter by u_compliance_status='At Risk' if the field exists
    // For now, return 0 as the field may not exist on the base table
    return 0;
  }

  async getNonCompliantAdvisersCount() {
    // This would filter by u_compliance_status='Non-Compliant' if the field exists
    // For now, return 0 as the field may not exist on the base table
    return 0;
  }

  // Get channel partners for the main list
  async getChannelPartners(limit = 10) {
    try {
      const response = await fetch(`/api/now/table/sn_prm_channel_partner?sysparm_display_value=all&sysparm_limit=${limit}&sysparm_query=active=true^ORDERBYname`, {
        headers: this.headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.result || [];
    } catch (error) {
      console.error('Error fetching channel partners:', error);
      return [];
    }
  }

  // Get advisers requiring attention
  async getAdvisersRequiringAttention(limit = 10) {
    try {
      // For now, get recent advisers since we don't have compliance fields on base table
      const response = await fetch(`/api/now/table/sn_csm_service_organization_external_staff?sysparm_display_value=all&sysparm_limit=${limit}&sysparm_query=active=true^ORDERBYDESCsys_updated_on`, {
        headers: this.headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.result || [];
    } catch (error) {
      console.error('Error fetching advisers:', error);
      return [];
    }
  }

  // Get current user info
  async getCurrentUser() {
    try {
      const response = await fetch('/api/now/table/sys_user?sysparm_display_value=all&sysparm_query=user_name=javascript:gs.getUserName()&sysparm_limit=1', {
        headers: this.headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.result?.[0] || null;
    } catch (error) {
      console.error('Error fetching user:', error);
      return null;
    }
  }
}