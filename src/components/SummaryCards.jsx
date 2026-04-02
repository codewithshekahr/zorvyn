import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

const SummaryCard = ({ title, value, change, icon: Icon, color, trend }) => {
  const isPositive = trend === 'up';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6 bg-[#161b22] border border-[#30363d] rounded-2xl hover:border-[#58a6ff]/50 transition-all group overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#58a6ff10] to-transparent rounded-bl-full pointer-events-none" />
      
      <div className="flex items-start justify-between mb-4">
        <div className={clsx("p-2.5 rounded-xl bg-opacity-10", `bg-${color}-500/10`)} style={{ backgroundColor: `${color}15` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <div className={clsx(
          "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
          isPositive ? "text-[#3fb950] bg-[#3fb95015]" : "text-[#f85149] bg-[#f8514915]"
        )}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}%
        </div>
      </div>
      
      <div className="space-y-1">
        <p className="text-sm font-medium text-[#8b949e]">{title}</p>
        <h3 className="text-2xl font-bold text-[#f0f6fc] tracking-tight">
          ₹{value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
        </h3>
      </div>
    </motion.div>
  );
};

const SummaryCards = () => {
  const { stats } = useFinance();

  const cards = [
    {
      title: 'Total Balance',
      value: stats.balance,
      change: 12.5,
      icon: Wallet,
      color: '#58a6ff',
      trend: 'up'
    },
    {
      title: 'Total Income',
      value: stats.totalIncome,
      change: 8.2,
      icon: TrendingUp,
      color: '#3fb950',
      trend: 'up'
    },
    {
      title: 'Total Expenses',
      value: stats.totalExpenses,
      change: 3.1,
      icon: TrendingDown,
      color: '#f85149',
      trend: 'down'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, i) => (
        <SummaryCard key={card.title} {...card} />
      ))}
    </div>
  );
};

export default SummaryCards;
