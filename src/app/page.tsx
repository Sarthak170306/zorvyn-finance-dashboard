"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { SummarySection } from "@/components/dashboard/SummarySection";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { InsightsEngine } from "@/components/dashboard/InsightsEngine";
import { TransactionForm } from "@/components/dashboard/TransactionForm";
import { useAppContext } from "@/context/AppContext";
import { Plus } from "lucide-react";

export default function Home() {
  const { role } = useAppContext();
  const [showModal, setShowModal] = useState(false);

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-950 tracking-tight">Financial Overview</h1>
            <p className="text-slate-500 font-medium mt-1">Hello, Sarthak Sharma! Your finances are looking healthy.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
              {["Today", "This Week", "This Month"].map((p) => (
                <button
                  key={p}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    p === "This Month" 
                      ? "bg-slate-950 text-white shadow-lg" 
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="relative group">
              <button 
                disabled={role !== "Admin"}
                onClick={() => setShowModal(true)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold transition-all shadow-xl active:scale-95
                  ${role === "Admin" 
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200" 
                    : "bg-slate-200 text-slate-400 cursor-not-allowed opacity-75"
                  }`}
              >
                <Plus className="w-4.5 h-4.5" />
                Add Transaction
              </button>
              {role !== "Admin" && (
                <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-2xl">
                  Admin access required
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-slate-900" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <SummarySection />

        {/* Charts */}
        <DashboardCharts />

        {/* Insights */}
        <InsightsEngine />

        {/* Modal */}
        {showModal && <TransactionForm onClose={() => setShowModal(false)} />}
      </div>
    </DashboardLayout>
  );
}
