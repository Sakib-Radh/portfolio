"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, MetricItem } from "@/data/portfolioData";
import { TrendingUp, Activity, CheckCircle2, ShieldCheck, Zap, Database } from "lucide-react";

export default function EngineeringMetrics() {
  const [activeMetric, setActiveMetric] = useState<string | null>(null);

  const getMetricIcon = (id: string) => {
    switch (id) {
      case "experience":
        return <Activity className="w-4 h-4 text-blue-500 dark:text-blue-400" />;
      case "clients":
        return <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />;
      case "modules":
        return <ShieldCheck className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />;
      case "ledger":
        return <Database className="w-4 h-4 text-purple-500 dark:text-purple-400" />;
      case "workers":
        return <Zap className="w-4 h-4 text-amber-500 dark:text-amber-400" />;
      case "performance":
        return <TrendingUp className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />;
      default:
        return <Activity className="w-4 h-4 text-blue-500 dark:text-blue-400" />;
    }
  };

  return (
    <section id="metrics" className="relative py-16 border-y border-slate-200 dark:border-white/[0.08] bg-slate-50/50 dark:bg-zinc-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-blue-400 tracking-wider uppercase mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              <span>PRODUCTION TELEMETRY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              The Numbers Tell the Story
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-500 dark:text-zinc-400 max-w-md">
            Verified figures measured across live enterprise deployments, high-throughput financial ledgers, and distributed systems.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {PORTFOLIO_DATA.metrics.map((metric: MetricItem) => {
            const isSelected = activeMetric === metric.id;
            return (
              <div
                key={metric.id}
                onClick={() => setActiveMetric(isSelected ? null : metric.id)}
                className={`cursor-pointer group relative p-4 rounded-xl transition-all duration-300 shadow-sm dark:shadow-md ${
                  isSelected
                    ? "bg-slate-100 dark:bg-slate-900 border-blue-400 dark:border-blue-500/70 ring-1 ring-blue-400/50 dark:ring-blue-500/50 shadow-md shadow-blue-500/10 dark:shadow-xl dark:shadow-blue-500/20"
                    : "bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-850 border border-slate-200 dark:border-white/[0.14] hover:border-blue-400/50 dark:hover:border-blue-400/50 hover:shadow-md dark:hover:shadow-lg"
                }`}
              >
                {/* Metric Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08]">
                    {getMetricIcon(metric.id)}
                  </div>
                  <span className="text-xs font-mono text-slate-400 dark:text-zinc-300 uppercase tracking-wider font-semibold">
                    {metric.id}
                  </span>
                </div>

                {/* Big Number */}
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors font-mono">
                  {metric.value}
                </div>

                {/* Label */}
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-1">
                  {metric.label}
                </div>

                {/* Sublabel */}
                <div className="text-xs text-cyan-700 dark:text-cyan-300/90 font-mono mt-0.5 truncate">
                  {metric.sublabel}
                </div>

                {/* Micro Progress Bar Indicator */}
                <div className="w-full bg-slate-100 dark:bg-white/[0.08] h-1.5 rounded-full mt-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-700"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Detail Card when a metric is selected */}
        {activeMetric && (
          <div className="mt-4 p-4 rounded-xl bg-slate-100 dark:bg-zinc-900/90 border border-blue-400/30 dark:border-blue-500/30 text-xs font-mono text-slate-700 dark:text-zinc-300 flex items-center justify-between animate-fadeIn shadow-sm">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-bold uppercase">
                {activeMetric.toUpperCase()}
              </span>
              <span>
                {PORTFOLIO_DATA.metrics.find((m) => m.id === activeMetric)?.detail}
              </span>
            </div>
            <button
              onClick={() => setActiveMetric(null)}
              className="text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white underline ml-4 text-[11px]"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
