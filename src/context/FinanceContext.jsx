import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { format, subDays } from 'date-fns';

const FinanceContext = createContext();

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};

// Initial data categories
const CATEGORIES = [
  { id: 'salary', name: 'Salary', color: '#3fb950', type: 'income' },
  { id: 'food', name: 'Food & Dining', color: '#f85149', type: 'expense' },
  { id: 'rent', name: 'Rent & Bills', color: '#58a6ff', type: 'expense' },
  { id: 'transport', name: 'Transport', color: '#d29922', type: 'expense' },
  { id: 'entertainment', name: 'Entertainment', color: '#bc8cff', type: 'expense' },
  { id: 'shopping', name: 'Shopping', color: '#ff7b72', type: 'expense' },
  { id: 'investment', name: 'Investment', color: '#79c0ff', type: 'income' },
  { id: 'health', name: 'Health', color: '#a371f7', type: 'expense' },
];

const generateMockTransactions = () => {
  const transactions = [];
  const now = new Date();

  // Add recurring income
  for (let i = 0; i < 3; i++) {
    transactions.push({
      id: `income-${i}`,
      date: format(subDays(now, i * 30), 'yyyy-MM-dd'),
      amount: 4500,
      category: 'Salary',
      type: 'income',
      description: 'Monthly Salary Paycheck',
    });
  }

  // Add various expenses
  const expenseData = [
    { cat: 'Food & Dining', min: 10, max: 80, desc: ['Starbucks', 'Uber Eats', 'Grocery Store', 'Pizza Hut', 'Local Cafe'] },
    { cat: 'Rent & Bills', min: 1200, max: 1500, desc: ['Monthly Rent', 'Electricity Bill', 'Internet Subscription'] },
    { cat: 'Transport', min: 15, max: 60, desc: ['Uber Ride', 'Gas Station', 'Train Ticket'] },
    { cat: 'Entertainment', min: 10, max: 100, desc: ['Netflix', 'Movie Night', 'Spotify', 'Gaming'] },
    { cat: 'Shopping', min: 20, max: 200, desc: ['Amazon Purchase', 'Clothing store', 'Tech Gadget'] },
  ];

  for (let i = 1; i <= 50; i++) {
    const randomExp = expenseData[Math.floor(Math.random() * expenseData.length)];
    const amount = Math.floor(Math.random() * (randomExp.max - randomExp.min + 1)) + randomExp.min;
    
    transactions.push({
      id: `expense-${i}`,
      date: format(subDays(now, Math.floor(Math.random() * 60)), 'yyyy-MM-dd'),
      amount: amount,
      category: randomExp.cat,
      type: 'expense',
      description: randomExp.desc[Math.floor(Math.random() * randomExp.desc.length)],
    });
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : generateMockTransactions();
  });
  
  const [role, setRole] = useState('admin'); // 'admin' or 'viewer'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
      const matchesType = filterType === 'All' || t.type === filterType;
      
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [transactions, searchQuery, filterCategory, filterType]);

  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = totalIncome - totalExpenses;
    
    return { totalIncome, totalExpenses, balance };
  }, [transactions]);

  const addTransaction = (newTx) => {
    if (role !== 'admin') return;
    const tx = { ...newTx, id: `tx-${Date.now()}` };
    setTransactions(prev => [tx, ...prev]);
  };

  const deleteTransaction = (id) => {
    if (role !== 'admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTransaction = (updatedTx) => {
    if (role !== 'admin') return;
    setTransactions(prev => prev.map(t => t.id === updatedTx.id ? updatedTx : t));
  };

  const value = {
    transactions,
    filteredTransactions,
    stats,
    role,
    setRole,
    searchQuery,
    setSearchQuery,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    categories: CATEGORIES.map(c => c.name),
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};
