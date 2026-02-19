import React from 'react';
import { display, value } from '../utils/fields.js';

export default function ChannelPartnersList({ partners, onRefresh }) {
  const navigateToPartner = (partnerId) => {
    window.open(`/sn_prm_channel_partner.do?sys_id=${partnerId}`, '_blank');
  };

  const navigateToList = () => {
    window.open('/sn_prm_channel_partner_list.do', '_blank');
  };

  return (
    <div className="partners-section">
      <div className="section-header">
        <h2>My Channel Partners</h2>
        <button className="btn-secondary" onClick={navigateToList}>
          View All Partners
        </button>
      </div>
      
      <div className="filter-bar">
        <input 
          type="text" 
          placeholder="Search partners..." 
          className="search-input"
          onInput={(e) => {
            // Simple client-side filter - in production, this would trigger server-side search
            const query = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('.partners-table tbody tr');
            rows.forEach(row => {
              const name = row.querySelector('td:first-child')?.textContent?.toLowerCase() || '';
              row.style.display = name.includes(query) ? '' : 'none';
            });
          }}
        />
      </div>
      
      <table className="partners-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Service Organization</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {partners.length === 0 ? (
            <tr>
              <td colSpan="5" className="no-data">No channel partners found</td>
            </tr>
          ) : (
            partners.map((partner) => (
              <tr key={value(partner.sys_id)}>
                <td className="partner-name">
                  <button 
                    className="link-button"
                    onClick={() => navigateToPartner(value(partner.sys_id))}
                  >
                    {display(partner.name)}
                  </button>
                </td>
                <td>{display(partner.service_organization)}</td>
                <td>{display(partner.state)}</td>
                <td>
                  <span className={`status ${display(partner.active) === 'true' ? 'active' : 'inactive'}`}>
                    {display(partner.active) === 'true' ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn-small"
                    onClick={() => navigateToPartner(value(partner.sys_id))}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}