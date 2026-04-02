"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";
import { Zap, Percent } from "lucide-react";

export const InsightsEngine = () => {
  const { transactions } = useAppContext();

  const income = transactions
    .filter(tx => tx.type === "income")
    .reduce((acc, tx) => acc + tx.amount, 0);
  
  const expenses = transactions
    .filter(tx => tx.type === "expense")
    .reduce((acc, tx) => acc + tx.amount, 0);

  const expenseByCategory = transactions
    .filter(tx => tx.type === "expense")
    .reduce((acc: Record<string, number>, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

  const highestCategory = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1])[0];
  const ratio = income > 0 ? (expenses / income) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-2xl text-white shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="font-semibold">Top Spending Category</h4>
        </div>
        {highestCategory ? (
          <div>
            <p className="text-3xl font-bold mb-1">{highestCategory[0]}</p>
            <p className="text-indigo-100 text-sm">
              You spent ${highestCategory[1].toLocaleString()} this month.
            </p>
          </div>
        ) : (
          <p className="text-sm opacity-80">No expenses recorded yet.</p>
        )}
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-amber-50 rounded-lg">
            <Percent className="w-5 h-5 text-amber-600" />
          </div>
          <h4 className="font-semibold text-slate-900">Income vs Expense Ratio</h4>
        </div>
        <div>
          <div className="flex justify-between items-end mb-2">
            <p className="text-3xl font-bold text-slate-900">{ratio.toFixed(1)}%</p>
            <p className="text-xs text-slate-500 font-medium">OF INCOME SPENT</p>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${
                ratio > 80 ? "bg-rose-500" : ratio > 50 ? "bg-amber-500" : "bg-emerald-500"
              }`}
              style={{ width: `${Math.min(ratio, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
