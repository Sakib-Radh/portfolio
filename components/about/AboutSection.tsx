"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ShieldCheck, Database, Layers, Terminal, Sparkles, Award } from "lucide-react";

export default function AboutSection() {
  const philosophies = [
    {
      title: "Pessimistic Isolation Over Optimistic Luck",
      description:
        "When processing real financial transactions and webhook callbacks, optimistic reads fail under concurrency. Pessimistic row-level locks (SELECT FOR UPDATE) ensure ACID certainty.",
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
    },
    {
      title: "Measure Execution Plans Before Caching",
      description:
        "Caching a bad query only masks structural flaws. I analyze EXPLAIN ANALYZE execution trees, implement composite indexes, and design precomputed summary tables first.",
      icon: <Database className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
    },
    {
      title: "Decouple Request Threads Asynchronously",
      description:
        "Web servers should deliver snappy HTTP responses. Ledger recalculations, email dispatches, and third-party syncs belong in supervised background worker queues.",
      icon: <Layers className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
    },
    {
      title: "Full Production Lifecycle Ownership",
      description:
        "From normalized PostgreSQL schemas and Laravel domain services to Nginx reverse proxies, Linux systemd services, and Docker container stacks.",
      icon: <Terminal className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-white dark:bg-[#080c18] border-t border-slate-200 dark:border-white/[0.1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-700 dark:text-cyan-400 tracking-wider uppercase mb-1">
                <Sparkles className="w-4 h-4" />
                <span>ENGINEERING PHILOSOPHY & ETHOS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Architecting for Durability, Not Just Delivery
              </h2>
            </div>

            <p className="text-base text-slate-700 dark:text-zinc-200 leading-relaxed">
              I am <span className="text-slate-900 dark:text-white font-bold">{PORTFOLIO_DATA.personal.name}</span>, a Full-Stack Software Engineer with over 5 years of production experience based in Dhaka, Bangladesh. I graduated with a B.Sc. in Computer Science & Engineering from{" "}
              <span className="text-cyan-700 dark:text-cyan-300 font-mono font-semibold">Rajshahi University of Engineering & Technology (RUET)</span> in 2021.
            </p>

            <p className="text-base text-slate-700 dark:text-zinc-200 leading-relaxed">
              Throughout my work leading core architecture at Musketeers Idea Ltd and DreamOnline Ltd, I have specialized in building mission-critical enterprise systems: financial ERPs, hospital patient workflows, high-throughput double-entry accounting ledgers, and resilient payment gateway abstractions.
            </p>

            <p className="text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
              I believe that software craftsmanship is measured by what happens under extreme stress: when thousands of concurrent webhooks collide, when financial records exceed millions of rows, or when network connections drop mid-transaction. My systems are designed from day one to handle those edge cases gracefully.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] flex items-center gap-3 shadow-sm dark:shadow-md">
              <Award className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0" />
              <div className="text-xs sm:text-sm font-mono text-slate-700 dark:text-zinc-200">
                B.Sc. in CSE, RUET (2021) • 5+ Years Production Experience • 70+ Enterprise Clients Served
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Principles */}
          <div className="lg:col-span-6 space-y-4">
            {philosophies.map((p, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-blue-300 dark:hover:border-blue-400/40 transition-all shadow-sm hover:shadow-md dark:shadow-md"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08]">
                    {p.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">{p.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-200 leading-relaxed font-sans pl-11">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
