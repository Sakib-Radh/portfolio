"use client";

import React, { useState } from "react";
import { ShieldCheck, Play, Lock, CheckCircle2, RefreshCw } from "lucide-react";

export default function PaymentLockSim() {
  const [simState, setSimState] = useState<"idle" | "locking" | "resolved">("idle");

  const runSimulation = () => {
    setSimState("locking");
    setTimeout(() => {
      setSimState("resolved");
    }, 1400);
  };

  const resetSimulation = () => {
    setSimState("idle");
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-950/90 border border-slate-200 dark:border-white/[0.1] shadow-lg dark:shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>CASE STUDY 02 // TRANSACTION SAFETY & CONCURRENCY</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Zero Duplicate Charges: Concurrency-Safe Payments
          </h3>
          <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
            Preventing double debits and race condition balance leaks with PostgreSQL pessimistic locking.
          </p>
        </div>

        <button
          onClick={simState === "resolved" ? resetSimulation : runSimulation}
          disabled={simState === "locking"}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 dark:disabled:bg-zinc-800 text-white font-mono text-xs font-semibold shadow-lg shadow-emerald-600/20 transition-all cursor-pointer w-fit"
        >
          {simState === "locking" ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>ACQUIRING ROW LOCK...</span>
            </>
          ) : simState === "resolved" ? (
            <>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>RESET SIMULATOR</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>SIMULATE CONCURRENT WEBHOOKS</span>
            </>
          )}
        </button>
      </div>

      {/* Concurrent Pipeline Visualization (Terminal UI maintains dark mode in both themes) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Webhook A Thread */}
        <div className="p-5 rounded-xl bg-slate-900 dark:bg-zinc-900/90 border border-emerald-500/30 flex flex-col gap-3 shadow-inner">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              WEBHOOK THREAD A (T = 0ms)
            </span>
            <span className="text-[10px] text-zinc-400">bKash MFS Callback</span>
          </div>

          <div className="p-3 rounded-lg bg-black/80 font-mono text-xs text-zinc-300 border border-white/[0.06] space-y-1 shadow-inner">
            <div className="text-zinc-400">$ BEGIN TRANSACTION;</div>
            <div className="text-emerald-300 font-semibold">
              $ SELECT * FROM payments WHERE id = 1042 <span className="text-yellow-400">FOR UPDATE;</span>
            </div>
            <div className="text-zinc-500">
              {simState === "locking" && "→ LOCK ACQUIRED (State: VERIFIED)"}
              {simState === "resolved" && "→ CAPTURED & LEDGER CREDITED (Status: 200 OK)"}
              {simState === "idle" && "→ Ready for incoming callback"}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Pessimistic Row Lock: Acquired exclusively</span>
          </div>
        </div>

        {/* Webhook B Thread (Concurrent duplicate) */}
        <div className="p-5 rounded-xl bg-slate-900 dark:bg-zinc-900/90 border border-blue-500/30 flex flex-col gap-3 shadow-inner">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="flex items-center gap-1.5 text-blue-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              WEBHOOK THREAD B (T = 3ms)
            </span>
            <span className="text-[10px] text-amber-400 font-mono">DUPLICATE RETRY</span>
          </div>

          <div className="p-3 rounded-lg bg-black/80 font-mono text-xs text-zinc-300 border border-white/[0.06] space-y-1 shadow-inner">
            <div className="text-zinc-400">$ BEGIN TRANSACTION;</div>
            <div className="text-blue-300">
              $ SELECT * FROM payments WHERE id = 1042 <span className="text-yellow-400">FOR UPDATE;</span>
            </div>
            <div className="text-zinc-500">
              {simState === "locking" && "→ WAITING FOR ROW LOCK (Blocked at DB engine)"}
              {simState === "resolved" && "→ LOCK RELEASED. State is already CAPTURED. IDEMPOTENT NO-OP."}
              {simState === "idle" && "→ Ready for concurrent collision"}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Idempotency Guarantee: 0 duplicate ledger vouchers</span>
          </div>
        </div>
      </div>

      {/* 8-State Payment Lifecycle Visualizer */}
      <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/[0.06] shadow-sm">
        <div className="text-[11px] font-mono text-slate-500 dark:text-zinc-400 uppercase mb-3">
          {"// 8-STATE ATOMIC PAYMENT LIFECYCLE"}
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-center font-mono text-[10px]">
          {[
            { name: "INITIATED", done: true },
            { name: "PROCESSING", done: true },
            { name: "VERIFIED", done: simState !== "idle" },
            { name: "AUTHORIZED", done: simState !== "idle" },
            { name: "CAPTURED", done: simState === "resolved" },
            { name: "SETTLED", done: simState === "resolved" },
            { name: "FAILED", done: false, danger: true },
            { name: "REFUNDED", done: false, warning: true },
          ].map((st) => (
            <div
              key={st.name}
              className={`p-2 rounded-lg border transition-all shadow-sm ${
                st.done
                  ? "bg-emerald-100 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-semibold"
                  : st.danger
                  ? "bg-rose-50 dark:bg-rose-500/5 border-rose-200 dark:border-rose-500/20 text-rose-500 dark:text-rose-400/60"
                  : "bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.06] text-slate-500 dark:text-zinc-400"
              }`}
            >
              {st.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
