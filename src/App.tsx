import { useAppContext } from './context/AppContext';
import { OverviewDashboard } from './components/views/OverviewDashboard';
import { USSDSimulator } from './components/views/USSDSimulator';
import { AgentDashboard } from './components/views/AgentDashboard';
import { AgribusinessDashboard } from './components/views/AgribusinessDashboard';
import { InvestorDashboard } from './components/views/InvestorDashboard';
import { DashboardLayout } from './components/layout/DashboardLayout';
import './App.css';

function AppContent() {
  const { state } = useAppContext();
  
  const renderView = () => {
    switch(state.currentRole) {
      case 'government':
        return <OverviewDashboard />;
      case 'agent':
        return <AgentDashboard />;
      case 'farmer_ussd':
        return <USSDSimulator />;
      case 'agribusiness':
        return <AgribusinessDashboard />;
      case 'investor':
        return <InvestorDashboard />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <DashboardLayout>
      {renderView()}
    </DashboardLayout>
  );
}

function App() {
  return (
    <AppContent />
  );
}

export default App;
