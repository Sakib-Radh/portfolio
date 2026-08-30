"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Download,
  Copy,
  Check,
  Send,
  Clock,
  Sparkles,
  MapPin
} from "lucide-react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${encodeURIComponent(
      subject || "Engineering Opportunity / Inquiry"
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-100 dark:bg-[#05060b] border-t border-slate-200 dark:border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col mb-12 text-center items-center">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 tracking-wider uppercase mb-1">
            <Sparkles className="w-4 h-4" />
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let&apos;s Build Resilient Systems Together
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-lg mt-2">
            Available for Senior Full-Stack, Lead Backend, and Enterprise ERP engineering roles worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card with Copy button */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-blue-400 dark:hover:border-blue-400/40 transition-all shadow-sm hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase font-semibold">DIRECT EMAIL</div>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                      className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors font-mono"
                    >
                      {PORTFOLIO_DATA.personal.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/[0.1] text-slate-500 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer shadow-sm"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-emerald-400 dark:hover:border-emerald-400/40 transition-all shadow-sm hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase font-semibold">PHONE / WHATSAPP</div>
                  <a
                    href={`tel:${PORTFOLIO_DATA.personal.phone.replace(/\s+/g, "")}`}
                    className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors font-mono"
                  >
                    {PORTFOLIO_DATA.personal.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Social & Resume Links */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-slate-300 dark:hover:border-white/[0.3] transition-all flex items-center gap-3 group shadow-sm hover:shadow-md"
              >
                <Github className="w-5 h-5 text-slate-500 dark:text-zinc-300 group-hover:text-slate-900 dark:group-hover:text-white" />
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-zinc-400">GITHUB</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-mono">@Sakib-Radh</div>
                </div>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] hover:border-blue-400 dark:hover:border-blue-400/50 transition-all flex items-center gap-3 group shadow-sm hover:shadow-md"
              >
                <Linkedin className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
                <div>
                  <div className="text-xs font-mono text-blue-600 dark:text-blue-400">LINKEDIN</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-mono">/in/sadmansakibradh</div>
                </div>
              </a>
            </div>

            {/* Location & Timezone Telemetry */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/[0.1] text-xs sm:text-sm font-mono text-slate-600 dark:text-zinc-300 space-y-2 shadow-inner dark:shadow-none">
              <div className="flex items-center gap-2 text-slate-800 dark:text-zinc-200">
                <MapPin className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                <span className="font-semibold">{PORTFOLIO_DATA.personal.location}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Clock className="w-4 h-4" />
                <span>Timezone: Bangladesh Standard Time (UTC+6)</span>
              </div>
            </div>

            {/* Download Full CV Button */}
            <a
              href={PORTFOLIO_DATA.personal.cvUrl}
              download="Sadman_Sakib_Radh_Full_Stack_CV.pdf"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs font-semibold border border-slate-200 dark:border-white/[0.15] shadow-sm dark:shadow-lg transition-all"
            >
              <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>DOWNLOAD PRODUCTION CV (PDF)</span>
            </a>
          </div>

          {/* Right Column: Direct Message Launcher */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/[0.14] shadow-lg dark:shadow-2xl backdrop-blur-xl">
            <div className="pb-4 mb-5 border-b border-slate-200 dark:border-white/[0.1]">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Direct Message Dispatcher</h3>
              <p className="text-sm text-slate-600 dark:text-zinc-300 font-sans mt-1">
                Composes a pre-populated email directly to <span className="text-cyan-600 dark:text-cyan-300 font-mono">{PORTFOLIO_DATA.personal.email}</span>.
              </p>
            </div>

            <form onSubmit={handleSendEmail} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-slate-500 dark:text-zinc-300 uppercase text-xs font-semibold mb-1.5">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Senior Full-Stack Engineer Role / Technical Consultation"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-white/[0.14] text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-400 dark:focus:border-blue-400 transition-colors shadow-inner"
                />
              </div>

              <div>
                <label className="block text-slate-500 dark:text-zinc-300 uppercase text-xs font-semibold mb-1.5">
                  Message Body
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Sakib, I came across your portfolio and wanted to discuss a production opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/90 border border-slate-200 dark:border-white/[0.14] text-slate-900 dark:text-white focus:outline-none focus:border-blue-400 dark:focus:border-blue-400 transition-colors font-sans text-sm resize-none shadow-inner"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>LAUNCH IN DEFAULT EMAIL CLIENT</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
