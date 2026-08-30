"use client";

import React from "react";
import PortraitFrame from "./PortraitFrame";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ArrowDownRight, Terminal, Download, Database, Layers, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            {/* Status Beacon */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono w-fit backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-500" />
              </span>
              <span>{PORTFOLIO_DATA.personal.availability}</span>
            </div>

            {/* Main Headline */}
            <div className="flex flex-col gap-3">
              <h2 className="text-xs sm:text-sm font-mono tracking-widest text-slate-500 dark:text-zinc-400 uppercase flex items-center gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-semibold">{"//"}</span>
                <span>{PORTFOLIO_DATA.personal.name} — {PORTFOLIO_DATA.personal.role}</span>
              </h2>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                I BUILD SYSTEMS <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 dark:from-blue-400 dark:via-cyan-300 dark:to-emerald-400">
                  THAT DON&apos;T FALL APART.
                </span>
              </h1>
            </div>

            {/* Subtitle / Narrative */}
            <p className="text-base sm:text-lg text-slate-700 dark:text-zinc-200 max-w-2xl font-normal leading-relaxed">
              {PORTFOLIO_DATA.personal.subheadline}
            </p>

            {/* Core Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-blue-400 dark:hover:border-blue-500/40 transition-colors shadow-sm dark:shadow-md backdrop-blur-md">
                <Database className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Sub-Second Ledgers</span>
                  <span className="text-xs text-slate-500 dark:text-zinc-300 font-mono mt-0.5">1M+ rows in 1.1s</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-emerald-500 dark:hover:border-emerald-500/40 transition-colors shadow-sm dark:shadow-md backdrop-blur-md">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Zero Race Conditions</span>
                  <span className="text-xs text-slate-500 dark:text-zinc-300 font-mono mt-0.5">Pessimistic DB Locks</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-cyan-500 dark:hover:border-cyan-500/40 transition-colors shadow-sm dark:shadow-md backdrop-blur-md">
                <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400 mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">12+ Modular ERP</span>
                  <span className="text-xs text-slate-500 dark:text-zinc-300 font-mono mt-0.5">70+ Live Enterprises</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#impact"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm shadow-xl shadow-blue-600/30 transition-all group"
              >
                <span>Inspect System Impact</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#terminal"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white font-mono text-sm border border-slate-200 dark:border-white/[0.1] shadow-sm transition-all"
              >
                <Terminal className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>$ sakib --cli</span>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.cvUrl}
                download="Sadman_Sakib_Radh_Full_Stack_CV.pdf"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white text-sm font-mono border border-slate-200 dark:border-white/[0.08] shadow-sm transition-all"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Resume (PDF)</span>
              </a>
            </div>

            {/* Key Tech Stack Chips */}
            <div className="flex items-center gap-2 pt-2 text-xs font-mono text-slate-500 dark:text-zinc-400 flex-wrap">
              <span className="text-slate-500 dark:text-zinc-400">STACK:</span>
              {["Laravel 12", "Vue.js", "React 19", "Next.js", "PostgreSQL", "Redis", "Docker", "Problem Solving"].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-white/[0.06] text-slate-700 dark:text-zinc-300 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive HUD Telemetry Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <PortraitFrame />
          </div>
        </div>
      </div>
    </section>
  );
}
