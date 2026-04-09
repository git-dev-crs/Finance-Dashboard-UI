import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SummaryCards() {
  const { transactions } = useFinance();

  const { income, expenses, balance } = useMemo(() => {
    let inc = 0;
    let exp = 0;
    
    transactions.forEach(t => {
      if (t.type === 'income') inc += t.amount;
      if (t.type === 'expense') exp += t.amount;
    });

    return {
      income: inc,
      expenses: exp,
      balance: inc - exp
    };
  }, [transactions]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      variants={container} initial="hidden" animate="show"
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      <motion.div variants={item} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Balance</p>
            <h3 className="text-2xl font-bold text-slate-800">{formatCurrency(balance)}</h3>
          </div>
        </div>
      </motion.div>

      <motion.div variants={item} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 p-3 rounded-lg text-emerald-600">
            <ArrowUpRight className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Income</p>
            <h3 className="text-2xl font-bold text-slate-800">{formatCurrency(income)}</h3>
          </div>
        </div>
      </motion.div>

      <motion.div variants={item} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-rose-50 p-3 rounded-lg text-rose-600">
            <ArrowDownRight className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Expenses</p>
            <h3 className="text-2xl font-bold text-slate-800">{formatCurrency(expenses)}</h3>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
