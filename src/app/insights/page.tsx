"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { InsightsEngine } from "@/components/dashboard/InsightsEngine";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";

export default function InsightsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Financial Insights</h1>
          <p className="text-slate-500">Deep dive into your spending habits and financial health.</p>
        </div>
        
        <InsightsEngine />
        <DashboardCharts />
      </div>
    </DashboardLayout>
  );
}
