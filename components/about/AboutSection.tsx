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
      icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
    },
    {
      title: "Measure Execution Plans Before Caching",
      description:
        "Caching a bad query only masks structural flaws. I analyze EXPLAIN ANALYZE execution trees, implement composite indexes, and design precomputed summary tables first.",
      icon: <Database className="w-4 h-4 text-blue-400" />,
    },
    {
      title: "Decouple Request Threads Asynchronously",
      description:
        "Web servers should deliver snappy HTTP responses. Ledger recalculations, email dispatches, and third-party syncs belong in supervised background worker queues.",
      icon: <Layers className="w-4 h-4 text-purple-400" />,
    },
    {
      title: "Full Production Lifecycle Ownership",
      description:
        "From normalized PostgreSQL schemas and Laravel domain services to Nginx reverse proxies, Linux systemd services, and Docker container stacks.",
      icon: <Terminal className="w-4 h-4 text-cyan-400" />,
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#070912] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 tracking-wider uppercase mb-1">
                <Sparkles className="w-4 h-4" />
                <span>ENGINEERING PHILOSOPHY & ETHOS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Architecting for Durability, Not Just Delivery
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              I am <span className="text-white font-semibold">{PORTFOLIO_DATA.personal.name}</span>, a Full-Stack Software Engineer with over 5 years of production experience based in Dhaka, Bangladesh. I graduated with a B.Sc. in Computer Science & Engineering from{" "}
              <span className="text-cyan-400 font-mono">Rajshahi University of Engineering & Technology (RUET)</span> in 2021.
            </p>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Throughout my work leading core architecture at Musketeers Idea Ltd and DreamOnline Ltd, I have specialized in building mission-critical enterprise systems: financial ERPs, hospital patient workflows, high-throughput double-entry accounting ledgers, and resilient payment gateway abstractions.
            </p>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              I believe that software craftsmanship is measured by what happens under extreme stress: when thousands of concurrent webhooks collide, when financial records exceed millions of rows, or when network connections drop mid-transaction. My systems are designed from day one to handle those edge cases gracefully.
            </p>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/[0.08] flex items-center gap-3">
              <Award className="w-5 h-5 text-amber-400 shrink-0" />
              <div className="text-xs font-mono text-zinc-300">
                B.Sc. in CSE, RUET (2021) • 5+ Years Production Experience • 70+ Enterprise Clients Served
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Principles */}
          <div className="lg:col-span-6 space-y-4">
            {philosophies.map((p, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-zinc-950/80 border border-white/[0.08] hover:border-white/[0.16] transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                    {p.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-tight">{p.title}</h3>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans pl-11">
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

