"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-slate-50 dark:bg-[#040508] border-t border-slate-200 dark:border-white/[0.08] py-12 text-slate-500 dark:text-zinc-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-200 dark:border-white/[0.06]">
          {/* Brand & Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-500/20 border border-blue-200 dark:border-blue-500/30 flex items-center justify-center font-bold text-blue-700 dark:text-white text-xs">
                SR
              </div>
              <span className="font-bold text-slate-900 dark:text-white tracking-wider text-sm">
                SADMAN SAKIB RADH
              </span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1">
              Full-Stack Software Engineer • Enterprise ERP & High-Throughput Systems
            </div>
          </div>

          {/* Socials & Top Action */}
          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              aria-label="Email Contact"
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/[0.08] text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-cyan-300 hover:bg-slate-50 transition-colors cursor-pointer ml-2"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-slate-500 dark:text-zinc-400">
          <div>
            © {new Date().getFullYear()} Sadman Sakib Radh. All rights reserved. B.Sc. CSE (RUET &apos;21).
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
            <span className="text-emerald-700 dark:text-emerald-400">ALL SYSTEMS NOMINAL</span>
            <span className="text-slate-300 dark:text-zinc-700">|</span>
            <span>NEXT.JS 16 • REACT 19 • TAILWIND V4</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
