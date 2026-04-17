import React from 'react';
import { useAppContext } from '../../context/AppContext';
import './DashboardLayout.css';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { state, dispatch } = useAppContext();

  const navItems = [
    { id: 'government', label: 'Gov / NGO Overview', icon: '📊' },
    { id: 'agent', label: 'Agent Ground-Truthing', icon: '👥' },
    { id: 'farmer_ussd', label: 'USSD Simulator', icon: '📱' },
    { id: 'agribusiness', label: 'Agribusiness / Offtaker', icon: '📈' },
    { id: 'investor', label: 'Investor ROI', icon: '🛡️' },
  ];

  return (
    <div className="layout-container">
      <aside className="sidebar glass-panel">
        <div className="brand">
          <div className="logo-icon">🌿</div>
          <h2>AgricSmart</h2>
        </div>
        
        <nav className="nav-menu">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${state.currentRole === item.id ? 'active' : ''}`}
              onClick={() => dispatch({ type: 'SET_ROLE', payload: item.id as any })}
            >
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer text-muted" style={{ fontSize: '0.8rem', padding: '16px' }}>
          <p>Trust Infrastructure</p>
          <p>Prototype v1.0</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header glass-panel">
          <div className="header-title">
            <span style={{color: 'var(--text-muted)'}}>Current View: </span>
            <strong>{navItems.find(n => n.id === state.currentRole)?.label}</strong>
          </div>
          <div className="header-actions">
            <div className="status-indicator">
              <span className="dot"></span> 
              Systems Online
            </div>
          </div>
        </header>

        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
};
