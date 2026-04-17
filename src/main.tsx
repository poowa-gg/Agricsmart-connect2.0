import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { AppProvider } from './context/AppContext.tsx'
import { mockFarmers, mockTransactions } from './mockData/db.ts'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppProvider initialState={{
      farmers: mockFarmers,
      transactions: mockTransactions,
      currentRole: 'government',
      ussdSession: null
    }}>
      <App />
    </AppProvider>
  </React.StrictMode>,
)
