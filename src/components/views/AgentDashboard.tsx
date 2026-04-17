import React from 'react';
import { useAppContext } from '../../context/AppContext';
import './AgentDashboard.css';

export const AgentDashboard: React.FC = () => {
  const { state, dispatch } = useAppContext();
  
  const pendingVerifications = state.farmers.filter(f => f.status === 'pending');
  const verifiedFarmers = state.farmers.filter(f => f.status === 'verified');

  const handleVerify = (id: string, approve: boolean) => {
    dispatch({ 
      type: 'UPDATE_FARMER_STATUS', 
      payload: { 
        id, 
        status: approve ? 'verified' : 'rejected',
        biometricVerified: approve
      } 
    });
  };

  return (
    <div className="agent-container">
      <div className="agent-header glass-panel">
        <div>
          <h2>Ground-Truthing Tasks</h2>
          <p className="text-muted">You have {pendingVerifications.length} pending physical verifications in your zone.</p>
        </div>
        <div className="agent-stats">
          <div className="stat-small">
            <span className="val">{verifiedFarmers.length}</span>
            <span className="lbl text-muted">Verified Today</span>
          </div>
        </div>
      </div>

      <div className="verification-list">
        {pendingVerifications.map(farmer => (
          <div key={farmer.id} className="verification-card glass-panel">
            <div className="card-header">
              <div className="farmer-info">
                <h3>{farmer.name || 'Unknown Name'} <span className="badge warning">Pending</span></h3>
                <span className="text-muted"><span style={{fontSize: '14px'}}>📍</span> {farmer.lga}, {farmer.state}</span>
              </div>
              <div className="farmer-data">
                <div><strong>NIN:</strong> {farmer.nin}</div>
                <div><strong>Farm Size:</strong> {farmer.farmSizeHectares} Ha</div>
                <div><strong>Declared Crop:</strong> {farmer.crop}</div>
              </div>
            </div>
            
            <div className="verification-actions">
              <div className="liveness-check">
                <span className="text-muted" style={{fontSize: '32px'}}>🤳</span>
                <span>Enhanced SmartSelfie™ <br/> <small className="text-muted">(Liveness Detection)</small></span>
              </div>
              
              <div className="action-buttons">
                <button className="btn btn-outline" style={{borderColor: 'var(--danger)', color: 'var(--danger)'}} onClick={() => handleVerify(farmer.id, false)}>
                  <span style={{fontSize: '16px'}}>❌</span> Reject Fraud
                </button>
                <button className="btn btn-primary" onClick={() => handleVerify(farmer.id, true)}>
                  <span style={{fontSize: '16px'}}>✅</span> Biometric Validate
                </button>
              </div>
            </div>
          </div>
        ))}
        {pendingVerifications.length === 0 && (
          <div className="glass-panel" style={{padding: '40px', textAlign: 'center'}}>
            <span className="text-success" style={{fontSize: '48px', display: 'block', margin: '0 auto 16px'}}>✅</span>
            <h3>All Caught Up!</h3>
            <p className="text-muted">No pending verifications in your zone.</p>
          </div>
        )}
      </div>
    </div>
  );
};
