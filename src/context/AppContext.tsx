import { createContext, useReducer, type ReactNode, useContext } from 'react';

export type Farmer = {
  id: string;
  name: string;
  phone: string;
  nin: string;
  state: string;
  lga: string;
  crop: string;
  farmSizeHectares: number;
  status: 'pending' | 'verified' | 'rejected';
  biometricVerified: boolean;
  insuranceOptIn: boolean;
  creditScore: number;
  loanStatus: 'none' | 'pending' | 'approved' | 'defaulted';
};

export type Transaction = {
  id: string;
  farmerId: string;
  type: 'subsidy' | 'offtake' | 'insurance_payout' | 'loan_disbursement' | 'loan_repayment';
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  verifiedBy?: string; // Agent ID
};

type AppState = {
  farmers: Farmer[];
  transactions: Transaction[];
  currentRole: 'government' | 'agent' | 'farmer_ussd' | 'agribusiness' | 'investor';
  ussdSession: any | null; // Tracks current state of USSD menus
};

type AppAction = 
  | { type: 'SET_ROLE', payload: AppState['currentRole'] }
  | { type: 'ADD_FARMER', payload: Farmer }
  | { type: 'UPDATE_FARMER_STATUS', payload: { id: string, status: Farmer['status'], biometricVerified?: boolean } }
  | { type: 'ADD_TRANSACTION', payload: Transaction }
  | { type: 'UPDATE_USSD_SESSION', payload: any };

const initialState: AppState = {
  farmers: [],
  transactions: [],
  currentRole: 'government',
  ussdSession: null,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({ state: initialState, dispatch: () => null });

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, currentRole: action.payload };
    case 'ADD_FARMER':
      return { ...state, farmers: [...state.farmers, action.payload] };
    case 'UPDATE_FARMER_STATUS':
      return {
        ...state,
        farmers: state.farmers.map(f => 
          f.id === action.payload.id 
            ? { ...f, status: action.payload.status, biometricVerified: action.payload.biometricVerified ?? f.biometricVerified } 
            : f
        )
      };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [...state.transactions, action.payload] };
    case 'UPDATE_USSD_SESSION':
      return { ...state, ussdSession: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children, initialState: init = initialState }: { children: ReactNode, initialState?: AppState }) {
  const [state, dispatch] = useReducer(appReducer, init);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
