import React, { useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle2, 
  Calendar, 
  PieChart, 
  ArrowRight,
  Zap
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { startOfMonth, subMonths, isSameMonth, format } from 'date-fns';
import { motion } from 'framer-motion';

const InsightCard = ({ title, description, icon: Icon, color, value, footer }) => (
  <div className="p-5 bg-[#161b22] border border-[#30363d] rounded-2xl flex flex-col h-full hover:border-[#58a6ff]/30 transition-all group">
    <div className="flex items-center gap-3 mb-3">
      <div className={`p-2 rounded-lg bg-${color}-500/10`} style={{ backgroundColor: `${color}15` }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <h3 className="text-sm font-semibold text-[#f0f6fc] uppercase tracking-wider">{title}</h3>
    </div>
    
    <div className="flex-1">
      <p className="text-xl font-bold text-[#f0f6fc] mb-1">{value}</p>
      <p className="text-xs text-[#8b949e] leading-relaxed">{description}</p>
    </div>
    
    {footer && (
      <div className="mt-4 pt-4 border-t border-[#30363d] flex items-center justify-between text-[10px] font-bold text-[#8b949e] uppercase group-hover:text-[#58a6ff] transition-colors">
        {footer}
        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
      </div>
    )}
  </div>
);

const Insights = () => {
  const { transactions } = useFinance();

  const insightsData = useMemo(() => {
    const now = new Date();
    const currentMonth = startOfMonth(now);
    const prevMonth = subMonths(currentMonth, 1);

    const currentExpenses = transactions
      .filter(t => t.type === 'expense' && isSameMonth(new Date(t.date), currentMonth))
      .reduce((sum, t) => sum + t.amount, 0);

    const prevExpenses = transactions
      .filter(t => t.type === 'expense' && isSameMonth(new Date(t.date), prevMonth))
      .reduce((sum, t) => sum + t.amount, 0);

    const expenseDiff = prevExpenses > 0 ? ((currentExpenses - prevExpenses) / prevExpenses) * 100 : 0;
    
    const categories = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });

    const topCategory = Object.entries(categories)
      .sort((a, b) => b[1] - a[1])[0] || ['None', 0];

    const budgetLimits = {
      'Food & Dining': 500,
      'Entertainment': 300,
      'Shopping': 400,
      'Transport': 200
    };

    const utilization = Object.entries(budgetLimits).map(([cat, limit]) => {
      const spent = transactions
        .filter(t => t.category === cat && isSameMonth(new Date(t.date), currentMonth))
        .reduce((sum, t) => sum + t.amount, 0);
      return { cat, spent, limit, percent: Math.min(100, (spent / limit) * 100) };
    });

    return {
      currentExpenses,
      prevExpenses,
      expenseDiff,
      topCategoryName: topCategory[0],
      topCategoryValue: topCategory[1],
      utilization,
      savingScore: Math.max(0, 100 - (currentExpenses / 5000) * 100).toFixed(0)
    };
  }, [transactions]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        <InsightCard 
          title="Monthly Trend"
          value={`${insightsData.expenseDiff > 0 ? '+' : ''}${insightsData.expenseDiff.toFixed(1)}%`}
          description={insightsData.expenseDiff > 0 
            ? "Your spending increased compared to last month. Consider reviewing your non-essential costs."
            : "Great job! You spent less this month than the last. Keep up the disciplined budgeting."
          }
          icon={insightsData.expenseDiff > 0 ? TrendingUp : TrendingDown}
          color={insightsData.expenseDiff > 0 ? '#f85149' : '#3fb950'}
          footer={`vs ${format(subMonths(new Date(), 1), 'MMMM')}`}
        />

        <InsightCard 
          title="Top Category"
          value={insightsData.topCategoryName}
          description={`You've spent ₹${insightsData.topCategoryValue.toLocaleString()} in this category, representing a significant portion of your budget.`}
          icon={PieChart}
          color="#bc8cff"
          footer="View full breakdown"
        />

        <InsightCard 
          title="Saving Health"
          value={`${insightsData.savingScore}/100`}
          description="Based on your income and expense ratio, your saving score is calculated to help you reach your goals."
          icon={Zap}
          color="#d29922"
          footer="Improve your score"
        />

        <InsightCard 
          title="Action Required"
          value="2 Alerts"
          description="Subscription renewal for 'Netflix' in 2 days. 3 transactions need category verification."
          icon={AlertCircle}
          color="#58a6ff"
          footer="Check alerts"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-2xl">
          <h4 className="text-sm font-semibold text-[#8b949e] mb-6 uppercase tracking-wider flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Monthly Budget Utilization
          </h4>
          <div className="space-y-6">
            {insightsData.utilization.map(item => (
              <div key={item.cat} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#f0f6fc]">{item.cat}</span>
                  <span className={item.percent > 90 ? 'text-[#f85149]' : 'text-[#8b949e]'}>
                    ₹{item.spent} / ₹{item.limit} ({item.percent.toFixed(0)}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-[#0d1117] rounded-full overflow-hidden border border-[#30363d]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percent}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${item.percent > 90 ? 'bg-[#f85149]' : item.percent > 70 ? 'bg-[#d29922]' : 'bg-[#3fb950]'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-2xl flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-semibold text-[#8b949e] mb-4 uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950]" /> Recommendations
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-[#f0f6fc]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#58a6ff] mt-1.5 shrink-0" />
                <p>Transfer ₹5,000 to your <b>Investment Account</b> to maximize compound interest this month.</p>
              </li>
              <li className="flex gap-3 text-sm text-[#f0f6fc]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3fb950] mt-1.5 shrink-0" />
                <p>You've consistently stayed under budget in <b>Entertainment</b> for 3 months. Reward yourself!</p>
              </li>
              <li className="flex gap-3 text-sm text-[#f0f6fc]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#f85149] mt-1.5 shrink-0" />
                <p><b>Food & Dining</b> is up by 15% this week. Consider exploring home-cooking apps.</p>
              </li>
            </ul>
          </div>
          <button className="mt-6 w-full py-2.5 bg-[#30363d] hover:bg-[#484f58] text-[#f0f6fc] text-xs font-bold rounded-xl transition-all uppercase tracking-widest border border-[#484f58]">
            View All Performance Tips
          </button>
        </div>
      </div>
    </div>
  );
};

export default Insights;
