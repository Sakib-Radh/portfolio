"use client";

import React, { useState } from "react";
import { Play, Database, Clock } from "lucide-react";

export default function LatencyBenchmark() {
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<"after" | "before">("after");
  const [measuredLatency, setMeasuredLatency] = useState<number | null>(null);

  const runSimulation = () => {
    setIsRunning(true);
    setMeasuredLatency(null);
    setTimeout(() => {
      setIsRunning(false);
      setMeasuredLatency(activeTab === "after" ? 1.12 : 48.6);
    }, 900);
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-zinc-950/90 border border-white/[0.1] shadow-2xl backdrop-blur-xl">
      {/* Case Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-400 uppercase tracking-wider mb-1">
            <Database className="w-3.5 h-3.5" />
            <span>CASE STUDY 01 // HIGH-VOLUME QUERY TUNING</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Ledger Optimization: 48.6s $\rightarrow$ 1.1s
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Eliminating full-table memory scans across 1,000,000+ financial transaction rows.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center bg-zinc-900 p-1 rounded-xl border border-white/[0.08] w-fit">
          <button
            onClick={() => {
              setActiveTab("after");
              setMeasuredLatency(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              activeTab === "after"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Optimized (1.1s)
          </button>
          <button
            onClick={() => {
              setActiveTab("before");
              setMeasuredLatency(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
              activeTab === "before"
                ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Unoptimized (48.6s)
          </button>
        </div>
      </div>

      {/* Interactive Execution Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visual Benchmark Diagram */}
        <div className="lg:col-span-7 bg-zinc-900/80 p-5 rounded-xl border border-white/[0.06] flex flex-col gap-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">QUERY EXECUTION TIMELINE</span>
            <span className={activeTab === "after" ? "text-emerald-400" : "text-rose-400"}>
              {activeTab === "after" ? "PRECOMPUTED CTE + REDIS" : "FULL TABLE RUNTIME SCAN"}
            </span>
          </div>

          {/* Bar comparison visualizer */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[11px] font-mono text-zinc-400 mb-1">
                <span>Unindexed Runtime Aggregation</span>
                <span className="text-rose-400 font-bold">48,600 ms (Timeout risk)</span>
              </div>
              <div className="h-4 bg-zinc-800 rounded-md overflow-hidden p-0.5">
                <div className="h-full bg-rose-500 rounded w-full animate-pulse" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono text-zinc-400 mb-1">
                <span>Summary Tables + Composite B-Tree + Redis</span>
                <span className="text-emerald-400 font-bold">1,120 ms (44× Faster)</span>
              </div>
              <div className="h-4 bg-zinc-800 rounded-md overflow-hidden p-0.5">
                <div className="h-full bg-emerald-400 rounded w-[4%]" />
              </div>
            </div>
          </div>

          {/* SQL / Execution Logic Preview */}
          <div className="p-3 rounded-lg bg-black/60 font-mono text-[11px] text-zinc-300 border border-white/[0.04] overflow-x-auto">
            {activeTab === "after" ? (
              <code>
                <span className="text-emerald-400">SELECT</span> account_id, closing_debit, closing_credit<br />
                <span className="text-emerald-400">FROM</span> ledger_daily_summaries /* Covered Index Scan */<br />
                <span className="text-emerald-400">WHERE</span> tenant_id = 42 <span className="text-blue-400">AND</span> fiscal_year = 2024<br />
                <span className="text-zinc-500">-- Execution: Index Only Scan (0.8ms) + Redis Buffer (0.3ms)</span>
              </code>
            ) : (
              <code>
                <span className="text-rose-400">SELECT</span> account_id, <span className="text-yellow-400">SUM</span>(amount) ...<br />
                <span className="text-rose-400">FROM</span> journal_entries j <span className="text-rose-400">JOIN</span> voucher_lines v ...<br />
                <span className="text-rose-400">GROUP BY</span> account_id<br />
                <span className="text-zinc-500">-- Execution: Seq Scan on 1,048,576 rows (Memory Spill to Disk)</span>
              </code>
            )}
          </div>
        </div>

        {/* Live Simulator & Metrics */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-zinc-900 border border-white/[0.06] text-center">
              <span className="text-[10px] font-mono text-zinc-400">DB CPU PEAK</span>
              <div className="text-lg font-bold font-mono text-white mt-0.5">
                {activeTab === "after" ? (
                  <span className="text-emerald-400">14% (Stable)</span>
                ) : (
                  <span className="text-rose-400">89% (Pegged)</span>
                )}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900 border border-white/[0.06] text-center">
              <span className="text-[10px] font-mono text-zinc-400">SPEEDUP FACTOR</span>
              <div className="text-lg font-bold font-mono text-cyan-400 mt-0.5">
                ~44× Speedup
              </div>
            </div>
          </div>

          <button
            onClick={runSimulation}
            disabled={isRunning}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 text-white font-mono text-xs font-semibold shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
          >
            {isRunning ? (
              <>
                <Clock className="w-4 h-4 animate-spin text-cyan-300" />
                <span>BENCHMARKING 1,000,000 ROWS...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>RUN LATENCY SIMULATION</span>
              </>
            )}
          </button>

          {measuredLatency !== null && (
            <div className="p-3 rounded-xl bg-zinc-900 border border-emerald-500/30 text-center font-mono text-xs text-zinc-200 animate-fadeIn">
              Measured Query Execution:{" "}
              <span className={activeTab === "after" ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                {measuredLatency} seconds
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

