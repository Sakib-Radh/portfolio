"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, ExperienceItem } from "@/data/portfolioData";
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function JourneyTimeline() {
  const [selectedExp, setSelectedExp] = useState<number>(0);
  const currentExp = PORTFOLIO_DATA.experiences[selectedExp];

  return (
    <section id="journey" className="relative py-20 bg-slate-50 dark:bg-[#070910]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 tracking-wider uppercase mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400" />
            <span>ENGINEERING TRAJECTORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            The Journey from RUET to Enterprise Scale
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-2xl mt-2">
            A progression grounded in rigorous computer science foundations, advancing through high-volume production engineering and mission-critical ERP systems.
          </p>
        </div>

        {/* Timeline Navigation Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {PORTFOLIO_DATA.experiences.map((exp: ExperienceItem, idx: number) => {
            const isSelected = selectedExp === idx;
            const isEducation = exp.company.includes("RUET");

            return (
              <button
                key={exp.company}
                onClick={() => setSelectedExp(idx)}
                className={`text-left p-5 rounded-2xl transition-all duration-300 relative border shadow-sm dark:shadow-md ${
                  isSelected
                    ? "bg-white dark:bg-slate-900 border-blue-400 dark:border-blue-500/80 shadow-md shadow-blue-500/10 dark:shadow-xl dark:shadow-blue-500/20 ring-1 ring-blue-400/50 dark:ring-blue-500/50"
                    : "bg-white/60 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-850 border-slate-200 dark:border-white/[0.12] hover:border-blue-300 dark:hover:border-white/[0.22]"
                }`}
              >
                {/* Status Indicator */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={`p-2 rounded-lg ${
                        isEducation
                          ? "bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20"
                          : "bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20"
                      }`}
                    >
                      {isEducation ? (
                        <GraduationCap className="w-4 h-4" />
                      ) : (
                        <Briefcase className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">{exp.period}</span>
                  </div>

                  {exp.badge && (
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                        isSelected
                          ? "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/40"
                          : "bg-slate-100 dark:bg-white/[0.04] text-slate-500 dark:text-zinc-400 border-slate-200 dark:border-white/[0.08]"
                      }`}
                    >
                      {exp.badge}
                    </span>
                  )}
                </div>

                <div className="text-base font-bold text-slate-900 dark:text-white tracking-tight">{exp.role}</div>
                <div className="text-xs font-mono text-slate-500 dark:text-zinc-400 mt-1 flex items-center gap-1.5">
                  <span>{exp.company}</span>
                  <span className="text-slate-300 dark:text-zinc-600">•</span>
                  <span>{exp.location}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Experience Detail Panel */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] shadow-lg dark:shadow-2xl relative overflow-hidden backdrop-blur-xl">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100/50 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/[0.1]">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 mb-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{currentExp.period}</span>
                <span className="text-slate-300 dark:text-zinc-600">|</span>
                <MapPin className="w-3.5 h-3.5" />
                <span>{currentExp.location}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {currentExp.role}
              </h3>
              <div className="text-sm font-mono text-cyan-700 dark:text-cyan-300 font-semibold mt-1">
                @ {currentExp.company}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
              {currentExp.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-white/[0.1] text-xs font-mono text-slate-700 dark:text-zinc-200 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Narrative Overview */}
          <div className="py-5">
            <p className="text-sm sm:text-base text-slate-700 dark:text-zinc-100 leading-relaxed font-normal">
              {currentExp.description}
            </p>
          </div>

          {/* Key Achievements List */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono tracking-wider text-cyan-700 dark:text-cyan-400 uppercase font-semibold">
              {"// KEY ACHIEVEMENTS & PRODUCTION CONTRIBUTIONS"}
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {currentExp.achievements.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-white/[0.1] text-sm text-slate-700 dark:text-zinc-200 hover:border-slate-300 dark:hover:border-white/[0.2] transition-all shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
