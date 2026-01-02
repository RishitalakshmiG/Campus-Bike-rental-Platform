import { useState } from 'react';
import { paymentService } from '../services/payment.service';

export const useWallet = () => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBalance = async () => {
    setLoading(true);
    try {
      const walletData = await paymentService.getWalletBalance();
      setBalance(walletData.balance);
    } finally {
      setLoading(false);
    }
  };

  const addFunds = async (amount: number, paymentMethod: string) => {
    setLoading(true);
    try {
      await paymentService.addFunds(amount, paymentMethod);
      await fetchBalance();
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async () => {
    const history = await paymentService.getTransactionHistory();
    setTransactions(history);
  };

  return { balance, transactions, loading, fetchBalance, addFunds, fetchTransactions };
};
