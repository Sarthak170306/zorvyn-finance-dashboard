"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAppContext, Transaction } from "@/context/AppContext";
import { TransactionForm } from "@/components/dashboard/TransactionForm";
import { 
  Search, 
  Filter, 
  Trash2, 
  Edit3, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  MoreVertical
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function TransactionsPage() {
  const { transactions, role, deleteTransaction } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const categories = ["All", ...Array.from(new Set(transactions.map(t => t.category)))];

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "All" || t.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Transactions</h1>
            <p className="text-slate-500">Monitor and manage all your financial activities.</p>
          </div>
          <div className="relative group">
            <button 
              disabled={role !== "Admin"}
              onClick={() => setShowModal(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all shadow-md 
                ${role === "Admin" 
                  ? "bg-indigo-600 hover:bg-indigo-700 text-white" 
                  : "bg-slate-200 text-slate-400 cursor-not-allowed opacity-75"
                }`}
            >
              <Plus className="w-4 h-4" />
              Add Transaction
            </button>
            {role !== "Admin" && (
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                Admin access required
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search descriptions, categories..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all text-sm text-slate-950 font-medium placeholder:text-slate-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500 mr-1" />
            <select 
              className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 outline-none text-sm text-slate-950 font-bold focus:border-indigo-400 transition-colors"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[400px] flex flex-col">
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Date</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Description</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Type</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Amount</th>
                  {role === "Admin" && (
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                      {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-slate-900">{tx.description}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase md:hidden">{tx.category}</div>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border",
                        tx.type === "income" 
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                          : "bg-rose-50 text-rose-700 border-rose-100"
                      )}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={cn(
                      "px-6 py-4 text-sm font-bold",
                      tx.type === "income" ? "text-emerald-600" : "text-rose-600"
                    )}>
                      {tx.type === "income" ? "+" : "-"}${tx.amount.toLocaleString()}
                    </td>
                    {role === "Admin" && (
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => deleteTransaction(tx.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredTransactions.length === 0 && (
              <div className="flex-1 flex flex-col items-center justify-center py-20 px-6 text-center">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">No results found</h3>
                <p className="text-slate-500 max-w-xs mx-auto text-sm">
                  We couldn't find any transactions matching "{searchTerm || categoryFilter}". Try adjusting your filters.
                </p>
                {(searchTerm || categoryFilter !== "All") && (
                  <button 
                    onClick={() => { setSearchTerm(""); setCategoryFilter("All"); }}
                    className="mt-6 text-indigo-600 font-semibold text-sm hover:underline"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            )}
          </div>
          
          {/* Pagination Dummy */}
          <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-500">Showing {filteredTransactions.length} of {transactions.length} entries</p>
            <div className="flex items-center gap-1">
              <button disabled className="p-1 text-slate-300"><ChevronLeft className="w-4 h-4" /></button>
              <button className="px-2 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded shadow-sm">1</button>
              <button disabled className="p-1 text-slate-300"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </div>

        {/* Modal */}
        {showModal && <TransactionForm onClose={() => setShowModal(false)} />}
      </div>
    </DashboardLayout>
  );
}
