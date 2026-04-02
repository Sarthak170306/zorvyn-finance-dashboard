"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import {
  Bell,
  Search,
  User,
  ShieldCheck,
  Eye,
  Download,
  Calendar
} from "lucide-react";

export const Topbar = () => {
  const { role, setRole, transactions } = useAppContext();
  const [dateFilter, setDateFilter] = useState("This Month");

  const handleDownload = () => {
    const headers = ["Date", "Description", "Category", "Amount", "Type"];
    const csvContent = [
      headers.join(","),
      ...transactions.map(tx => [
        tx.date,
        `"${tx.description}"`,
        tx.category,
        tx.amount,
        tx.type
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `zorvyn_finance_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
      {/* Search Section */}
      <div className="hidden lg:flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 w-80 xl:w-96 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
        <Search className="w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search for transactions..."
          className="bg-transparent border-none outline-none text-sm text-slate-950 font-medium w-full placeholder:text-slate-500"
        />
      </div>

      {/* Actions Section */}
      <div className="flex items-center gap-3 md:gap-6">
        {/* Date Filter (Dashboard Style) */}
        <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 mr-2">
          {["Today", "Week", "Month"].map((p) => (
            <button
              key={p}
              onClick={() => setDateFilter(p === "Month" ? "This Month" : p)}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight transition-all ${
                (dateFilter.includes(p))
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Export Button */}
        <button
          onClick={handleDownload}
          className="hidden md:flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
        >
          <Download className="w-3.5 h-3.5" />
          Export
        </button>

        {/* Role Toggle */}
        <div className="flex items-center bg-slate-100 p-0.5 md:p-1 rounded-full border border-slate-200">
          <button
            onClick={() => setRole("Viewer")}
            className={`flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold transition-all ${role === "Viewer"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                : "text-slate-500 hover:text-slate-700"
              }`}
          >
            <Eye className="w-3 md:w-3.5 h-3 md:h-3.5" />
            <span className="hidden xs:inline">Viewer</span>
          </button>
          <button
            onClick={() => setRole("Admin")}
            className={`flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold transition-all ${role === "Admin"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                : "text-slate-500 hover:text-slate-700"
              }`}
          >
            <ShieldCheck className="w-3 md:w-3.5 h-3 md:h-3.5" />
            <span className="hidden xs:inline">Admin</span>
          </button>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-3 md:pl-6 border-l border-slate-200">
          <div className="text-right hidden xl:block">
            <div className="flex items-center justify-end gap-2">
              <p className="text-sm font-bold text-slate-900">Sarthak Sharma</p>
              {role === "Viewer" && (
                <span className="px-1.5 py-0.5 bg-amber-50 text-amber-600 border border-amber-100 rounded text-[9px] font-bold uppercase tracking-tighter">
                  Read-only
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold opacity-70">{role} Account</p>
          </div>
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white ring-4 ring-indigo-50 shadow-xl">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
};