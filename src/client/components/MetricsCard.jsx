import React from 'react';

export default function MetricsCard({ metrics }) {
  return (
    <div className="metrics-row">
      <div className="metric-card">
        <h3>Total Channel Partners</h3>
        <div className="metric-value">{metrics.channelPartners}</div>
      </div>
      
      <div className="metric-card">
        <h3>Total Advisers</h3>
        <div className="metric-value">{metrics.advisers}</div>
      </div>
      
      <div className="metric-card warning">
        <h3>Advisers At Risk</h3>
        <div className="metric-value">{metrics.atRiskAdvisers}</div>
      </div>
      
      <div className="metric-card danger">
        <h3>Advisers Non-Compliant</h3>
        <div className="metric-value">{metrics.nonCompliantAdvisers}</div>
      </div>
    </div>
  );
}