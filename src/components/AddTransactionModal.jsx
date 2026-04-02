import React, { useState } from 'react';
import { X, Plus, Calendar, IndianRupee, Tag, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFinance } from '../context/FinanceContext';
import { format } from 'date-fns';

const AddTransactionModal = ({ isOpen, onClose }) => {
  const { addTransaction, categories } = useFinance();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: categories[0],
    type: 'expense',
    date: format(new Date(), 'yyyy-MM-dd')
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;

    addTransaction({
      ...formData,
      amount: parseFloat(formData.amount)
    });
    setFormData({
      description: '',
      amount: '',
      category: categories[0],
      type: 'expense',
      date: format(new Date(), 'yyyy-MM-dd')
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black-60 backdrop-blur-sm z-60"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-50 left-50 translate-center w-full max-w-md bg-[#161b22] border border-[#30363d] rounded-2xl shadow-2xl z-70 flex flex-col max-h-[90vh] overflow-hidden"
          >
            <div className="flex items-center justify-between p-5 border-b border-[#30363d] bg-[#0d1117] shrink-0">
              <h2 className="text-lg font-bold text-[#f0f6fc] outfit flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#58a6ff]" />
                Add Transaction
              </h2>
              <button 
                onClick={onClose}
                className="p-1.5 text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#30363d] rounded-md transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 custom-scrollbar">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest flex items-center gap-1.5 ml-1">
                    <Info className="w-3.5 h-3.5" /> Description
                  </label>
                  <input
                    autoFocus
                    required
                    type="text"
                    placeholder="What was this for?"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest flex items-center gap-1.5 ml-1">
                      <IndianRupee className="w-3.5 h-3.5" /> Amount
                    </label>
                    <input
                      required
                      type="number"
                      placeholder="0.00"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest flex items-center gap-1.5 ml-1">
                      <Tag className="w-3.5 h-3.5" /> Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="input-field"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest flex items-center gap-1.5 ml-1">
                      Type
                    </label>
                    <div className="flex p-1 bg-[#0d1117] rounded-xl border border-[#30363d]">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'income' })}
                        className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                          formData.type === 'income' ? 'bg-[#238636] text-white shadow-lg' : 'text-[#8b949e]'
                        }`}
                      >
                        Income
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'expense' })}
                        className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                          formData.type === 'expense' ? 'bg-[#f85149] text-white shadow-lg' : 'text-[#8b949e]'
                        }`}
                      >
                        Expense
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-widest flex items-center gap-1.5 ml-1">
                      <Calendar className="w-3.5 h-3.5" /> Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#58a6ff] hover:bg-[#1f6feb] text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-[#58a6ff20] transition-all transform active:scale-[0.98] mt-4"
                >
                  Save Transaction
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AddTransactionModal;
