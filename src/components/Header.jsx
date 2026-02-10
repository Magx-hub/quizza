// components/Header.jsx
import React from 'react';
import { Search, Bell, User, Menu, X } from 'lucide-react';

const Header = ({ toggleSidebar, sidebarCollapsed }) => {
  return (
    <header className="bg-slate-800 border-b border-slate-700 px-4 md:px-6 py-3 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg text-slate-400 hover:bg-slate-700 md:hidden transition-colors"
          >
            {sidebarCollapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
          <div className="hidden md:block">
            <h1 className="text-xl font-bold text-slate-50">Dashboard Overview</h1>
          </div>
        </div>
        
        <div className="flex-1 max-w-2xl mx-4 hidden md:block">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-slate-300 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search contestants, quizzes, or questions..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900 rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-50 placeholder-slate-500 transition-all duration-200 group-hover:bg-slate-900/80"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full text-slate-400 hover:bg-slate-700 relative transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-slate-50">Admin User</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
