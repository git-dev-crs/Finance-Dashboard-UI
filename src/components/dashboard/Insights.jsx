import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { TrendingUp, AlertCircle, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Insights() {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    // Highest Category
    const categoryMap = {};
    expenses.forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });
    
    let highestCategory = 'N/A';
    let highestAmount = 0;
    
    Object.entries(categoryMap).forEach(([cat, amt]) => {
      if (amt > highestAmount) {
        highestAmount = amt;
        highestCategory = cat;
      }
    });

    return {
      highestCategory,
      highestAmount
    };
  }, [transactions]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col gap-6"
    >
      <h3 className="text-lg font-bold text-slate-800">Insights</h3>
      
      <div className="flex flex-col gap-4">
        <div className="flex gap-4 p-4 rounded-lg bg-orange-50/50 border border-orange-100">
          <div className="mt-1">
            <AlertCircle className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Highest Category</p>
            <p className="text-sm text-slate-600 mt-1">
              You spent <span className="font-semibold text-slate-800">${insights.highestAmount}</span> on <span className="font-semibold text-slate-800">{insights.highestCategory}</span>.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-4 rounded-lg bg-indigo-50/50 border border-indigo-100">
          <div className="mt-1">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Monthly Comparison</p>
            <p className="text-sm text-slate-600 mt-1">
              Overall expenses are <span className="text-emerald-600 font-semibold">down 5%</span> compared to last month.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-4 rounded-lg bg-emerald-50/50 border border-emerald-100">
          <div className="mt-1">
            <Award className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Great Job!</p>
            <p className="text-sm text-slate-600 mt-1">
              Your saving rate looks solid this month. Keep up the good work.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
