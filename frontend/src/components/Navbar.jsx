import React from 'react';
import { Sparkles, History, User } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 px-6 py-4 flex justify-between items-center transition-all">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
          <Sparkles size={24} />
        </div>
        <div className="font-bold text-2xl tracking-tight hidden sm:block">
          Note<span className="text-primary-500">Summarizer</span>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <a href="#history" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity flex items-center gap-2">
          <History size={18} />
          <span className="hidden md:inline">History</span>
        </a>
        <div className="h-6 w-px bg-white/10"></div>
        <ThemeToggle />
        <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg border border-white/10 transition-colors">
          <User size={18} />
        </button>
      </div>
    </nav>
  );
};
