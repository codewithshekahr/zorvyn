import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { 
  Bell, 
  Search, 
  User, 
  Menu,
  Moon,
  Sun,
  Plus
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Header = ({ setIsSidebarOpen, setIsModalOpen }) => {
  const { role, searchQuery, setSearchQuery } = useFinance();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-8 border-b border-[#30363d] backdrop-blur-md bg-[#0a0c10]/80">
      <div className="flex items-center flex-1 max-w-2xl gap-4">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 md:hidden text-[#8b949e] hover:text-[#f0f6fc]"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="relative flex-1 group max-w-2xl">
          <Search className="absolute left-4 top-50 -translate-y-50 w-4 h-4 text-[#8b949e] group-focus-within:text-[#58a6ff] transition-colors pointer-events-none" />
          <input 
            type="text" 
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-12 pr-4 bg-[#161b22] border border-[#30363d] rounded-xl text-sm text-[#f0f6fc] placeholder-[#8b949e] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]/50 transition-all font-medium"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4 ml-4">
        {role === 'admin' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#238636] hover:bg-[#2ea043] text-white text-sm font-semibold rounded-lg transition-all shadow-sm active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>New Transaction</span>
          </button>
        )}
        
        <button className="p-2 text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#21262d] rounded-lg transition-all relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-[#f85149] rounded-full border-2 border-[#0a0c10]" />
        </button>

        <button className="flex items-center gap-2 p-1.5 md:pl-1.5 md:pr-3 text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#21262d] rounded-lg transition-all group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#58a6ff] to-[#bc8cff] flex items-center justify-center text-[#0a0c10] font-bold text-xs ring-2 ring-[#30363d] group-hover:ring-[#58a6ff]/50">
            SK
          </div>
          <span className="hidden md:block text-sm font-medium">Shekhar</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
