"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, SkillCategory } from "@/data/portfolioData";
import { Cpu, Server, Database, Code2, Brain } from "lucide-react";

export default function TechnicalSkills() {
  const [selectedCategory, setSelectedCategory] = useState<number>(0);

  const getCategoryIcon = (category: string) => {
    if (category.includes("Backend")) return <Server className="w-4 h-4 text-blue-400" />;
    if (category.includes("Database")) return <Database className="w-4 h-4 text-purple-400" />;
    if (category.includes("Frontend")) return <Code2 className="w-4 h-4 text-cyan-400" />;
    if (category.includes("Problem") || category.includes("CS")) return <Brain className="w-4 h-4 text-amber-400" />;
    return <Cpu className="w-4 h-4 text-emerald-400" />;
  };

  return (
    <section id="skills" className="relative py-24 bg-[#070912] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-xs font-mono text-purple-400 tracking-wider uppercase mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span>CAPABILITIES & ARSENAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Competence & Production Tooling
          </h2>
          <p className="text-sm text-zinc-400 max-w-2xl mt-2">
            No arbitrary percentage bars. Every skill represents production-hardened experience delivering high-reliability systems under heavy enterprise load.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {PORTFOLIO_DATA.skillCategories.map((cat: SkillCategory, idx: number) => {
            const isSelected = selectedCategory === idx;
            return (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(idx)}
                className={`p-4 rounded-xl text-left transition-all border flex items-center gap-3 ${
                  isSelected
                    ? "bg-zinc-900 border-purple-500/60 shadow-lg shadow-purple-500/10 ring-1 ring-purple-500/40"
                    : "bg-zinc-950/60 hover:bg-zinc-900/60 border-white/[0.08] hover:border-white/[0.15]"
                }`}
              >
                <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                  {getCategoryIcon(cat.category)}
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{cat.category}</div>
                  <div className="text-[10px] font-mono text-zinc-400 mt-0.5">
                    {cat.skills.length} core technologies
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Category Content */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-950 border border-white/[0.08] shadow-2xl backdrop-blur-xl">
          <div className="mb-6 pb-4 border-b border-white/[0.06]">
            <h3 className="text-xl font-bold text-white">
              {PORTFOLIO_DATA.skillCategories[selectedCategory].category}
            </h3>
            <p className="text-xs text-zinc-400 font-mono mt-1">
              {PORTFOLIO_DATA.skillCategories[selectedCategory].description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PORTFOLIO_DATA.skillCategories[selectedCategory].skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-xl bg-zinc-900/70 border border-white/[0.06] hover:border-white/[0.14] transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white tracking-tight">{skill.name}</span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      skill.level === "Expert"
                        ? "bg-purple-500/20 text-purple-300 border-purple-500/30"
                        : "bg-blue-500/20 text-blue-300 border-blue-500/30"
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>

                <div className="mt-3">
                  <div className="text-xs text-zinc-300 font-mono leading-relaxed">
                    {skill.context}
                  </div>
                  <div className="text-[10px] font-mono text-zinc-400 mt-2 flex items-center justify-between">
                    <span>PRODUCTION DURATION</span>
                    <span className="text-cyan-400 font-bold">{skill.years}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

