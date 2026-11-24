import React from "react";
import { CheckCircle2, Shield } from "lucide-react";
import { VALUE_PROPOSITIONS } from "../data/problems";

export const ValueProposition: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white text-slate-900 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-[#0B1628] via-[#14243D] to-[#0F1D33] rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
          
          {/* Subtle Ambient Decorative Circles */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

          {/* Section Header */}
          <div className="max-w-3xl mb-12 sm:mb-14">
            <span className="text-teal-400 font-semibold tracking-wider text-xs uppercase px-3 py-1 rounded-full bg-teal-950/60 border border-teal-800/60 inline-flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              Unified Intelligence
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
              One Financial View of Your Entire Trade Cycle
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Fincelora is designed to align your supply chain milestones with board-level financial forecasting, eliminating the disconnect between logistics and working capital.
            </p>
          </div>

          {/* 8 Core Value Propositions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {VALUE_PROPOSITIONS.map((prop, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-4 sm:p-5 rounded-xl bg-slate-800/40 border border-slate-700/60 hover:bg-slate-800/70 hover:border-teal-500/40 transition-all duration-200 group"
              >
                <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-teal-500 group-hover:text-slate-900 transition-colors">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="text-sm sm:text-base font-medium text-slate-200 group-hover:text-white transition-colors">
                  {prop}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Note */}
          <div className="mt-10 pt-6 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <span>
              Designed for governed SME trade finance | Decision-support intelligence
            </span>
            <span className="text-teal-400 font-medium">
              Illustrative feature scope subject to development roadmap
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
