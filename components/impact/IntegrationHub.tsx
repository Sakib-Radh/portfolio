"use client";

import React, { useState } from "react";
import { Network, RefreshCw } from "lucide-react";

export default function IntegrationHub() {
  const [syncing, setSyncing] = useState(false);
  const [syncedBatch, setSyncedBatch] = useState(false);

  const triggerSync = () => {
    setSyncing(true);
    setSyncedBatch(false);
    setTimeout(() => {
      setSyncing(false);
      setSyncedBatch(true);
    }, 1200);
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-950/90 border border-slate-200 dark:border-white/[0.1] shadow-lg dark:shadow-2xl backdrop-blur-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-1">
            <Network className="w-3.5 h-3.5" />
            <span>CASE STUDY 04 // DISTRIBUTED QUEUES & SYNC TELEMETRY</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Multi-Tenant Integration Hub & Resilient Sync
          </h3>
          <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
            Monotonic revision clocks and exponential backoff retry queues ensuring 99.98% delivery across isolated nodes.
          </p>
        </div>

        <button
          onClick={triggerSync}
          disabled={syncing}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-300 dark:disabled:bg-zinc-800 text-white font-mono text-xs font-semibold shadow-lg shadow-cyan-600/20 transition-all cursor-pointer w-fit"
        >
          {syncing ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>DISPATCHING QUEUED PAYLOADS...</span>
            </>
          ) : (
            <>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>DISPATCH SYNC BATCH</span>
            </>
          )}
        </button>
      </div>

      {/* Sync Topology Architecture Map (Terminal/Dashboard aesthetic maintains dark inner containers) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Node 1: Master ERP */}
        <div className="p-4 rounded-xl bg-slate-900 dark:bg-zinc-900/90 border border-slate-800 dark:border-white/[0.08] flex flex-col justify-between shadow-inner">
          <div>
            <div className="text-[10px] font-mono text-blue-400 font-bold uppercase">ORIGIN NODE</div>
            <div className="text-sm font-bold text-white mt-1">Central miSoftware ERP</div>
            <div className="text-xs text-zinc-400 mt-1">Master Price Books & Catalogs</div>
          </div>
          <div className="mt-4 p-2 rounded bg-black/50 text-[10px] font-mono text-zinc-400">
            Status: <span className="text-emerald-400">Broadcasting (v4.18)</span>
          </div>
        </div>

        {/* Node 2: The Queue & Message Hub */}
        <div className="p-4 rounded-xl bg-slate-900 dark:bg-zinc-900/90 border border-cyan-500/40 shadow-inner dark:shadow-lg dark:shadow-cyan-500/5 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase">DISPATCHER & DLQ</div>
            <div className="text-sm font-bold text-white mt-1">Redis Queue Hub (Horizon)</div>
            <div className="text-xs text-zinc-400 mt-1">30+ Queues with Jitter Retries</div>
          </div>
          <div className="mt-4 p-2 rounded bg-black/50 text-[10px] font-mono flex items-center justify-between">
            <span className="text-zinc-400">Delivery SLA:</span>
            <span className="text-cyan-300 font-bold">99.98% Reliable</span>
          </div>
        </div>

        {/* Node 3: Isolated Tenants */}
        <div className="p-4 rounded-xl bg-slate-900 dark:bg-zinc-900/90 border border-slate-800 dark:border-white/[0.08] flex flex-col justify-between shadow-inner">
          <div>
            <div className="text-[10px] font-mono text-purple-400 font-bold uppercase">DESTINATION NODES</div>
            <div className="text-sm font-bold text-white mt-1">70+ Isolated Tenant DBs</div>
            <div className="text-xs text-zinc-400 mt-1">Branch Stores & Hospital Clusters</div>
          </div>
          <div className="mt-4 p-2 rounded bg-black/50 text-[10px] font-mono text-zinc-400">
            State:{" "}
            {syncedBatch ? (
              <span className="text-emerald-400 font-bold">In-Sync (0 Drift)</span>
            ) : (
              <span className="text-zinc-300">Synchronized (ACK: OK)</span>
            )}
          </div>
        </div>
      </div>

      {/* Resilience Metrics */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono">
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/[0.04]">
          <div className="text-[10px] text-slate-500 dark:text-zinc-400">THROUGHPUT</div>
          <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">10,000 / min</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/[0.04]">
          <div className="text-[10px] text-slate-500 dark:text-zinc-400">DEAD LETTER QUEUE</div>
          <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">0 Quarantine</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/[0.04]">
          <div className="text-[10px] text-slate-500 dark:text-zinc-400">RETRY POLICY</div>
          <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">Exp. Backoff</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/[0.04]">
          <div className="text-[10px] text-slate-500 dark:text-zinc-400">ORDER GUARANTEE</div>
          <div className="text-sm font-bold text-purple-600 dark:text-purple-400 mt-0.5">Strict Monotonic</div>
        </div>
      </div>
    </div>
  );
}
