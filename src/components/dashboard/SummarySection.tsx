"use client";

import React from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight 
} from "lucide-react";
import { useAppContext } from "@/context/AppContext";

const SummaryCard = ({ 
  title, 
  amount, 
  trend, 
  type 
}: { 
  title: string; 
  amount: number; 
  trend: number; 
  type: "balance" | "income" | "expense" 
}) => {
  const isPositive = type === "income" || (type === "balance" && trend > 0);
  
  const icons = {
    balance: <Wallet className="w-5 h-5 text-indigo-600" />,
    income: <TrendingUp className="w-5 h-5 text-emerald-600" />,
    expense: <TrendingDown className="w-5 h-5 text-rose-600" />,
  };

  const bgColors = {
    balance: "bg-indigo-50",
    income: "bg-emerald-50",
    expense: "bg-rose-50",
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2.5 ${bgColors[type]} rounded-xl`}>
          {icons[type]}
        </div>
        <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
          isPositive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
        }`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(trend)}%
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">
          ${amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </h3>
      </div>
    </div>
  );
};

export const SummarySection = () => {
  const { transactions } = useAppContext();

  const income = transactions
    .filter(tx => tx.type === "income")
    .reduce((acc, tx) => acc + tx.amount, 0);
  
  const expenses = transactions
    .filter(tx => tx.type === "expense")
    .reduce((acc, tx) => acc + tx.amount, 0);
  
  const balance = income - expenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <SummaryCard 
        title="Total Balance" 
        amount={balance} 
        trend={12.5} 
        type="balance" 
      />
      <SummaryCard 
        title="Monthly Income" 
        amount={income} 
        trend={8.2} 
        type="income" 
      />
      <SummaryCard 
        title="Monthly Expenses" 
        amount={expenses} 
        trend={-3.1} 
        type="expense" 
      />
    </div>
  );
};
