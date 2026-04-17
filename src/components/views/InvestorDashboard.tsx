import React from 'react';
import { mockDashboardStats } from '../../mockData/db';

export const InvestorDashboard: React.FC = () => {
  // Calculate synthetic ROI based on leakage prevented vs operational costs (mock)
  const leakagePrevented = mockDashboardStats.subsidyLeakagePreventedNaira;
  const estimatedCostPerFarmer = 500; // N500 per farmer enrollment
  const totalCost = mockDashboardStats.totalFarmersRegistered * estimatedCostPerFarmer;
  const roiPercentage = ((leakagePrevented - totalCost) / totalCost) * 100;

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
      
      <div className="glass-panel" style={{background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(11,171,165,0.1))'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
          <div>
            <h2 style={{color: 'var(--text-dark)', marginBottom: '8px'}}>Impact & ROI Report</h2>
            <p className="text-muted">Return on Investment driven by structural fraud prevention in agricultural subsidies.</p>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600}}>System ROI</div>
            <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-color)'}}>
              {roiPercentage.toFixed(0)}%
            </div>
          </div>
        </div>
      </div>

      <div style={{display: 'flex', gap: '24px'}}>
        <div className="glass-panel" style={{flex: 1}}>
          <h3 style={{display: 'flex', alignItems: 'center', gap: '8px'}}><span style={{fontSize: '18px'}}>🥧</span> Financial Impact</h3>
          <ul style={{listStyle: 'none', padding: 0, marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <li style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>
              <span className="text-muted">Total Subsidy Leakage Prevented</span>
              <strong>₦{(leakagePrevented / 1000000000).toFixed(2)}B</strong>
            </li>
            <li style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>
              <span className="text-muted">Verification Engine Run-Rate Cost</span>
              <strong>₦{(totalCost / 1000000000).toFixed(2)}B</strong>
            </li>
            <li style={{display: 'flex', justifyContent: 'space-between', paddingTop: '4px', color: 'var(--success)'}}>
              <span style={{fontWeight: 600}}>Net Societal Value Generated</span>
              <strong>+₦{((leakagePrevented - totalCost) / 1000000000).toFixed(2)}B</strong>
            </li>
          </ul>
        </div>

        <div className="glass-panel" style={{flex: 1}}>
          <h3 style={{display: 'flex', alignItems: 'center', gap: '8px'}}><span style={{fontSize: '18px'}}>📈</span> ESG & Digital Inclusion</h3>
          <div style={{marginTop: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px'}}>
            <div style={{background: 'rgba(0,0,0,0.02)', padding: '12px', borderRadius: '8px'}}>
              <div className="text-muted" style={{fontSize: '0.8rem', textTransform: 'uppercase'}}>Digitally Enrolled</div>
              <div style={{fontSize: '1.5rem', fontWeight: 700}}>{(mockDashboardStats.totalFarmersVerified / 1000000).toFixed(1)}M</div>
            </div>
            <div style={{background: 'rgba(0,0,0,0.02)', padding: '12px', borderRadius: '8px'}}>
              <div className="text-muted" style={{fontSize: '0.8rem', textTransform: 'uppercase'}}>Micro-Credit Users</div>
              <div style={{fontSize: '1.5rem', fontWeight: 700}}>125k+</div>
            </div>
            <div style={{background: 'rgba(0,0,0,0.02)', padding: '12px', borderRadius: '8px', gridColumn: 'span 2'}}>
              <div className="text-muted" style={{fontSize: '0.8rem', textTransform: 'uppercase'}}>Agro-Insurance Adoption via USSD</div>
              <div style={{fontSize: '1.5rem', fontWeight: 700}}>{(mockDashboardStats.insurancePoliciesActive / 1000).toFixed(0)}k Policies <span className="text-success" style={{fontSize: '0.9rem'}}>+45% MoM</span></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
