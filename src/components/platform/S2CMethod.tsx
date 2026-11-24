import React from "react";
import { S2C_COMPONENTS } from "../../data/s2c";
import { Network, Check } from "lucide-react";

export const S2CMethod: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Subheader */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-teal-400 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-teal-950/60 border border-teal-800/60 inline-flex items-center gap-1.5">
          <Network className="w-3.5 h-3.5 text-teal-400" />
          Proprietary Methodology
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-3 mb-3">
          Connecting Every Shipment to Its Financial Consequences
        </h3>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The proposed S2C Method connects shipment milestones, supplier commitments, predictive models and whole-business liquidity within a single governed financial intelligence framework.
        </p>
      </div>

      {/* 5 Methodology Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {S2C_COMPONENTS.map((comp, idx) => (
          <div
            key={comp.id}
            className={`bg-[#14243D]/90 rounded-2xl p-6 sm:p-7 border border-slate-700/80 shadow-md hover:border-teal-500/50 transition-all duration-300 flex flex-col justify-between ${
              idx === 0 ? "lg:col-span-2 bg-gradient-to-br from-[#14243D] to-[#102D4E] border-teal-500/40" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400 font-mono">
                  {comp.number}
                </span>
                {comp.badge && (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                    {comp.badge}
                  </span>
                )}
              </div>

              <h4 className="text-xl font-bold text-white mb-2.5">
                {comp.title}
              </h4>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                {comp.description}
              </p>

              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-700/60 pt-4">
                {comp.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-teal-400 mt-0.5 flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-800 text-[11px] text-slate-500 font-mono">
              S2C Core Framework Component
            </div>
          </div>
        ))}
      </div>

      {/* Differentiation & Methodology Position Note */}
      <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 max-w-4xl mx-auto text-xs text-slate-400 text-center leading-relaxed">
        <strong>Strategic Methodology Position:</strong> Fincelora differentiates itself by synchronising physical trade milestones, container-level landed costs and business-wide cash commitments under an auditable, deterministic calculation ledger with human-in-the-loop governance.
      </div>
    </div>
  );
};
