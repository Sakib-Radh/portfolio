"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, ArchitectureNode } from "@/data/portfolioData";
import {
  Monitor,
  Shield,
  Server,
  Database,
  Cpu,
  Layers,
  Globe,
  Container,
  CheckCircle2,
  ArrowRight,
  Info
} from "lucide-react";

export default function ArchitectureDiagram() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("db-tier");
  const selectedNode =
    PORTFOLIO_DATA.architectureNodes.find((n) => n.id === selectedNodeId) ||
    PORTFOLIO_DATA.architectureNodes[0];

  const getNodeIcon = (id: string) => {
    switch (id) {
      case "client-tier":
        return <Monitor className="w-4 h-4 text-cyan-400" />;
      case "gateway-tier":
        return <Shield className="w-4 h-4 text-blue-400" />;
      case "app-tier":
        return <Server className="w-4 h-4 text-emerald-400" />;
      case "cache-tier":
        return <Cpu className="w-4 h-4 text-amber-400" />;
      case "worker-tier":
        return <Layers className="w-4 h-4 text-purple-400" />;
      case "db-tier":
        return <Database className="w-4 h-4 text-rose-400" />;
      case "gateways-tier":
        return <Globe className="w-4 h-4 text-emerald-400" />;
      case "infra-tier":
        return <Container className="w-4 h-4 text-blue-400" />;
      default:
        return <Server className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <section id="architecture" className="relative py-24 bg-white dark:bg-[#070912] border-t border-slate-200 dark:border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-2 text-xs font-mono text-blue-700 dark:text-blue-400 tracking-wider uppercase mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            <span>ENTERPRISE TOPOLOGY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Production System Architecture
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-2xl mt-2">
            Click any component in the topology to inspect its internal resilience guarantees, throughput benchmarks, and design rationale.
          </p>
        </div>

        {/* Topology Grid & Inspection Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Topology Nodes Grid (Dark Dashboard Style) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PORTFOLIO_DATA.architectureNodes.map((node: ArchitectureNode) => {
              const isSelected = selectedNodeId === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`text-left p-4 rounded-xl transition-all relative border flex flex-col justify-between ${
                    isSelected
                      ? "bg-zinc-900 border-blue-500/80 shadow-xl shadow-blue-500/15 ring-1 ring-blue-500/40"
                      : "bg-zinc-950/70 hover:bg-zinc-900/60 border-white/[0.08] hover:border-white/[0.18]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                      {getNodeIcon(node.id)}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-zinc-400 border border-white/[0.06]">
                      {node.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white tracking-tight">{node.title}</h3>
                    <div className="text-[11px] font-mono text-cyan-400 mt-0.5 truncate">
                      {node.tech}
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-white/[0.04] flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span>Inspect Layer</span>
                    <ArrowRight className="w-3 h-3 text-blue-400" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Inspector Panel (Dark Dashboard Style) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-zinc-950 border border-white/[0.1] shadow-2xl backdrop-blur-xl sticky top-28">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {getNodeIcon(selectedNode.id)}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                    {selectedNode.category}
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {selectedNode.title}
                  </h3>
                </div>
              </div>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                ACTIVE
              </span>
            </div>

            <div className="space-y-4 py-5 font-mono text-xs">
              {/* Tech Spec */}
              <div className="p-3 rounded-lg bg-zinc-900/80 border border-white/[0.06]">
                <div className="text-[10px] text-zinc-400 uppercase">TECHNOLOGY STACK</div>
                <div className="text-zinc-200 font-semibold mt-0.5">{selectedNode.tech}</div>
              </div>

              {/* Role */}
              <div>
                <div className="text-[10px] text-zinc-400 uppercase">SYSTEM RESPONSIBILITY</div>
                <p className="text-zinc-300 font-sans text-xs mt-1 leading-relaxed">
                  {selectedNode.role}
                </p>
              </div>

              {/* Resilience Guarantee */}
              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20">
                <div className="text-[10px] text-emerald-400 font-bold uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>RESILIENCE & ISOLATION</span>
                </div>
                <p className="text-zinc-300 font-sans text-xs mt-1 leading-relaxed">
                  {selectedNode.resilience}
                </p>
              </div>

              {/* Throughput */}
              <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-500/20">
                <div className="text-[10px] text-blue-400 font-bold uppercase flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  <span>THROUGHPUT / SLA</span>
                </div>
                <p className="text-zinc-300 font-sans text-xs mt-1 leading-relaxed">
                  {selectedNode.throughput}
                </p>
              </div>

              {/* Key Design Rationale */}
              <div>
                <div className="text-[10px] text-zinc-400 uppercase">ARCHITECTURAL RATIONALE</div>
                <p className="text-zinc-400 font-sans text-xs mt-1 leading-relaxed">
                  {selectedNode.keyDesign}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
