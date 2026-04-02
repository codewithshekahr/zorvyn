import React from 'react';
import { 
  LayoutDashboard, 
  ReceiptIndianRupee, 
  BarChart3, 
  Settings, 
  ShieldCheck, 
  ShieldAlert,
  Menu,
  X
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const { role, setRole } = useFinance();

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ReceiptIndianRupee },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-[#161b22] border-r border-[#30363d] transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full p-4">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="bg-[#58a6ff] p-2 rounded-lg">
              <ReceiptIndianRupee className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white outfit">FinDash</h1>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 768) setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                  activeTab === item.id 
                    ? "bg-[#58a6ff15] text-[#58a6ff]" 
                    : "text-[#8b949e] hover:bg-[#21262d] hover:text-[#f0f6fc]"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5",
                  activeTab === item.id ? "text-[#58a6ff]" : "text-[#8b949e] group-hover:text-[#f0f6fc]"
                )} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-[#30363d]">
            <div className="bg-[#0d1117] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3 text-sm text-[#8b949e] font-medium">
                <span>Account Role</span>
                {role === 'admin' ? (
                  <ShieldCheck className="w-4 h-4 text-[#3fb950]" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-[#d29922]" />
                )}
              </div>
              
              <div className="flex p-1 bg-[#161b22] rounded-lg border border-[#30363d]">
                <button 
                  onClick={() => setRole('admin')}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-semibold rounded-md transition-all",
                    role === 'admin' ? "bg-[#30363d] text-white shadow-sm" : "text-[#8b949e]"
                  )}
                >
                  Admin
                </button>
                <button 
                  onClick={() => setRole('viewer')}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-semibold rounded-md transition-all",
                    role === 'viewer' ? "bg-[#30363d] text-white shadow-sm" : "text-[#8b949e]"
                  )}
                >
                  Viewer
                </button>
              </div>
              <p className="mt-2 text-[10px] text-[#484f58] leading-tight">
                {role === 'admin' ? 'Full access to manage transactions.' : 'Read-only access to dashboard data.'}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
