import React, { useState } from 'react';
import { 
  MoreHorizontal, 
  Trash2, 
  Edit3, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  ArrowUpDown,
  Download
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const TransactionTable = () => {
  const { 
    filteredTransactions, 
    role, 
    deleteTransaction, 
    filterCategory, 
    setFilterCategory,
    filterType,
    setFilterType,
    categories 
  } = useFinance();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Amount', 'Type'];
    const data = filteredTransactions.map(t => [
      t.date,
      t.description,
      t.category,
      t.amount,
      t.type
    ]);
    
    const csvContent = [headers, ...data].map(e => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `transactions_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mt-8 bg-[#161b22] border border-[#30363d] rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-[#30363d] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-[#f0f6fc]">Recent Transactions</h3>
        
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#21262d] border border-[#30363d] rounded-lg text-xs font-semibold text-[#f0f6fc] hover:bg-[#30363d] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <div className="flex items-center bg-[#0d1117] border border-[#30363d] rounded-lg px-2 py-1">
            <Filter className="w-3.5 h-3.5 text-[#8b949e] mr-2" />
            <select 
              className="bg-transparent border-none text-xs text-[#8b949e] outline-none pr-4"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="flex items-center bg-[#0d1117] border border-[#30363d] rounded-lg px-2 py-1">
            <select 
              className="bg-transparent border-none text-xs text-[#8b949e] outline-none pr-4"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#0d1117] text-[#8b949e] text-xs font-semibold uppercase tracking-wider">
              <th className="px-6 py-4">Date <ArrowUpDown className="inline w-3 h-3 ml-1" /></th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#30363d]">
            <AnimatePresence>
              {currentItems.length > 0 ? (
                currentItems.map((tx) => (
                    <motion.tr 
                    key={tx.id} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="hover:bg-[#21262d] transition-colors group"
                  >
                    <td className="px-6 py-4 text-sm text-[#8b949e]">
                      {format(new Date(tx.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-[#f0f6fc]">
                      {tx.description}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-[#30363d] text-[#8b949e] text-[10px] font-bold rounded-md uppercase tracking-wider">
                        {tx.category}
                      </span>
                    </td>
                    <td className={clsx(
                      "px-6 py-4 text-sm font-bold",
                      tx.type === 'income' ? "text-[#3fb950]" : "text-[#f85149]"
                    )}>
                      {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {role === 'admin' ? (
                          <>
                            <button className="p-1.5 text-[#8b949e] hover:text-[#58a6ff] hover:bg-[#30363d] rounded-md transition-all active:scale-90">
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => deleteTransaction(tx.id)}
                              className="p-1.5 text-[#8b949e] hover:text-[#f85149] hover:bg-[#30363d] rounded-md transition-all active:scale-90"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <span className="text-[10px] text-italic text-[#484f58] uppercase">View Only</span>
                        )}
                      </div>
                      <button className="p-1.5 text-[#8b949e] group-hover:hidden">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td colSpan="5" className="px-6 py-12 text-center text-[#8b949e]">
                    No transactions found matching your criteria.
                  </td>
                </motion.tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-[#30363d] flex items-center justify-between">
        <p className="text-xs text-[#8b949e]">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} results
        </p>
        
        <div className="flex items-center gap-2">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="p-1.5 border border-[#30363d] rounded-lg text-[#8b949e] disabled:opacity-30 hover:bg-[#30363d] transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-[#f0f6fc] min-w-[3rem] text-center">
            {currentPage} / {totalPages || 1}
          </span>
          <button 
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="p-1.5 border border-[#30363d] rounded-lg text-[#8b949e] disabled:opacity-30 hover:bg-[#30363d] transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionTable;
