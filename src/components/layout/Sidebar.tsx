"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  BarChart3, 
  Settings, 
  X, 
  Menu,
  Wallet
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, AnimatePresence } from "framer-motion";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Transactions", href: "/transactions", icon: ArrowRightLeft },
  { name: "Insights", href: "/insights", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch by only rendering client-specific logic after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <aside className="hidden lg:block w-64 bg-white border-r border-slate-200 h-full">
      <div className="flex items-center gap-3 px-6 py-8">
        <div className="p-2.5 bg-slate-950 rounded-xl">
          <Wallet className="w-6 h-6 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-black text-slate-950 leading-tight">Zorvyn</span>
          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-[0.2em] -mt-0.5">Finance</span>
        </div>
      </div>
    </aside>
  );

  const isLargeScreen = window.innerWidth >= 1024;

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-xl shadow-md border border-slate-200 text-slate-600 hover:text-indigo-600 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar Content */}
      <AnimatePresence mode="wait">
        {(isOpen || isLargeScreen) && (
          <motion.aside 
            key="sidebar"
            initial={isLargeScreen ? false : { x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={cn(
              "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 lg:static lg:block shadow-2xl lg:shadow-none",
              !isOpen && "hidden lg:block"
            )}
          >
            <div className="flex flex-col h-full">
              {/* Logo Section */}
              <div className="flex items-center gap-3 px-6 py-8">
                <div className="p-2.5 bg-slate-950 rounded-xl shadow-lg ring-4 ring-slate-50">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-black text-slate-950 leading-tight">
                    Zorvyn
                  </span>
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-[0.2em] -mt-0.5">
                    Finance
                  </span>
                </div>
              </div>

              {/* Navigation Items */}
              <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                        isActive 
                          ? "bg-indigo-50 text-indigo-600 font-bold shadow-sm" 
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className={cn(
                        "w-5 h-5 transition-transform duration-200",
                        isActive ? "scale-110" : "group-hover:scale-110"
                      )} />
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Footer Card */}
              <div className="p-4 mt-auto">
                <div className="bg-slate-950 rounded-2xl p-5 text-white shadow-xl">
                  <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-3">
                    <span className="text-indigo-400 text-[10px] font-black italic">PRO</span>
                  </div>
                  <h4 className="text-sm font-bold mb-1">Go Premium</h4>
                  <p className="text-[10px] text-slate-400 mb-4 leading-relaxed font-medium">Unlock advanced analytics and Zorvyn AI sync.</p>
                  <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-black transition-all active:scale-95 shadow-lg shadow-indigo-600/20">
                    Upgrade Now
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Overlay for Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};
