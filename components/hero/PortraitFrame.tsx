"use client";

import React from "react";
import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ShieldCheck, Cpu, Database, Server } from "lucide-react";

export default function PortraitFrame() {
  return (
    <div className="relative flex items-center justify-center p-4">
      {/* Outer Telemetry Glow Ring */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-emerald-500/20 blur-2xl -z-10" />

      {/* Decorative Rotating Radar Ring */}
      <div className="absolute -inset-3 rounded-3xl border border-blue-500/20 border-dashed animate-[spin_40s_linear_infinite] pointer-events-none" />

      {/* HUD Frame Container */}
      <div className="relative w-[300px] sm:w-[340px] md:w-[360px] rounded-2xl bg-zinc-950/80 border border-white/[0.12] p-3 shadow-2xl backdrop-blur-xl">
        {/* Top HUD Telemetry Bar */}
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.08] text-[10px] font-mono text-zinc-400">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 font-semibold">ONLINE</span>
            <span className="text-zinc-600">|</span>
            <span>RADH_ENGINE_01</span>
          </div>
          <span className="text-zinc-400">RUET &apos;21</span>
        </div>

        {/* Image Container with Corner Brackets */}
        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-900 border border-white/[0.08] group">
          <Image
            src={PORTFOLIO_DATA.personal.avatar}
            alt={PORTFOLIO_DATA.personal.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 360px"
            className="object-cover object-center filter grayscale contrast-[1.08] group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
          />

          {/* Subtle Grid Overlay */}
          <div className="absolute inset-0 bg-circuit-grid opacity-30 pointer-events-none" />

          {/* Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/30 pointer-events-none" />

          {/* HUD Corner Accents */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400 pointer-events-none" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400 pointer-events-none" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-blue-400 pointer-events-none" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-blue-400 pointer-events-none" />

          {/* Floating Pill on Image */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-950/90 backdrop-blur-md border border-white/[0.18] text-xs font-mono text-zinc-200">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>TRANSACTION IDEMPOTENCY: ENFORCED</span>
            </span>
          </div>
        </div>

        {/* Bottom Telemetry Metrics Strip */}
        <div className="grid grid-cols-3 gap-2 mt-3 pt-2 border-t border-white/[0.1] text-center font-mono">
          <div className="p-2 rounded-lg bg-slate-900/90 border border-white/[0.08]">
            <div className="text-[11px] text-zinc-300 flex items-center justify-center gap-1">
              <Database className="w-3 h-3 text-blue-400" />
              <span>LATENCY</span>
            </div>
            <div className="text-xs sm:text-sm font-bold text-cyan-300 mt-0.5">1.1s (44×)</div>
          </div>
          <div className="p-2 rounded-lg bg-slate-900/90 border border-white/[0.08]">
            <div className="text-[11px] text-zinc-300 flex items-center justify-center gap-1">
              <Cpu className="w-3 h-3 text-emerald-400" />
              <span>MODULES</span>
            </div>
            <div className="text-xs sm:text-sm font-bold text-emerald-300 mt-0.5">12+ ERP</div>
          </div>
          <div className="p-2 rounded-lg bg-slate-900/90 border border-white/[0.08]">
            <div className="text-[11px] text-zinc-300 flex items-center justify-center gap-1">
              <Server className="w-3 h-3 text-blue-400" />
              <span>CLIENTS</span>
            </div>
            <div className="text-xs sm:text-sm font-bold text-blue-300 mt-0.5">70+ Live</div>
          </div>
        </div>
      </div>
    </div>
  );
}

