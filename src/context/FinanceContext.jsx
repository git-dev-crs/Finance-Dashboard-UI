import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_TRANSACTIONS } from '../mocks/transactions';

const FinanceContext = createContext(null);

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finDashTransactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return MOCK_TRANSACTIONS;
  });
  
  useEffect(() => {
    localStorage.setItem('finDashTransactions', JSON.stringify(transactions));
  }, [transactions]);

  const [role, setRole] = useState('viewer'); // 'admin' or 'viewer'
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const addTransaction = (transaction) => {
    setTransactions(prev => [{ ...transaction, id: Date.now().toString(), date: new Date().toISOString() }, ...prev]);
  };

  const updateTransaction = (id, updatedTx) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updatedTx } : tx));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        role,
        searchQuery,
        categoryFilter,
        setRole,
        setSearchQuery,
        setCategoryFilter,
        addTransaction,
        updateTransaction,
        deleteTransaction
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
