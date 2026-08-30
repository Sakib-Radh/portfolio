"use client";

import React, { useState } from "react";
import { ProjectItem } from "@/data/portfolioData";
import { Github, ExternalLink, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

interface Props {
  project: ProjectItem;
}

export default function ProjectCard({ project }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-blue-400 dark:hover:border-blue-400/50 transition-all duration-300 flex flex-col justify-between group shadow-md hover:shadow-xl hover:shadow-blue-500/10 dark:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-blue-500/10 backdrop-blur-xl">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30 font-medium">
            {project.category}
          </span>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                className="p-1.5 rounded-lg text-slate-500 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Application Demo"
                className="p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/20 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>
        <div className="text-xs font-mono text-cyan-700 dark:text-cyan-300/90 mt-0.5 font-medium">{project.subtitle}</div>

        {/* Description */}
        <p className="text-sm text-slate-700 dark:text-zinc-100 mt-3 leading-relaxed font-normal">
          {project.description}
        </p>

        {/* Key Metrics / Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
          {project.metrics.map((m, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-white/[0.08] text-xs font-mono text-slate-700 dark:text-zinc-200 shadow-sm"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="truncate">{m}</span>
            </div>
          ))}
        </div>

        {/* Expandable Architecture Insights */}
        {expanded && (
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/[0.1] space-y-2 animate-fadeIn">
            <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase font-semibold">
              {"// ARCHITECTURAL IMPLEMENTATION HIGHLIGHTS"}
            </span>
            {project.architectureHighlights.map((hl, i) => (
              <div key={i} className="text-xs font-mono text-slate-700 dark:text-zinc-200 flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">→</span>
                <span>{hl}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer / Tags & Expand Toggle */}
      <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/[0.06] flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-white/[0.04]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs font-mono pt-1">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer text-[11px]"
          >
            <span>{expanded ? "Hide Architecture" : "View Architecture"}</span>
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-1 text-[11px]"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 text-[11px]"
            >
              <span>Inspect Code</span>
              <Github className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
