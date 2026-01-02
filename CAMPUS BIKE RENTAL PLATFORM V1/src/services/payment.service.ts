import { apiCall } from './api';

export const paymentService = {
  addFunds: async (amount: number, paymentMethod: string) => {
    return apiCall('/wallet/add-funds', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, paymentMethod }),
    });
  },

  getWalletBalance: async () => {
    return apiCall('/wallet/balance');
  },

  getTransactionHistory: async () => {
    return apiCall('/wallet/transactions');
  },
};

export default paymentService;
