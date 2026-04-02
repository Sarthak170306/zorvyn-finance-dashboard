"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { User, Bell, Shield, Wallet, ChevronRight } from "lucide-react";

export default function SettingsPage() {
  const sections = [
    { title: "Profile Info", icon: User, desc: "Update your personal details and avatar." },
    { title: "Notifications", icon: Bell, desc: "Configure how you receive alerts." },
    { title: "Security", icon: Shield, desc: "Manage your password and 2FA." },
    { title: "Connected Accounts", icon: Wallet, desc: "Link your bank accounts and cards." },
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-3xl">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
          <p className="text-slate-500">Manage your account preferences and system settings.</p>
        </div>

        <div className="space-y-4">
          {sections.map((item) => (
            <button 
              key={item.title}
              className="w-full flex items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>

        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
          <h4 className="font-semibold text-rose-900 mb-1">Danger Zone</h4>
          <p className="text-sm text-rose-700 mb-4">Permanently delete your account and all associated data.</p>
          <button className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-medium transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
