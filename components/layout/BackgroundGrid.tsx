"use client";

import React from "react";

export default function BackgroundGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient Orbs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-blue-300/30 dark:bg-blue-600/18 blur-[140px] animate-pulse-glow" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-cyan-300/25 dark:bg-cyan-600/14 blur-[130px]" />
      <div className="absolute bottom-20 left-1/4 w-[600px] h-[600px] rounded-full bg-emerald-300/25 dark:bg-emerald-600/12 blur-[150px]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-circuit-grid opacity-80" />

      {/* Top subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />

      {/* Telemetry Corner Accents */}
      <div className="absolute top-4 left-4 text-xs font-mono text-slate-400 dark:text-zinc-400/80 tracking-widest uppercase hidden lg:block">
        SYS.CORE // LATENCY: 1.1ms // SEC: ONLINE
      </div>
      <div className="absolute top-4 right-4 text-xs font-mono text-slate-400 dark:text-zinc-400/80 tracking-widest uppercase hidden lg:block">
        NODE.ID: SAKIB-RADH-PROD // 23.81° N, 90.41° E (DHAKA)
      </div>
    </div>
  );
}
