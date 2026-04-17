import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import './USSDSimulator.css';

export const USSDSimulator: React.FC = () => {
  const { state, dispatch } = useAppContext();
  
  const [input, setInput] = useState<string>('');
  const [screenText, setScreenText] = useState<string>('Dial *347# to access AgricSmart');

  // ... (rest of logic)
  const handleDial = () => {
    if (input === '*347#') {
      setScreenText("Welcome to AgricSmart Connect\n1. Register for Subsidy\n2. Agro-Insurance Opt-in\n3. Request Micro-Credit\n4. Check Status");
      dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'menu' } });
      setInput('');
      return;
    }

    if (state.ussdSession?.step === 'menu') {
      if (input === '1') {
        setScreenText("Enter your NIN (11 digits):");
        dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'nin' } });
      } else if (input === '2') {
        setScreenText("Agro-Insurance Plan:\nCoverage: Weather destruction\nFee: N2000/season\n1. Accept & Deduct\n2. Cancel");
        dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'insurance_optin' } });
      } else if (input === '3') {
        setScreenText("Micro-Credit Check:\nYour verified farm size allows a N50,000 loan.\n1. Proceed\n2. Cancel");
        dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'credit_request' } });
      } else if (input === '4') {
        setScreenText("Your current status: Pending Ground-Truthing. Agent will visit soon.");
        dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'end' } });
      }
      setInput('');
      return;
    }

    if (state.ussdSession?.step === 'nin') {
      setScreenText("Enter Farm Size (Hectares):");
      dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'farm_size', nin: input } });
      setInput('');
      return;
    }

    if (state.ussdSession?.step === 'farm_size') {
      const newFarmer = {
        id: `F-${Math.floor(Math.random() * 1000)}`,
        name: 'New Farmer',
        phone: 'Unknown',
        nin: state.ussdSession.nin,
        state: 'Pending',
        lga: 'Pending',
        crop: 'Mixed',
        farmSizeHectares: parseFloat(input) || 1.0,
        status: 'pending' as const,
        biometricVerified: false,
        insuranceOptIn: false,
        creditScore: 0,
        loanStatus: 'none' as const,
      };
      
      dispatch({ type: 'ADD_FARMER', payload: newFarmer });
      setScreenText("Registration successful! Agent will contact you for ground-truthing.");
      dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'end' } });
      setInput('');
      return;
    }
    
    if (state.ussdSession?.step === 'insurance_optin') {
        setScreenText(input === '1' ? "Insurance plan activated. Coverage active." : "Cancelled.");
        dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'end' } });
        setInput('');
        return;
    }

    if (state.ussdSession?.step === 'credit_request') {
        setScreenText(input === '1' ? "Loan application submitted. Trust score applied." : "Cancelled.");
        dispatch({ type: 'UPDATE_USSD_SESSION', payload: { step: 'end' } });
        setInput('');
        return;
    }
  };

  const cancelSession = () => {
    setScreenText('Dial *347# to access AgricSmart');
    dispatch({ type: 'UPDATE_USSD_SESSION', payload: null });
    setInput('');
  }

  return (
    <div className="ussd-container">
      <div className="description-panel glass-panel">
        <h2><span style={{marginRight: '8px', fontSize: '24px'}}>📱</span>USSD Simulator</h2>
        <p className="text-muted">Most rural farmers do not have smartphones. Our USSD interface bridges this gap, allowing registration and verification using feature phones.</p>
        
        <div className="feature-list" style={{marginTop: '24px'}}>
          <div className="feature-item">
            <strong>1. Digital Identity Registry</strong>
            <p className="text-muted">Links NIN and Phone Number via simple text interface.</p>
          </div>
          <div className="feature-item">
            <strong>2. Market Creation: Agro-Insurance</strong>
            <p className="text-muted">Farmers can opt-in to parametric weather insurance.</p>
          </div>
          <div className="feature-item">
            <strong>3. Market Creation: Micro-Credit</strong>
            <p className="text-muted">Loans unlocked after ground-truthing and "Trust Score" generation.</p>
          </div>
        </div>
      </div>

      <div className="phone-wrapper">
        <div className="phone-mockup">
          <div className="phone-screen">
            <div className="status-bar">
              <span>9:41</span>
              <div className="icons" style={{display: 'flex', gap: '4px'}}>
                <span>📶</span>
                <span>🔋</span>
              </div>
            </div>
            
            <div className="ussd-display">
              <pre>{screenText}</pre>
            </div>

            <div className="ussd-input-area">
              <input 
                type="text" 
                value={input} 
                onChange={e => setInput(e.target.value)}
                placeholder="Enter response..."
                onKeyDown={(e) => e.key === 'Enter' && handleDial()}
              />
              <div className="ussd-actions">
                <button className="btn btn-outline" onClick={cancelSession}>Cancel</button>
                <button className="btn btn-primary" onClick={handleDial}>Send</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
