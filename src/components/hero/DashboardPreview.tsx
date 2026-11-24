import React, { useState } from "react";
import {
  TrendingUp,
  AlertTriangle,
  Ship,
  Boxes,
  Clock,
  ShieldAlert
} from "lucide-react";

export const DashboardPreview: React.FC = () => {
  const [selectedWeek, setSelectedWeek] = useState<number | null>(7);

  // 13-week illustrative cash forecast data (in £k)
  const forecastWeeks = [
    { week: "W1", cash: 184.5, actual: 184.5, poCashOut: 12.0, minHeadroom: 50 },
    { week: "W2", cash: 172.0, actual: 171.2, poCashOut: 24.5, minHeadroom: 50 },
    { week: "W3", cash: 155.0, actual: 154.0, poCashOut: 32.0, minHeadroom: 50 },
    { week: "W4", cash: 138.0, actual: 139.5, poCashOut: 18.0, minHeadroom: 50 },
    { week: "W5", cash: 115.0, actual: null, poCashOut: 45.0, minHeadroom: 50 },
    { week: "W6", cash: 92.0, actual: null, poCashOut: 38.0, minHeadroom: 50 },
    { week: "W7", cash: 68.4, actual: null, poCashOut: 52.0, minHeadroom: 50 }, // Pinch point warning
    { week: "W8", cash: 88.0, actual: null, poCashOut: 14.0, minHeadroom: 50 },
    { week: "W9", cash: 112.5, actual: null, poCashOut: 20.0, minHeadroom: 50 },
    { week: "W10", cash: 134.0, actual: null, poCashOut: 15.0, minHeadroom: 50 },
    { week: "W11", cash: 152.0, actual: null, poCashOut: 22.0, minHeadroom: 50 },
    { week: "W12", cash: 168.0, actual: null, poCashOut: 18.0, minHeadroom: 50 },
    { week: "W13", cash: 194.0, actual: null, poCashOut: 10.0, minHeadroom: 50 },
  ];

  return (
    <div className="relative mx-auto w-full max-w-6xl rounded-2xl bg-[#0F1D33] border border-slate-700/80 shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Top Banner: Mandatory Preview Label */}
      <div className="bg-slate-900/95 border-b border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="font-semibold tracking-wide text-teal-400 uppercase">
            Illustrative Platform Preview — Simulated Data
          </span>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <span className="hidden sm:inline">Entity: Horizon Trade UK Ltd (Consolidated)</span>
          <span className="inline-flex items-center gap-1 bg-slate-800 px-2 py-0.5 rounded text-slate-300 text-[11px]">
            <Clock className="w-3 h-3 text-blue-400" /> Rolling 13-Week Direct
          </span>
        </div>
      </div>

      {/* Main Dashboard Canvas */}
      <div className="p-4 sm:p-6 lg:p-7 space-y-6 text-slate-200">
        
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Card 1: Available Cash Balance */}
          <div className="bg-[#14243D]/90 p-4 rounded-xl border border-slate-700/60 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Available Cash Balance</span>
              <span className="text-teal-400 flex items-center font-medium">+£12.4k vs budget</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              £184,500
            </div>
            <div className="mt-2 flex items-center text-xs text-slate-400">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
              Main Operational Account (Barclays)
            </div>
          </div>

          {/* Card 2: Upcoming Trade Commitments */}
          <div className="bg-[#14243D]/90 p-4 rounded-xl border border-slate-700/60 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Upcoming Supplier Commitments</span>
              <span className="text-amber-400 font-medium">3 Triggers Next 14d</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              £61,300
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span>Dep: £18.5k</span>
              <span className="text-slate-500">•</span>
              <span>Bal: £42.8k vs B/L</span>
            </div>
          </div>

          {/* Card 3: Active In-Transit Containers */}
          <div className="bg-[#14243D]/90 p-4 rounded-xl border border-slate-700/60 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Active Sea Shipments</span>
              <span className="text-blue-400 font-medium">4 x 40' HC</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              4 <span className="text-sm font-normal text-slate-400">vessels en route</span>
            </div>
            <div className="mt-2 flex items-center text-xs text-slate-400">
              <Ship className="w-3.5 h-3.5 text-teal-400 mr-1.5" />
              Next ETA: Southampton in 4 days
            </div>
          </div>

          {/* Card 4: Forecast Headroom Warning */}
          <div className="bg-[#14243D]/90 p-4 rounded-xl border border-amber-500/30 shadow-sm relative overflow-hidden bg-gradient-to-br from-amber-500/5 to-transparent">
            <div className="flex items-center justify-between text-xs text-amber-300 mb-1">
              <span className="flex items-center gap-1 font-semibold">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Cash-Headroom Alert
              </span>
              <span className="text-amber-400 text-[11px] font-bold">Week 7 Pinch</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              £18,400 <span className="text-xs font-normal text-slate-400">min cushion</span>
            </div>
            <div className="mt-2 text-xs text-amber-200/80">
              Below £50k target headroom buffer
            </div>
          </div>
        </div>

        {/* Middle Section: Cash Flow Chart & S2C Live Commitment */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* 13-Week Cash-Flow Forecast Visualisation */}
          <div className="lg:col-span-2 bg-[#14243D]/80 p-5 rounded-xl border border-slate-700/60 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-teal-400" />
                  Rolling 13-Week Cash-Flow Forecast & Headroom
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Dynamic simulation combining operational payment triggers, overheads, and customer receipts
                </p>
              </div>

              {/* Chart Legend */}
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-sm bg-teal-400"></span> Forecast Cash
                </span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-500"></span> Actuals
                </span>
                <span className="flex items-center gap-1.5 text-amber-400">
                  <span className="w-2.5 h-0.5 bg-amber-400"></span> £50k Headroom
                </span>
              </div>
            </div>

            {/* Interactive SVG Financial Forecast Chart */}
            <div className="relative w-full h-52 sm:h-60 mt-2">
              <svg className="w-full h-full" viewBox="0 0 650 200" preserveAspectRatio="none">
                <defs>
                  {/* Forecast Gradient */}
                  <linearGradient id="forecastFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid Lines */}
                <line x1="0" y1="20" x2="650" y2="20" stroke="#334155" strokeDasharray="3 3" opacity="0.3" />
                <line x1="0" y1="65" x2="650" y2="65" stroke="#334155" strokeDasharray="3 3" opacity="0.3" />
                <line x1="0" y1="110" x2="650" y2="110" stroke="#334155" strokeDasharray="3 3" opacity="0.3" />
                <line x1="0" y1="155" x2="650" y2="155" stroke="#DC2626" strokeDasharray="4 4" opacity="0.6" />
                
                {/* £50k Minimum Headroom Line label */}
                <text x="10" y="150" fill="#F59E0B" fontSize="10" fontWeight="600">
                  Target Min Headroom Buffer (£50k)
                </text>

                {/* Forecast Area */}
                <path
                  d="M 25 35 L 75 48 L 125 65 L 175 82 L 225 105 L 275 128 L 325 152 L 375 132 L 425 108 L 475 86 L 525 68 L 575 52 L 625 26 L 625 190 L 25 190 Z"
                  fill="url(#forecastFill)"
                />

                {/* Forecast Line */}
                <path
                  d="M 25 35 L 75 48 L 125 65 L 175 82 L 225 105 L 275 128 L 325 152 L 375 132 L 425 108 L 475 86 L 525 68 L 575 52 L 625 26"
                  fill="none"
                  stroke="#14B8A6"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Historical Actuals Line (first 4 weeks) */}
                <path
                  d="M 25 35 L 75 49 L 125 66 L 175 80"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Highlight Week 7 Pinch Point */}
                <circle cx="325" cy="152" r="5" className="fill-amber-400 stroke-amber-200 stroke-2 animate-ping" />
                <circle cx="325" cy="152" r="4.5" className="fill-amber-500 stroke-white stroke-2" />
                
                {/* Week Labels at bottom */}
                {forecastWeeks.map((item, idx) => {
                  const x = 25 + idx * 50;
                  const isW7 = idx === 6;
                  return (
                    <g
                      key={item.week}
                      className="cursor-pointer"
                      onClick={() => setSelectedWeek(idx + 1)}
                    >
                      <line x1={x} y1="185" x2={x} y2="190" stroke="#64748B" />
                      <text
                        x={x}
                        y="198"
                        textAnchor="middle"
                        fill={selectedWeek === idx + 1 || isW7 ? "#F59E0B" : "#94A3B8"}
                        fontSize="10"
                        fontWeight={selectedWeek === idx + 1 || isW7 ? "bold" : "normal"}
                      >
                        {item.week}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Sub-note */}
            <div className="mt-3 pt-2.5 border-t border-slate-700/60 flex flex-wrap items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                Deterministic calculation engine | Zero hallucinations
              </span>
              <span className="text-amber-400/90 font-medium">
                Pinch Point Alert: 2 containers arrive simultaneously in Week 7
              </span>
            </div>
          </div>

          {/* Right Column: Shipment-to-Cash Live Tracker */}
          <div className="bg-[#14243D]/80 p-5 rounded-xl border border-slate-700/60 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Ship className="w-4 h-4 text-blue-400" />
                  Shipment-to-Cash Milestones
                </h4>
                <span className="text-[11px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded font-mono">
                  PO-2026-088
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                40ft HC Container • Ningbo to Southampton
              </p>
            </div>

            {/* Vertical milestone progress stepper */}
            <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-700">
              
              {/* Step 1 */}
              <div className="relative flex items-start gap-3 pl-1">
                <div className="w-5 h-5 rounded-full bg-teal-500 text-slate-900 flex items-center justify-center text-[10px] font-bold z-10">
                  ✓
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-slate-200">Supplier Deposit (30%)</div>
                  <div className="text-slate-400">£18,500 settled on PO issuance</div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative flex items-start gap-3 pl-1">
                <div className="w-5 h-5 rounded-full bg-teal-500 text-slate-900 flex items-center justify-center text-[10px] font-bold z-10">
                  ✓
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-slate-200">Vessel Departure (B/L Issued)</div>
                  <div className="text-slate-400">£42,800 supplier balance triggered</div>
                </div>
              </div>

              {/* Step 3: Current Milestone */}
              <div className="relative flex items-start gap-3 pl-1">
                <div className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-bold z-10 animate-pulse">
                  ⚓
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-blue-300">Port Arrival & Customs (Current)</div>
                  <div className="text-slate-400">ETA 4 days • Duty & Import VAT: £11,200</div>
                </div>
              </div>

              {/* Step 4: Upcoming */}
              <div className="relative flex items-start gap-3 pl-1">
                <div className="w-5 h-5 rounded-full bg-slate-700 text-slate-400 flex items-center justify-center text-[10px] font-bold z-10">
                  4
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-slate-400">Warehouse Receipt & Available Stock</div>
                  <div className="text-slate-500">Haulage £1,150 • Stock availability unlocked</div>
                </div>
              </div>
            </div>

            {/* Landed Cost & Gross Margin Widget */}
            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between items-center text-slate-300 font-medium">
                <span>Calculated Landed Cost</span>
                <span className="text-white font-bold">£14.85 / unit</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 text-[11px]">
                <span>Est. vs Actual Landed Cost</span>
                <span className="text-amber-400">+£0.65 (+4.5% freight)</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-teal-500 h-full w-[82%]" />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 pt-0.5">
                <span>SKU-4809 Gross Margin: 41.2%</span>
                <span className="text-teal-400">Above 35% target</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Operational Intelligence Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1 border-t border-slate-700/60 text-xs">
          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <Boxes className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <div>
              <span className="font-semibold text-slate-200">Inventory Alert:</span>
              <span className="text-slate-400 ml-1">SKU-209 stock-out in 18d without PO-091 delivery</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <ShieldAlert className="w-4 h-4 text-teal-400 flex-shrink-0" />
            <div>
              <span className="font-semibold text-slate-200">Decision Ledger:</span>
              <span className="text-slate-400 ml-1">Audit log updated: PO-088 approved by FD</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <Clock className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <div>
              <span className="font-semibold text-slate-200">Ledger Sync:</span>
              <span className="text-slate-400 ml-1">Read-only sync with Xero & QBO completed</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
