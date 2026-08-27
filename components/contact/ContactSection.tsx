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
    <section id="contact" className="relative py-24 bg-[#05060b] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col mb-12 text-center items-center">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 tracking-wider uppercase mb-1">
            <Sparkles className="w-4 h-4" />
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let&apos;s Build Resilient Systems Together
          </h2>
          <p className="text-sm text-zinc-400 max-w-lg mt-2">
            Available for Senior Full-Stack, Lead Backend, and Enterprise ERP engineering roles worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card with Copy button */}
            <div className="p-5 rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-white/[0.16] transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">DIRECT EMAIL</div>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                      className="text-sm font-bold text-white hover:text-blue-400 transition-colors font-mono"
                    >
                      {PORTFOLIO_DATA.personal.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-zinc-900 border border-white/[0.08] text-zinc-300 hover:text-white transition-all cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-white/[0.16] transition-all">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-zinc-400 uppercase">PHONE / WHATSAPP</div>
                  <a
                    href={`tel:${PORTFOLIO_DATA.personal.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-bold text-white hover:text-emerald-400 transition-colors font-mono"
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
                className="p-4 rounded-xl bg-zinc-950/80 border border-white/[0.08] hover:border-white/[0.2] transition-all flex items-center gap-3 group"
              >
                <Github className="w-5 h-5 text-zinc-400 group-hover:text-white" />
                <div>
                  <div className="text-[10px] font-mono text-zinc-400">GITHUB</div>
                  <div className="text-xs font-bold text-white font-mono">@Sakib-Radh</div>
                </div>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-zinc-950/80 border border-white/[0.08] hover:border-white/[0.2] transition-all flex items-center gap-3 group"
              >
                <Linkedin className="w-5 h-5 text-blue-400 group-hover:text-blue-300" />
                <div>
                  <div className="text-[10px] font-mono text-zinc-400">LINKEDIN</div>
                  <div className="text-xs font-bold text-white font-mono">/in/sadmansakibradh</div>
                </div>
              </a>
            </div>

            {/* Location & Timezone Telemetry */}
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/[0.06] text-xs font-mono text-zinc-400 space-y-1.5">
              <div className="flex items-center gap-2 text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{PORTFOLIO_DATA.personal.location}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400">
                <Clock className="w-3.5 h-3.5" />
                <span>Timezone: Bangladesh Standard Time (UTC+6)</span>
              </div>
            </div>

            {/* Download Full CV Button */}
            <a
              href={PORTFOLIO_DATA.personal.cvUrl}
              download="Sadman_Sakib_Radh_Full_Stack_CV.pdf"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs font-semibold border border-white/[0.1] shadow-lg transition-all"
            >
              <Download className="w-4 h-4 text-blue-400" />
              <span>DOWNLOAD PRODUCTION CV (PDF)</span>
            </a>
          </div>

          {/* Right Column: Direct Message Launcher */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-zinc-950 border border-white/[0.1] shadow-2xl backdrop-blur-xl">
            <div className="pb-4 mb-5 border-b border-white/[0.08]">
              <h3 className="text-lg font-bold text-white tracking-tight">Direct Message Dispatcher</h3>
              <p className="text-xs text-zinc-400 font-mono mt-1">
                Composes a pre-populated email directly to {PORTFOLIO_DATA.personal.email}.
              </p>
            </div>

            <form onSubmit={handleSendEmail} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-zinc-400 uppercase text-[10px] mb-1.5">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Senior Full-Stack Engineer Role / Technical Consultation"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-zinc-400 uppercase text-[10px] mb-1.5">
                  Message Body
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Sakib, I came across your portfolio and wanted to discuss a production opportunity..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 transition-colors font-sans text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>LAUNCH IN DEFAULT EMAIL CLIENT</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

