import React, { useEffect, useState, useMemo } from 'react';
import { BDMWorkspaceService } from './services/BDMWorkspaceService.js';
import WelcomeBanner from './components/WelcomeBanner.jsx';
import MetricsCard from './components/MetricsCard.jsx';
import ChannelPartnersList from './components/ChannelPartnersList.jsx';
import './app.css';

export default function App() {
  const service = useMemo(() => new BDMWorkspaceService(), []);
  const [user, setUser] = useState(null);
  const [metrics, setMetrics] = useState({
    channelPartners: 0,
    advisers: 0,
    atRiskAdvisers: 0,
    nonCompliantAdvisers: 0
  });
  const [channelPartners, setChannelPartners] = useState([]);
  const [advisersAttention, setAdvisersAttention] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [userInfo, metricsData, partnersData, advisersData] = await Promise.all([
          service.getCurrentUser(),
          service.getMetrics(),
          service.getChannelPartners(10),
          service.getAdvisersRequiringAttention(10)
        ]);

        setUser(userInfo);
        setMetrics(metricsData);
        setChannelPartners(partnersData);
        setAdvisersAttention(advisersData);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [service]);

  const handleRefresh = () => {
    window.location.reload();
  };

  const quickActions = [
    {
      label: 'View All Channel Partners',
      action: () => window.open('/sn_prm_channel_partner_list.do', '_blank')
    },
    {
      label: 'View All Advisers',
      action: () => window.open('/sn_csm_service_organization_external_staff_list.do', '_blank')
    },
    {
      label: 'Add New Channel Partner',
      action: () => window.open('/sn_prm_channel_partner.do?sys_id=-1', '_blank')
    },
    {
      label: 'Add New Adviser',
      action: () => window.open('/sn_csm_service_organization_external_staff.do?sys_id=-1', '_blank')
    }
  ];

  if (loading) {
    return (
      <div className="workspace-container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="workspace-container">
      <WelcomeBanner user={user} />
      
      <MetricsCard metrics={metrics} />
      
      <div className="content-grid">
        <div className="main-content">
          <ChannelPartnersList 
            partners={channelPartners} 
            onRefresh={handleRefresh}
          />
        </div>
        
        <div className="sidebar">
          <div className="advisers-attention">
            <h3>Advisers Requiring Attention</h3>
            {advisersAttention.length === 0 ? (
              <p className="no-data">No advisers requiring attention</p>
            ) : (
              <ul className="advisers-list">
                {advisersAttention.map((adviser) => (
                  <li key={adviser.sys_id?.value || adviser.sys_id} className="adviser-item">
                    <div className="adviser-name">{adviser.name?.display_value || adviser.name}</div>
                    <div className="adviser-partner">{adviser.channel_partner?.display_value || 'No partner'}</div>
                    <div className="adviser-status">Recent activity</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              {quickActions.map((action, index) => (
                <button 
                  key={index}
                  className="action-button"
                  onClick={action.action}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}