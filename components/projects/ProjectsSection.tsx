"use client";

import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import { PORTFOLIO_DATA, ProjectItem } from "@/data/portfolioData";
import { Github, FolderGit2 } from "lucide-react";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<string>("all");

  const filteredProjects =
    filter === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) =>
          filter === "enterprise"
            ? p.category.includes("Enterprise") || p.category.includes("Systems")
            : p.category.includes("Modern") || p.category.includes("Application")
        );

  return (
    <section id="projects" className="relative py-24 bg-slate-50 dark:bg-[#05060b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-700 dark:text-cyan-400 tracking-wider uppercase mb-1">
              <FolderGit2 className="w-4 h-4" />
              <span>PRODUCTION & OPEN SOURCE CODE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Systems & Applications
            </h2>
            <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-2xl mt-2">
              From enterprise multi-tenant ERP engines to concurrency-safe warehouse stock systems and social web architectures.
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center bg-white dark:bg-zinc-950 p-1 rounded-xl border border-slate-200 dark:border-white/[0.08] w-fit shadow-sm">
            <button
              onClick={() => setFilter("all")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                filter === "all"
                  ? "bg-blue-600 text-white shadow"
                  : "text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-50 dark:hover:bg-transparent"
              }`}
            >
              All Systems
            </button>
            <button
              onClick={() => setFilter("enterprise")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                filter === "enterprise"
                  ? "bg-blue-600 text-white shadow"
                  : "text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-50 dark:hover:bg-transparent"
              }`}
            >
              Enterprise & ERP
            </button>
            <button
              onClick={() => setFilter("web")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                filter === "web"
                  ? "bg-blue-600 text-white shadow"
                  : "text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-50 dark:hover:bg-transparent"
              }`}
            >
              Web Platforms
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project: ProjectItem) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* GitHub Footnote */}
        <div className="mt-12 text-center">
          <a
            href={PORTFOLIO_DATA.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-zinc-900/80 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.08] text-xs font-mono shadow-sm transition-all"
          >
            <Github className="w-4 h-4 text-slate-500 dark:text-zinc-400" />
            <span>EXPLORE MORE REPOSITORIES ON GITHUB (@Sakib-Radh)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
