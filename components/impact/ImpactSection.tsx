"use client";

import React, { useState } from "react";
import LatencyBenchmark from "./LatencyBenchmark";
import PaymentLockSim from "./PaymentLockSim";
import ConfigErpSim from "./ConfigErpSim";
import IntegrationHub from "./IntegrationHub";
import { Zap, ShieldCheck, LayoutGrid, Network } from "lucide-react";

export default function ImpactSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const studies = [
    {
      title: "Query Latency (48s → 1s)",
      icon: <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
      component: <LatencyBenchmark />,
    },
    {
      title: "Payment Concurrency (0 Duplicates)",
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
      component: <PaymentLockSim />,
    },
    {
      title: "Config-Driven ERP (16 Cards)",
      icon: <LayoutGrid className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
      component: <ConfigErpSim />,
    },
    {
      title: "Multi-Tenant Sync (99.98%)",
      icon: <Network className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
      component: <IntegrationHub />,
    },
  ];

  return (
    <section id="impact" className="relative py-24 bg-slate-100/50 dark:bg-[#070b14] border-t border-slate-200 dark:border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 tracking-wider uppercase mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            <span>FLAGSHIP CASE STUDIES & ARCHITECTURAL IMPACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineering Solved in Production
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 max-w-2xl mt-2">
            Real architectural bottlenecks solved under heavy enterprise loads. Explore interactive simulations of query optimizations, concurrency locks, and distributed synchronization.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-slate-200 dark:border-white/[0.1] scrollbar-none">
          {studies.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium whitespace-nowrap transition-all cursor-pointer shadow-sm ${
                activeTab === idx
                  ? "bg-white dark:bg-slate-900 border border-blue-400 dark:border-blue-500/80 text-slate-900 dark:text-white shadow-md shadow-blue-500/10 dark:shadow-blue-500/20 font-semibold ring-1 ring-blue-400/50 dark:ring-blue-500/50"
                  : "bg-white/60 dark:bg-slate-900/80 text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.12] hover:border-slate-300 dark:hover:border-white/[0.25]"
              }`}
            >
              {item.icon}
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Active Simulation */}
        <div>{studies[activeTab].component}</div>
      </div>
    </section>
  );
}
