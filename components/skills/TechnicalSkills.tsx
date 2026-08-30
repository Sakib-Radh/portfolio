"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, SkillCategory } from "@/data/portfolioData";
import { Cpu, Server, Database, Code2, Brain } from "lucide-react";

export default function TechnicalSkills() {
  const [selectedCategory, setSelectedCategory] = useState<number>(0);

  const getCategoryIcon = (category: string) => {
    if (category.includes("Backend")) return <Server className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
    if (category.includes("Database")) return <Database className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
    if (category.includes("Frontend")) return <Code2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
    if (category.includes("Problem") || category.includes("CS")) return <Brain className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
    return <Cpu className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
  };

  return (
    <section id="skills" className="relative py-24 bg-slate-100 dark:bg-[#070912] border-t border-slate-200 dark:border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-xs font-mono text-purple-600 dark:text-purple-400 tracking-wider uppercase mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400" />
            <span>CAPABILITIES & ARSENAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical Competence & Production Tooling
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-2xl mt-2">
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
                className={`p-4 rounded-xl text-left transition-all border flex items-center gap-3 shadow-sm ${
                  isSelected
                    ? "bg-white dark:bg-slate-900 border-purple-400 dark:border-purple-500/80 shadow-md shadow-purple-500/10 dark:shadow-lg dark:shadow-purple-500/20 ring-1 ring-purple-400/50 dark:ring-purple-500/50"
                    : "bg-white/70 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-850 border-slate-200 dark:border-white/[0.12] hover:border-slate-300 dark:hover:border-white/[0.22]"
                }`}
              >
                <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08]">
                  {getCategoryIcon(cat.category)}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{cat.category}</div>
                  <div className="text-xs font-mono text-slate-500 dark:text-zinc-300 mt-0.5">
                    {cat.skills.length} technologies
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Category Content */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] shadow-lg dark:shadow-2xl backdrop-blur-xl">
          <div className="mb-6 pb-4 border-b border-slate-200 dark:border-white/[0.1]">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {PORTFOLIO_DATA.skillCategories[selectedCategory].category}
            </h3>
            <p className="text-sm text-slate-600 dark:text-zinc-300 font-sans mt-1">
              {PORTFOLIO_DATA.skillCategories[selectedCategory].description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PORTFOLIO_DATA.skillCategories[selectedCategory].skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4.5 rounded-xl bg-slate-50 dark:bg-slate-950/85 border border-slate-200 dark:border-white/[0.1] hover:border-blue-400 dark:hover:border-blue-400/40 transition-all flex flex-col justify-between shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">{skill.name}</span>
                  <span
                    className={`text-xs font-mono px-2.5 py-0.5 rounded-full border font-medium ${
                      skill.level === "Expert"
                        ? "bg-purple-100 dark:bg-purple-500/25 text-purple-700 dark:text-purple-200 border-purple-200 dark:border-purple-500/40"
                        : "bg-blue-100 dark:bg-blue-500/25 text-blue-700 dark:text-blue-200 border-blue-200 dark:border-blue-500/40"
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>

                <div className="mt-3">
                  <div className="text-xs sm:text-sm text-slate-700 dark:text-zinc-200 leading-relaxed font-sans">
                    {skill.context}
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-zinc-300 mt-3 pt-2 border-t border-slate-200 dark:border-white/[0.06] flex items-center justify-between">
                    <span className="text-slate-400 dark:text-zinc-400 uppercase text-[11px]">Production Experience</span>
                    <span className="text-cyan-600 dark:text-cyan-300 font-bold">{skill.years}</span>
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
