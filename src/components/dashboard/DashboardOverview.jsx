import React from 'react';
import SummaryCards from './SummaryCards';
import BalanceChart from './BalanceChart';
import SpendingChart from './SpendingChart';

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BalanceChart />
        </div>
        <div className="lg:col-span-1">
          <SpendingChart />
        </div>
      </div>
    </div>
  );
}
