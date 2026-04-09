import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { LayoutDashboard, Shield, ShieldAlert } from 'lucide-react';

export default function Header() {
  const { role, setRole } = useFinance();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <LayoutDashboard className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">FinDash</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                onClick={() => setRole('viewer')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  role === 'viewer' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Shield className="w-4 h-4" />
                Viewer
              </button>
              <button
                onClick={() => setRole('admin')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  role === 'admin' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                Admin
              </button>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-sm">
              {role === 'admin' ? 'A' : 'V'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
