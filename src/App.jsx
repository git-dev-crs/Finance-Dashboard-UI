import React from 'react';
import Header from './components/layout/Header';
import DashboardOverview from './components/dashboard/DashboardOverview';
import TransactionList from './components/transactions/TransactionList';
import Insights from './components/dashboard/Insights';

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-slate-800">Overview</h2>
          <p className="text-slate-500">Your financial summary at a glance.</p>
        </div>

        <DashboardOverview />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <TransactionList />
          </div>
          <div className="lg:col-span-1">
            <Insights />
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
