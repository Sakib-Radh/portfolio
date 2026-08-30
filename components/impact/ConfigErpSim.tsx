"use client";

import React, { useState } from "react";
import { LayoutGrid, Package, HeartPulse, Building } from "lucide-react";

type VerticalType = "hospital" | "wholesale" | "manufacturing";

export default function ConfigErpSim() {
  const [activeVertical, setActiveVertical] = useState<VerticalType>("hospital");

  const verticalConfigs = {
    hospital: {
      name: "Healthcare & Hospital ERP",
      icon: <HeartPulse className="w-4 h-4 text-rose-400" />,
      cards: [
        { title: "ICU Bed Occupancy", value: "88.4%", type: "Target Gauge", status: "Critical Attention", color: "text-amber-400" },
        { title: "Emergency Admissions (24h)", value: "142 Patients", type: "Velocity Meter", status: "+12% vs avg", color: "text-rose-400" },
        { title: "Pharmacy Formulary Value", value: "$412,850", type: "Balance Summary", status: "Depleted: 4 SKUs", color: "text-emerald-400" },
        { title: "Doctor Duty Rotation", value: "48 On-Shift", type: "Roster Matrix", status: "100% Shift Coverage", color: "text-cyan-400" },
      ],
      jsonConfig: `{
  "tenant_id": "hosp_central_42",
  "vertical": "HEALTHCARE",
  "layout_grid": "4-col-responsive",
  "cards": [
    { "type": "TARGET_GAUGE", "metric": "bed_occupancy_ratio", "refresh_sec": 30 },
    { "type": "VELOCITY_METER", "metric": "er_admissions_hourly", "alert_threshold": 120 },
    { "type": "BALANCE_SUMMARY", "metric": "pharmacy_valuation", "currency": "USD" },
    { "type": "ROSTER_MATRIX", "metric": "physician_coverage", "auto_shift_sync": true }
  ]
}`,
    },
    wholesale: {
      name: "Wholesale & Supply Chain",
      icon: <Package className="w-4 h-4 text-amber-400" />,
      cards: [
        { title: "Outstanding Receivables", value: "$1,894,200", type: "Aging Ledger", status: "Overdue: $140k", color: "text-rose-400" },
        { title: "Inventory Turnover Index", value: "6.8× / Year", type: "Efficiency Gauge", status: "Top 5% sector", color: "text-emerald-400" },
        { title: "Critical Low Stock SKUs", value: "14 Items", type: "Threshold Alert", status: "PO Auto-generated", color: "text-amber-400" },
        { title: "Outbound Freight Dispatch", value: "28 Trucks", type: "Logistics Pipeline", status: "98% on-time", color: "text-cyan-400" },
      ],
      jsonConfig: `{
  "tenant_id": "distrib_logistics_09",
  "vertical": "WHOLESALE",
  "layout_grid": "4-col-responsive",
  "cards": [
    { "type": "AGING_LEDGER", "metric": "ar_receivables_total", "aging_buckets": [30, 60, 90] },
    { "type": "EFFICIENCY_GAUGE", "metric": "sku_turnover_rate", "benchmark": 5.5 },
    { "type": "THRESHOLD_ALERT", "metric": "safety_stock_violations", "action": "trigger_po" },
    { "type": "LOGISTICS_PIPELINE", "metric": "active_shipments", "gps_tracking": true }
  ]
}`,
    },
    manufacturing: {
      name: "Manufacturing & General Accounts",
      icon: <Building className="w-4 h-4 text-cyan-400" />,
      cards: [
        { title: "Operating Cash Flow", value: "+$640,120", type: "Cash Flow Bar", status: "Surplus: +18.4%", color: "text-emerald-400" },
        { title: "P&L Net Margin", value: "24.2%", type: "Margin Trend", status: "Consistent Q3 target", color: "text-blue-400" },
        { title: "Work in Progress (WIP)", value: "$912,000", type: "Cost Ledger", status: "Batch #48 Active", color: "text-purple-400" },
        { title: "Fiscal Period Close Status", value: "98.5% Reconciled", type: "Audit Progress", status: "Ready for Tax Audit", color: "text-emerald-400" },
      ],
      jsonConfig: `{
  "tenant_id": "apex_mfg_corp_18",
  "vertical": "MANUFACTURING",
  "layout_grid": "4-col-responsive",
  "cards": [
    { "type": "CASH_FLOW_BAR", "metric": "operating_cash_flow", "comparison": "prior_quarter" },
    { "type": "MARGIN_TREND", "metric": "ebitda_margin", "target": 0.22 },
    { "type": "COST_LEDGER", "metric": "wip_inventory_cost", "subledger_link": true },
    { "type": "AUDIT_PROGRESS", "metric": "ledger_reconciliation_progress", "threshold": 0.95 }
  ]
}`,
    },
  };

  const current = verticalConfigs[activeVertical];

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-950/90 border border-slate-200 dark:border-white/[0.1] shadow-lg dark:shadow-2xl backdrop-blur-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-1">
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>CASE STUDY 03 // METADATA-DRIVEN ENTERPRISE ARCHITECTURE</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Config-Driven ERP: 16 Card Types in Single Codebase
          </h3>
          <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
            New client onboarding takes 5 minutes via database configuration with zero frontend deployments.
          </p>
        </div>

        {/* Vertical Switcher */}
        <div className="flex items-center bg-slate-50 dark:bg-zinc-900 p-1 rounded-xl border border-slate-200 dark:border-white/[0.08] gap-1">
          {(["hospital", "wholesale", "manufacturing"] as VerticalType[]).map((type) => (
            <button
              key={type}
              onClick={() => setActiveVertical(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${
                activeVertical === type
                  ? "bg-blue-100 dark:bg-blue-600/30 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-500/40 shadow-sm"
                  : "text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Rendered Live Cards Mockup (Dashboard UI Dark Mode styling in both for developer impact) */}
      <div className="space-y-4 p-5 rounded-xl bg-slate-900 dark:bg-zinc-950 shadow-inner">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
          <span className="flex items-center gap-2">
            {current.icon}
            <span className="font-bold text-white">{current.name}</span>
          </span>
          <span className="text-emerald-400 font-mono">DYNAMICALLY RENDERED</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {current.cards.map((card, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-zinc-900/90 border border-white/[0.06] flex flex-col justify-between"
            >
              <div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase">{card.type}</div>
                <div className="text-xs font-semibold text-zinc-300 mt-0.5">{card.title}</div>
              </div>
              <div className="mt-3">
                <div className={`text-xl font-bold font-mono ${card.color}`}>{card.value}</div>
                <div className="text-[10px] font-mono text-zinc-400 mt-0.5">{card.status}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Database JSON Config Snippet */}
        <div className="p-3.5 rounded-xl bg-black/60 border border-white/[0.04] text-[11px] font-mono text-zinc-400 shadow-inner">
          <div className="text-[10px] text-purple-400 font-semibold mb-1">
            {"// POSTGRESQL TENANT METADATA SCHEMA (NO CODE RE-DEPLOYMENT REQUIRED)"}
          </div>
          <pre className="overflow-x-auto text-zinc-300">
            <code>{current.jsonConfig}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
