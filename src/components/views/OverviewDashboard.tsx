import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { mockDashboardStats } from '../../mockData/db';
import './OverviewDashboard.css';

export const OverviewDashboard: React.FC = () => {
  const { state } = useAppContext();
  
  const pendingVerifications = state.farmers.filter(f => f.status === 'pending').length;
  
  return (
    <div className="overview-container">
      <div className="metrics-grid">
        <div className="glass-panel metric-card highlight">
          <div className="metric-header">
            <h3 className="text-muted">Subsidy Leakage Prevented</h3>
            <span className="icon-success" style={{fontSize: '24px'}}>🛡️</span>
          </div>
          <div className="metric-value text-success">
            ₦{(mockDashboardStats.subsidyLeakagePreventedNaira / 1000000000).toFixed(2)}B
          </div>
          <div className="metric-footer">
            <span className="trend positive"><span style={{fontSize: '14px'}}>📈</span> +12% YoY</span>
            <span className="text-muted">vs manual verification</span>
          </div>
        </div>

        <div className="glass-panel metric-card">
          <div className="metric-header">
            <h3 className="text-muted">Verified Farmers</h3>
            <span className="icon-primary" style={{fontSize: '24px'}}>👥</span>
          </div>
          <div className="metric-value">
            {(mockDashboardStats.totalFarmersVerified / 1000000).toFixed(2)}M
          </div>
          <div className="metric-footer">
            <span className="text-muted">Out of {(mockDashboardStats.totalFarmersRegistered / 1000000).toFixed(2)}M registered</span>
          </div>
        </div>

        <div className="glass-panel metric-card border-warning">
          <div className="metric-header">
            <h3 className="text-muted">Action Required</h3>
            <span className="icon-warning" style={{fontSize: '24px'}}>⚠️</span>
          </div>
          <div className="metric-value">
            {pendingVerifications}
          </div>
          <div className="metric-footer">
            <span className="text-muted">Pending ground-truthing</span>
          </div>
        </div>
      </div>

      <div className="dashboard-row">
        <div className="glass-panel flex-2">
          <h3>Recent Transactions</h3>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Verified By</th>
                </tr>
              </thead>
              <tbody>
                {state.transactions.map(tx => (
                  <tr key={tx.id}>
                    <td>{tx.id}</td>
                    <td><span className={`badge ${tx.type === 'subsidy' ? 'primary' : 'neutral'}`}>{tx.type.replace('_', ' ')}</span></td>
                    <td>₦{tx.amount.toLocaleString()}</td>
                    <td><span className={`badge ${tx.status === 'completed' ? 'success' : 'warning'}`}>{tx.status}</span></td>
                    <td>{tx.verifiedBy || 'System'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-panel flex-1">
          <h3>Verification Hotspots</h3>
          <div className="hotspot-list">
            <div className="hotspot-item">
              <span className="text-muted" style={{fontSize: '16px'}}>📍</span>
              <div className="hotspot-info">
                <strong>Katsina (Batagarawa)</strong>
                <span className="text-muted">High subsidy request volume</span>
              </div>
            </div>
            <div className="hotspot-item">
              <span className="text-muted" style={{fontSize: '16px'}}>📍</span>
              <div className="hotspot-info">
                <strong>Kano (Gwale)</strong>
                <span className="text-muted">Agent deployment pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
