import React, { useState } from "react";
import {
  Ship,
  Clock,
  AlertTriangle,
  RotateCcw,
  Play,
  DollarSign
} from "lucide-react";
import { S2C_MILESTONES } from "../../data/s2c";

export const ShipmentGraph: React.FC = () => {
  const [isDelayed, setIsDelayed] = useState(false);

  return (
    <div className="bg-[#0B1628] rounded-3xl p-6 sm:p-10 border border-slate-700/80 shadow-2xl relative overflow-hidden">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-1">
            <Ship className="w-3.5 h-3.5" />
            Interactive Workflow Demonstration
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            See the Financial Impact of Every Shipment Milestone
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Simulate operational delays to witness how Fincelora automatically recalculates payment triggers, warehouse booking dates, inventory availability and expected sales cash inflow.
          </p>
        </div>

        {/* Interactive Simulation Toggle */}
        <div className="flex-shrink-0 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsDelayed(!isDelayed)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 shadow-md ${
              isDelayed
                ? "bg-amber-500 hover:bg-amber-400 text-slate-950 ring-2 ring-amber-300"
                : "bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 text-white"
            }`}
          >
            {isDelayed ? (
              <>
                <RotateCcw className="w-4 h-4" />
                Reset Baseline Schedule
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Simulate a Shipment Delay (+21 Days)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Simulated Status Notification Banner */}
      <div className="mb-8">
        <div
          className={`p-4 rounded-xl border text-xs sm:text-sm flex flex-wrap items-center justify-between gap-3 transition-colors ${
            isDelayed
              ? "bg-amber-950/40 border-amber-500/50 text-amber-200"
              : "bg-slate-800/60 border-slate-700 text-slate-300"
          }`}
        >
          <div className="flex items-center gap-2.5">
            {isDelayed ? (
              <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 animate-bounce" />
            ) : (
              <Clock className="w-5 h-5 text-teal-400 flex-shrink-0" />
            )}
            <div>
              <strong className="font-semibold text-white">
                {isDelayed ? "Simulated Scenario Active:" : "Baseline Schedule:"}
              </strong>{" "}
              {isDelayed
                ? "Vessel delayed by 21 days due to severe weather & port congestion at transshipment hub."
                : "Standard on-time ocean transit from Ningbo to Port of Southampton (approx. 35 days en route)."}
            </div>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
            Illustrative Scenario — Simulated Data
          </span>
        </div>
      </div>

      {/* 8 Milestones Interactive Diagram */}
      <div className="relative">
        
        {/* Connecting Line across cards */}
        <div className="hidden xl:block absolute top-[68px] left-8 right-8 h-1 bg-gradient-to-r from-blue-600 via-teal-500 to-indigo-600 z-0 opacity-40" />

        {/* Responsive Grid for 8 Milestones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {S2C_MILESTONES.map((m) => {
            const isAffectedByDelay = isDelayed && m.id >= 4;
            const currentDayOffset = isDelayed ? m.delayedDateOffset : m.normalDateOffset;

            return (
              <div
                key={m.id}
                className={`rounded-2xl p-4.5 sm:p-5 border flex flex-col justify-between transition-all duration-300 ${
                  isAffectedByDelay
                    ? "bg-amber-950/20 border-amber-500/60 shadow-lg shadow-amber-950/20 translate-y-[-2px]"
                    : "bg-[#14243D]/90 border-slate-700/80 hover:border-slate-600"
                }`}
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-7 h-7 rounded-full bg-slate-900 border border-slate-700 text-teal-400 flex items-center justify-center text-xs font-mono font-bold">
                      0{m.id}
                    </span>

                    <span
                      className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded ${
                        isAffectedByDelay
                          ? "bg-amber-400/20 text-amber-300 border border-amber-400/40"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      Day {currentDayOffset}
                      {isAffectedByDelay && ` (+${m.delayedDateOffset - m.normalDateOffset}d)`}
                    </span>
                  </div>

                  {/* Milestone Name */}
                  <h4 className="text-sm sm:text-base font-bold text-white mb-1">
                    {m.name}
                  </h4>

                  {/* Operational Description */}
                  <p className="text-xs text-slate-400 mb-3">
                    {m.operationalDesc}
                  </p>

                  {/* Financial Event Box */}
                  <div
                    className={`p-3 rounded-lg text-xs border ${
                      isAffectedByDelay
                        ? "bg-amber-900/30 border-amber-500/40 text-amber-200"
                        : "bg-slate-900/80 border-slate-800 text-teal-300"
                    }`}
                  >
                    <div className="text-[10px] uppercase font-bold text-slate-400 mb-0.5 flex items-center gap-1">
                      <DollarSign className="w-3 h-3 text-teal-400" /> Financial Trigger:
                    </div>
                    <div className="font-medium text-slate-200 leading-snug">
                      {m.financialEvent}
                    </div>
                  </div>
                </div>

                {/* Delay Impact Feedback */}
                {isAffectedByDelay && m.impactsOnDelay && (
                  <div className="mt-3 pt-2.5 border-t border-amber-500/30 text-[11px] text-amber-300 space-y-1">
                    <span className="font-semibold block text-amber-400">Recalculated Impact:</span>
                    {m.impactsOnDelay.map((imp, iIdx) => (
                      <div key={iIdx} className="flex items-start gap-1">
                        <span className="text-amber-400">•</span>
                        <span>{imp}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Recalculation Impact Summary Bar */}
      {isDelayed && (
        <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-amber-950/60 to-red-950/40 border border-amber-500/60 text-slate-200 text-xs sm:text-sm">
          <h4 className="font-bold text-amber-300 text-base mb-2 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Automatic Dynamic Recalculation Triggered:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-500/30">
              <span className="text-slate-400 text-xs block">Payment Dates Shifted:</span>
              <span className="font-bold text-white">Duty/VAT deferred by 21 days</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-500/30">
              <span className="text-slate-400 text-xs block">Stock-Out Hazard:</span>
              <span className="font-bold text-red-400">SKU-8840 out of stock in W8</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-500/30">
              <span className="text-slate-400 text-xs block">Revenue Recognition:</span>
              <span className="font-bold text-amber-300">£38,500 sales pushed to next month</span>
            </div>
            <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-500/30">
              <span className="text-slate-400 text-xs block">Cash-Flow Forecast:</span>
              <span className="font-bold text-teal-300">Headroom model auto-updated</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer Note */}
      <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 text-center">
        * Note: Payment triggers depend on supplier terms and applicable import arrangements. Commercial milestones shown are illustrative.
      </div>
    </div>
  );
};
