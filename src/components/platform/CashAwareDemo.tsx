import React, { useState } from "react";
import {
  Wallet,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ArrowRight,
  TrendingUp,
  FileText,
  Calculator,
  Building,
  Info
} from "lucide-react";

export const CashAwareDemo: React.FC = () => {
  const [activeOutcome, setActiveOutcome] = useState<"GO" | "ADJUST" | "FUNDING_GAP">("GO");

  const inputs = [
    {
      title: "Demand & Stock Forecasts",
      desc: "Predicted run-out dates, seasonality curves and sales velocity for target container SKUs.",
      icon: <TrendingUp className="w-5 h-5 text-blue-400" />
    },
    {
      title: "Supplier Payment Terms",
      desc: "30% deposit on order, 70% balance against Bill of Lading, 45-day sea transit window.",
      icon: <FileText className="w-5 h-5 text-teal-400" />
    },
    {
      title: "Estimated Landed Costs",
      desc: "FOB factory cost + ocean freight quote + customs duty + port handling + haulage.",
      icon: <Calculator className="w-5 h-5 text-indigo-400" />
    },
    {
      title: "Existing Business Cash Commitments",
      desc: "Payroll liabilities, quarterly VAT returns, loan repayments and other open container triggers.",
      icon: <Building className="w-5 h-5 text-amber-400" />
    }
  ];

  return (
    <div className="bg-[#0F1D33] rounded-3xl p-6 sm:p-10 border border-slate-700/80 shadow-2xl relative overflow-hidden">
      
      {/* Subheader */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-amber-400 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-amber-950/60 border border-amber-800/60 inline-flex items-center gap-1.5">
          <Wallet className="w-3.5 h-3.5" />
          Decision Support Simulation
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-3 mb-3">
          Can Your Business Afford the Next Container?
        </h3>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Fincelora's proposed Cash-Aware Reorder Engine evaluates purchasing decisions in the context of whole-business financial commitments rather than isolated inventory levels.
        </p>
      </div>

      {/* 4 Inputs Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {inputs.map((inp, idx) => (
          <div
            key={idx}
            className="bg-[#14243D]/90 p-5 rounded-2xl border border-slate-700/80 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center mb-3">
                {inp.icon}
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">
                {inp.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {inp.desc}
              </p>
            </div>
            <div className="mt-4 pt-2.5 border-t border-slate-800 text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
              Input Vector 0{idx + 1}
            </div>
          </div>
        ))}
      </div>

      {/* Central Engine Visual Processing */}
      <div className="flex flex-col items-center justify-center my-6">
        <div className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-900/60 via-teal-900/60 to-blue-900/60 border border-teal-500/40 text-teal-300 text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg">
          <span>Evaluated By: Cash-Aware Reorder Engine</span>
          <ArrowRight className="w-4 h-4 text-teal-400" />
        </div>
      </div>

      {/* Recommendation Outcomes Interactive Switcher */}
      <div className="mt-8">
        <div className="text-center text-xs text-slate-400 mb-4">
          Select an illustrative scenario outcome to inspect engine analysis:
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Outcome 1: GO */}
          <div
            onClick={() => setActiveOutcome("GO")}
            className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 flex flex-col justify-between ${
              activeOutcome === "GO"
                ? "bg-emerald-950/30 border-emerald-500 shadow-xl shadow-emerald-950/30 scale-[1.02]"
                : "bg-[#14243D]/70 border-slate-700/60 opacity-80 hover:opacity-100"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-slate-400">OUTCOME 01</span>
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-6 h-6 text-emerald-400" />
                <h4 className="text-2xl font-black text-emerald-400 tracking-tight">GO</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                The proposed purchasing plan remains within the defined cash-headroom requirements throughout the full shipment cycle.
              </p>
            </div>
            <div className="pt-3 border-t border-emerald-500/30 text-xs text-emerald-300 font-medium">
              Headroom buffer maintained above £50,000 threshold.
            </div>
          </div>

          {/* Outcome 2: ADJUST */}
          <div
            onClick={() => setActiveOutcome("ADJUST")}
            className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 flex flex-col justify-between ${
              activeOutcome === "ADJUST"
                ? "bg-amber-950/30 border-amber-500 shadow-xl shadow-amber-950/30 scale-[1.02]"
                : "bg-[#14243D]/70 border-slate-700/60 opacity-80 hover:opacity-100"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-slate-400">OUTCOME 02</span>
                <span className="w-3 h-3 rounded-full bg-amber-500" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-6 h-6 text-amber-400" />
                <h4 className="text-2xl font-black text-amber-400 tracking-tight">ADJUST</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                Revise the purchasing timing, order quantity or supplier terms to avoid an impending mid-cycle liquidity squeeze.
              </p>
            </div>
            <div className="pt-3 border-t border-amber-500/30 text-xs text-amber-300 font-medium">
              Recommendation: Stagger order by 14 days or negotiate 30d balance terms.
            </div>
          </div>

          {/* Outcome 3: FUNDING GAP */}
          <div
            onClick={() => setActiveOutcome("FUNDING_GAP")}
            className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 flex flex-col justify-between ${
              activeOutcome === "FUNDING_GAP"
                ? "bg-red-950/30 border-red-500 shadow-xl shadow-red-950/30 scale-[1.02]"
                : "bg-[#14243D]/70 border-slate-700/60 opacity-80 hover:opacity-100"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-slate-400">OUTCOME 03</span>
                <span className="w-3 h-3 rounded-full bg-red-500" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="w-6 h-6 text-red-400" />
                <h4 className="text-2xl font-black text-red-400 tracking-tight">FUNDING GAP</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                Additional funding may be required to support the proposed order without violating covenant or operational obligations.
              </p>
            </div>
            <div className="pt-3 border-t border-red-500/30 text-xs text-red-300 font-medium">
              Projected shortfall: £32,400 in Week 6 coinciding with quarterly VAT payment.
            </div>
          </div>

        </div>
      </div>

      {/* Mandatory Advisory Disclaimer */}
      <div className="mt-8 p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs text-slate-400 flex-wrap gap-2">
        <span className="flex items-center gap-1.5 text-slate-300">
          <Info className="w-4 h-4 text-blue-400" />
          All recommendations are advisory and remain subject to authorised human review and approval.
        </span>
        <span className="font-mono text-slate-500">
          Illustrative Scenario — Simulated Data
        </span>
      </div>

    </div>
  );
};
