import React from 'react';
import { useAppContext } from '../../context/AppContext';

export const AgribusinessDashboard: React.FC = () => {
  const { state } = useAppContext();
  
  const verifiedFarmers = state.farmers.filter(f => f.status === 'verified');
  const offtakeTransactions = state.transactions.filter(t => t.type === 'offtake');
  
  const maizeFarmers = verifiedFarmers.filter(f => f.crop === 'Maize');

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
      <div className="glass-panel" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div>
          <h2 style={{color: 'var(--primary-color)'}}>Katsir Farms Supply Chain</h2>
          <p className="text-muted">Live view of trusted offtake zones</p>
        </div>
        <div style={{background: 'rgba(255,152,0,0.1)', padding: '8px 16px', borderRadius: '8px', color: 'var(--warning)', fontWeight: 600}}>
          Pilot Active
        </div>
      </div>

      <div style={{display: 'flex', gap: '24px'}}>
        <div className="glass-panel" style={{flex: 1}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px'}}>
            <span className="text-muted" style={{fontSize: '24px'}}>🚚</span>
            <h3 style={{margin: 0}}>Verified Source Capacity</h3>
          </div>
          <div style={{fontSize: '2rem', fontWeight: 700, color: 'var(--text-dark)'}}>
            {maizeFarmers.reduce((acc, f) => acc + (f.farmSizeHectares * 2.5), 0).toFixed(1)} <span style={{fontSize: '1rem'}} className="text-muted">Metric Tons Expected</span>
          </div>
          <p className="text-muted" style={{marginTop: '8px', fontSize: '0.85rem'}}>Calculated from ground-truthed Maize farm sizes (Assumed 2.5T/Ha yield)</p>
        </div>

        <div className="glass-panel" style={{flex: 1}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px'}}>
            <span className="text-muted" style={{fontSize: '24px'}}>📦</span>
            <h3 style={{margin: 0}}>Offtake Transactions</h3>
          </div>
          <div style={{fontSize: '2rem', fontWeight: 700, color: 'var(--primary-color)'}}>
            ₦{offtakeTransactions.reduce((acc, t) => acc + t.amount, 0).toLocaleString()} <span style={{fontSize: '1rem'}} className="text-muted">Settled</span>
          </div>
          <p className="text-muted" style={{marginTop: '8px', fontSize: '0.85rem'}}>Payments securely routed to digitally verified farmers</p>
        </div>
      </div>

      <div className="glass-panel">
        <h3 style={{marginBottom: '16px'}}>Traceable Sourcing Registry</h3>
        <table className="data-table" style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{borderBottom: '1px solid var(--border-color)'}}>
              <th style={{padding: '12px'}}>Farmer ID</th>
              <th style={{padding: '12px'}}>Crop Type</th>
              <th style={{padding: '12px'}}>Location</th>
              <th style={{padding: '12px'}}>Status</th>
            </tr>
          </thead>
          <tbody>
            {verifiedFarmers.map(f => (
              <tr key={f.id} style={{borderBottom: '1px solid var(--border-color)'}}>
                <td style={{padding: '12px'}}>{f.id}</td>
                <td style={{padding: '12px'}}>{f.crop}</td>
                <td style={{padding: '12px'}}>{f.lga}, {f.state}</td>
                <td style={{padding: '12px'}}><span className="badge success">Trust Verified</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
