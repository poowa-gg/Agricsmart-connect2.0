import type { Farmer, Transaction } from '../context/AppContext';

export const mockFarmers: Farmer[] = [
  {
    id: 'F-001',
    name: 'Aisha Bello',
    phone: '08012345678',
    nin: '12345678901',
    state: 'Katsina',
    lga: 'Batagarawa',
    crop: 'Maize',
    farmSizeHectares: 2.5,
    status: 'verified',
    biometricVerified: true,
    insuranceOptIn: true,
    creditScore: 780,
    loanStatus: 'none',
  },
  {
    id: 'F-002',
    name: 'Chinedu Okeke',
    phone: '08123456789',
    nin: '98765432109',
    state: 'Enugu',
    lga: 'Nsukka',
    crop: 'Cassava',
    farmSizeHectares: 1.2,
    status: 'pending',
    biometricVerified: false,
    insuranceOptIn: false,
    creditScore: 450,
    loanStatus: 'none',
  },
  {
    id: 'F-003',
    name: 'Ibrahim Musa',
    phone: '07034567890',
    nin: '56789012345',
    state: 'Kano',
    lga: 'Gwale',
    crop: 'Rice',
    farmSizeHectares: 4.0,
    status: 'verified',
    biometricVerified: true,
    insuranceOptIn: true,
    creditScore: 820,
    loanStatus: 'approved',
  },
  {
    id: 'F-004',
    name: 'Oluwaseun Adeyemi',
    phone: '09045678901',
    nin: '34567890123',
    state: 'Osun',
    lga: 'Ilesa',
    crop: 'Cocoa',
    farmSizeHectares: 3.5,
    status: 'rejected',
    biometricVerified: false,
    insuranceOptIn: false,
    creditScore: 300,
    loanStatus: 'defaulted',
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: 'T-1001',
    farmerId: 'F-001',
    type: 'subsidy',
    amount: 50000,
    date: '2026-04-10T10:00:00Z',
    status: 'completed',
    verifiedBy: 'A-055'
  },
  {
    id: 'T-1002',
    farmerId: 'F-003',
    type: 'loan_disbursement',
    amount: 150000,
    date: '2026-04-12T14:30:00Z',
    status: 'completed',
  },
  {
    id: 'T-1003',
    farmerId: 'F-001',
    type: 'offtake',
    amount: 120000,
    date: '2026-04-15T09:15:00Z',
    status: 'completed',
    verifiedBy: 'A-082'
  }
];

export const mockDashboardStats = {
  totalFarmersRegistered: 6245000,
  totalFarmersVerified: 1215000,
  subsidyLeakagePreventedNaira: 15070000000, // The N15.07 Billion hook
  agentsDeployed: 450,
  insurancePoliciesActive: 342000,
  microCreditDisbursed: 850000000,
};
