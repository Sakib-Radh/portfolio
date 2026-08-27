"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/data/navigation";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Menu, X, Download, Terminal, ChevronRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = NAV_ITEMS.map((item) => item.href.replace("#", ""));
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#080c16]/90 backdrop-blur-xl border-b border-white/[0.12] shadow-2xl shadow-black/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand / Logo */}
          <Link
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600/30 via-cyan-500/20 to-emerald-500/10 border border-blue-500/40 flex items-center justify-center font-mono text-sm font-bold text-white group-hover:border-blue-400 transition-all shadow-sm">
              <span className="text-blue-400 group-hover:text-cyan-300 transition-colors">SR</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold tracking-wider text-white">
                  SAKIB RADH
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  v2.5
                </span>
              </div>
              <span className="text-xs font-mono text-zinc-300 tracking-tight font-medium">
                FULL-STACK & ERP ARCHITECT
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-full border border-white/[0.12] backdrop-blur-md shadow-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? "text-white bg-white/[0.15] shadow-sm font-semibold"
                      : "text-zinc-300 hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {item.badge === "CLI" && <Terminal className="w-3 h-3 text-cyan-400" />}
                    {item.name}
                    {item.badge && item.badge !== "CLI" && (
                      <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        {item.badge}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={PORTFOLIO_DATA.personal.cvUrl}
              download="Sadman_Sakib_Radh_Full_Stack_CV.pdf"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-900/90 text-zinc-200 border border-white/[0.1] hover:border-blue-500/50 hover:bg-blue-600/10 hover:text-white transition-all shadow-sm group"
            >
              <Download className="w-3.5 h-3.5 text-blue-400 group-hover:translate-y-0.5 transition-transform" />
              <span>DOWNLOAD CV</span>
            </a>
            <a
              href="#contact"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25 transition-all"
            >
              <span>Get in Touch</span>
              <ChevronRight className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={PORTFOLIO_DATA.personal.cvUrl}
              download="Sadman_Sakib_Radh_Full_Stack_CV.pdf"
              aria-label="Download CV"
              className="p-2 rounded-lg bg-zinc-900 border border-white/[0.08] text-blue-400"
            >
              <Download className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-white/[0.08] text-zinc-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-[#05060a]/95 backdrop-blur-2xl border-b border-white/[0.1] p-6 shadow-2xl transition-all">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/[0.05] transition-all"
              >
                <span className="flex items-center gap-2">
                  {item.badge === "CLI" && <Terminal className="w-4 h-4 text-cyan-400" />}
                  {item.name}
                </span>
                {item.badge && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-white/[0.08] flex flex-col gap-2.5">
              <a
                href={PORTFOLIO_DATA.personal.cvUrl}
                download
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-mono font-medium bg-zinc-900 text-white border border-white/[0.15]"
              >
                <Download className="w-4 h-4 text-blue-400" />
                <span>DOWNLOAD CV (PDF)</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-medium bg-blue-600 text-white font-semibold"
              >
                <span>Initiate Contact</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

