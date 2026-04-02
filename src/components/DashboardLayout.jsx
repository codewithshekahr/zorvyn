import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import SummaryCards from './SummaryCards';
import ChartsSection from './ChartsSection';
import TransactionTable from './TransactionTable';
import Insights from './Insights';
import AddTransactionModal from './AddTransactionModal';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardLayout = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <SummaryCards />
            <ChartsSection />
            <TransactionTable />
          </motion.div>
        );
      case 'transactions':
        return (
          <motion.div
            key="transactions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <TransactionTable />
          </motion.div>
        );
      case 'insights':
        return (
          <motion.div
            key="insights"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-[#f0f6fc] mb-6 outfit">Deep Financial Insights</h2>
            <Insights />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-2xl">
                <h4 className="text-sm font-semibold text-[#8b949e] mb-4 uppercase tracking-wider">Projected Savings</h4>
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-bold text-[#f0f6fc] tracking-tight">₹42,500</span>
                  <span className="text-xs text-[#3fb950] font-medium mb-1.5 uppercase">+14% Growth</span>
                </div>
                <div className="mt-6 h-2 w-full bg-[#30363d] rounded-full overflow-hidden">
                  <div className="h-full bg-[#3fb950] rounded-full w-[65%]" />
                </div>
                <p className="mt-3 text-[10px] text-[#8b949e]">Goal: ₹65,000 for New Tech Gadget</p>
              </div>
              
              <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-2xl">
                <h4 className="text-sm font-semibold text-[#8b949e] mb-4 uppercase tracking-wider">Budget Utilization</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#f0f6fc]">Food & Dining</span>
                    <span className="text-xs text-[#f85149] font-bold">Over Limit</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#30363d] rounded-full overflow-hidden">
                    <div className="h-full bg-[#f85149] rounded-full w-[110%]" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#f0f6fc]">Entertainment</span>
                    <span className="text-xs text-[#3fb950] font-bold">On Track</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#30363d] rounded-full overflow-hidden">
                    <div className="h-full bg-[#3fb950] rounded-full w-[45%]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      default:
        return <div className="text-[#8b949e]">Section under development...</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0a0c10] w-full items-stretch">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header setIsSidebarOpen={setIsSidebarOpen} setIsModalOpen={setIsModalOpen} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              {renderContent()}
            </AnimatePresence>
          </div>
        </main>
      </div>
      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default DashboardLayout;
