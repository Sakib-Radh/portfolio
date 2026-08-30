"use client";

import React, { useState, useRef, useEffect } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Terminal as TerminalIcon } from "lucide-react";

interface TerminalLine {
  id: string;
  type: "input" | "output" | "system" | "error";
  text: string | React.ReactNode;
}

export default function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: "init-1",
      type: "system",
      text: "Sakib Radh Systems Shell v2.5.0-release (x86_64-pc-linux-gnu)",
    },
    {
      id: "init-2",
      type: "system",
      text: "Type 'help' to view available system telemetry commands.",
    },
  ]);

  const idCounter = useRef(10);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Use a parent container ref instead of scrollIntoView to avoid page jumps\n    const container = terminalEndRef.current?.parentElement;\n    if (container) {\n      container.scrollTop = container.scrollHeight;\n    }
  }, [lines]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    // Add to history
    setHistory((prev) => [...prev, cmdStr]);
    setHistoryIndex(-1);

    idCounter.current += 1;
    const inputId = `in-${idCounter.current}`;

    // Add input echo
    const newLines: TerminalLine[] = [
      ...lines,
      {
        id: inputId,
        type: "input",
        text: `sakib@radh-prod:~$ ${cmdStr}`,
      },
    ];

    idCounter.current += 1;
    const outId = `out-${idCounter.current}`;

    switch (trimmed) {
      case "help":
        newLines.push({
          id: outId,
          type: "output",
          text: (
            <div className="space-y-1 my-1">
              <div className="text-zinc-400 font-bold">AVAILABLE COMMANDS:</div>
              {PORTFOLIO_DATA.terminalCommands.map((c) => (
                <div key={c.cmd} className="grid grid-cols-12 gap-2 text-xs">
                  <span className="col-span-3 text-cyan-400 font-bold">{c.cmd}</span>
                  <span className="col-span-9 text-zinc-300">{c.desc}</span>
                </div>
              ))}
            </div>
          ),
        });
        break;

      case "whoami":
        newLines.push({
          id: outId,
          type: "output",
          text: (
            <div className="space-y-1.5 my-1 text-zinc-300 text-xs">
              <div className="text-emerald-400 font-bold">
                {PORTFOLIO_DATA.personal.name} — {PORTFOLIO_DATA.personal.role}
              </div>
              <div>{PORTFOLIO_DATA.personal.subheadline}</div>
              <div className="text-zinc-400">
                Education: B.Sc. CSE, Rajshahi University of Engineering & Technology (RUET &apos;21)
              </div>
              <div className="text-cyan-400">Location: {PORTFOLIO_DATA.personal.location}</div>
            </div>
          ),
        });
        break;

      case "skills":
        newLines.push({
          id: outId,
          type: "output",
          text: (
            <div className="space-y-2 my-1 text-xs">
              {PORTFOLIO_DATA.skillCategories.map((c) => (
                <div key={c.category}>
                  <div className="text-purple-400 font-bold">{c.category}:</div>
                  <div className="text-zinc-300">
                    {c.skills.map((s) => `${s.name} (${s.level})`).join(" • ")}
                  </div>
                </div>
              ))}
            </div>
          ),
        });
        break;

      case "projects":
        newLines.push({
          id: outId,
          type: "output",
          text: (
            <div className="space-y-2 my-1 text-xs">
              {PORTFOLIO_DATA.projects.map((p) => (
                <div key={p.id} className="border-l-2 border-blue-500 pl-2">
                  <div className="text-white font-bold">{p.title}</div>
                  <div className="text-zinc-400">{p.description}</div>
                  <div className="text-cyan-400 font-mono text-[11px] mt-0.5">
                    Stack: {p.tags.join(", ")}
                  </div>
                </div>
              ))}
            </div>
          ),
        });
        break;

      case "experience":
        newLines.push({
          id: outId,
          type: "output",
          text: (
            <div className="space-y-2 my-1 text-xs">
              {PORTFOLIO_DATA.experiences.map((exp) => (
                <div key={exp.company} className="border-l-2 border-emerald-500 pl-2">
                  <div className="text-emerald-400 font-bold">
                    {exp.role} @ {exp.company} ({exp.period})
                  </div>
                  <div className="text-zinc-300">{exp.description}</div>
                </div>
              ))}
            </div>
          ),
        });
        break;

      case "stats":
        newLines.push({
          id: outId,
          type: "output",
          text: (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-1 text-xs">
              {PORTFOLIO_DATA.metrics.map((m) => (
                <div key={m.id} className="p-2 rounded bg-white/[0.04] border border-white/[0.06]">
                  <div className="text-cyan-300 font-bold font-mono">{m.value}</div>
                  <div className="text-zinc-400 text-[11px]">{m.label}</div>
                </div>
              ))}
            </div>
          ),
        });
        break;

      case "benchmark":
        newLines.push({
          id: outId,
          type: "output",
          text: (
            <div className="p-2 rounded bg-black/60 font-mono text-xs text-zinc-300 space-y-1">
              <div className="text-zinc-400">$ EXPLAIN ANALYZE SELECT * FROM ledger_lines;</div>
              <div className="text-rose-400">
                [BEFORE] Unindexed Seq Scan: 48,600 ms (CPU: 89%, Disk Spill: 210MB)
              </div>
              <div className="text-emerald-400 font-bold">
                [AFTER] Summary Table + Redis: 1,120 ms (CPU: 14%, Cache Hit: 99.4%)
              </div>
              <div className="text-cyan-300">==&gt; Performance Improvement: ~44× Speedup</div>
            </div>
          ),
        });
        break;

      case "contact":
        newLines.push({
          id: outId,
          type: "output",
          text: (
            <div className="space-y-1 my-1 text-xs font-mono text-zinc-300">
              <div>Email: <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="text-blue-400 underline">{PORTFOLIO_DATA.personal.email}</a></div>
              <div>Phone: <span className="text-emerald-400">{PORTFOLIO_DATA.personal.phone}</span></div>
              <div>GitHub: <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noreferrer" className="text-purple-400 underline">{PORTFOLIO_DATA.personal.github}</a></div>
              <div>LinkedIn: <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="text-blue-400 underline">{PORTFOLIO_DATA.personal.linkedin}</a></div>
            </div>
          ),
        });
        break;

      case "clear":
        setLines([]);
        setInput("");
        return;

      default:
        newLines.push({
          id: outId,
          type: "error",
          text: `Command not recognized: '${trimmed}'. Type 'help' for available options.`,
        });
        break;
    }

    setLines(newLines);
    setInput("");

    // Redirect to section if applicable
    setTimeout(() => {
      let targetId = null;
      if (trimmed === 'skills') targetId = 'skills';
      else if (trimmed === 'projects') targetId = 'projects';
      else if (trimmed === 'contact') targetId = 'contact';
      else if (trimmed === 'whoami') targetId = 'about';
      else if (trimmed === 'experience') targetId = 'journey';
      else if (trimmed === 'stats') targetId = 'metrics';
      else if (trimmed === 'benchmark') targetId = 'impact';
      
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 500); // slight delay so they can see output first

  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIndex + 1 < history.length ? historyIndex + 1 : historyIndex;
      setHistoryIndex(nextIdx);
      setInput(history[history.length - 1 - nextIdx] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx] || "");
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <section id="terminal" className="relative py-24 bg-slate-50 dark:bg-[#05060a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-8 text-center items-center">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-700 dark:text-cyan-400 tracking-wider uppercase mb-1">
            <TerminalIcon className="w-4 h-4" />
            <span>INTERACTIVE SHELL INTERFACE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Terminal Access
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-lg mt-2">
            Direct CLI emulation with system telemetry, career records, and live performance metrics.
          </p>

          {/* Quick command buttons for mobile / convenience */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {["help", "whoami", "benchmark", "stats", "skills", "projects", "contact"].map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/[0.08] text-[11px] font-mono text-zinc-300 hover:text-white transition-all cursor-pointer"
              >
                ${cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Terminal Window */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="rounded-2xl bg-zinc-950/95 border border-white/[0.12] shadow-2xl overflow-hidden font-mono text-xs backdrop-blur-xl cursor-text"
        >
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/90 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 text-xs text-zinc-400 font-semibold">
                sakib@radh-workstation:~ (bash)
              </span>
            </div>
            <div className="text-[10px] text-zinc-400 font-mono hidden sm:block">
              UTF-8 // TELEMETRY: READY
            </div>
          </div>

          {/* Terminal Output Area */}
          <div className="p-4 sm:p-6 min-h-[300px] max-h-[480px] overflow-y-auto space-y-2">
            {lines.map((line) => (
              <div key={line.id} className="leading-relaxed">
                {line.type === "system" && (
                  <div className="text-zinc-400 italic">{line.text}</div>
                )}
                {line.type === "input" && (
                  <div className="text-cyan-400 font-bold">{line.text}</div>
                )}
                {line.type === "output" && (
                  <div className="text-zinc-200">{line.text}</div>
                )}
                {line.type === "error" && (
                  <div className="text-rose-400">{line.text}</div>
                )}
              </div>
            ))}

            {/* Live Input Line */}
            <div className="flex items-center gap-2 pt-1 text-cyan-400">
              <span className="font-bold shrink-0">sakib@radh-prod:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none border-none p-0"
                placeholder="type a command (e.g. 'help', 'stats')..."
                autoComplete="off"
                spellCheck={false}
              />
            </div>
            <div ref={terminalEndRef} />
          </div>
        </div>
      </div>
    </section>
  );
}

