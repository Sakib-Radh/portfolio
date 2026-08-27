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
    <div className="p-6 rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-2xl hover:shadow-blue-500/5 backdrop-blur-xl">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {project.category}
          </span>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-all"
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
                className="p-1.5 rounded-lg text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>
        <div className="text-xs font-mono text-zinc-400 mt-0.5">{project.subtitle}</div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-zinc-300 mt-3 leading-relaxed">
          {project.description}
        </p>

        {/* Key Metrics / Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
          {project.metrics.map((m, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 p-2 rounded-lg bg-zinc-900/60 border border-white/[0.04] text-[11px] font-mono text-zinc-300"
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
              <span className="truncate">{m}</span>
            </div>
          ))}
        </div>

        {/* Expandable Architecture Insights */}
        {expanded && (
          <div className="mt-4 pt-3 border-t border-white/[0.06] space-y-2 animate-fadeIn">
            <span className="text-[10px] font-mono text-blue-400 uppercase">
              {"// ARCHITECTURAL IMPLEMENTATION HIGHLIGHTS"}
            </span>
            {project.architectureHighlights.map((hl, i) => (
              <div key={i} className="text-xs font-mono text-zinc-400 flex items-start gap-2">
                <span className="text-blue-500">$\rightarrow$</span>
                <span>{hl}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer / Tags & Expand Toggle */}
      <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-white/[0.04]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs font-mono pt-1">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer text-[11px]"
          >
            <span>{expanded ? "Hide Architecture" : "View Architecture"}</span>
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 text-[11px]"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-[11px]"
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

