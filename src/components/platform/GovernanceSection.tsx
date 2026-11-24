import React from "react";
import { GOVERNANCE_FEATURES } from "../../data/about";
import {
  Calculator,
  ShieldCheck,
  Lock,
  FileCheck2,
  Shield,
  Building2,
  CheckCircle2
} from "lucide-react";

export const GovernanceSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Calculator": return <Calculator className="w-5 h-5 text-teal-400" />;
      case "ShieldCheck": return <ShieldCheck className="w-5 h-5 text-blue-400" />;
      case "Lock": return <Lock className="w-5 h-5 text-indigo-400" />;
      case "FileCheck2": return <FileCheck2 className="w-5 h-5 text-amber-400" />;
      case "Shield": return <Shield className="w-5 h-5 text-emerald-400" />;
      case "Building2": return <Building2 className="w-5 h-5 text-teal-300" />;
      default: return <ShieldCheck className="w-5 h-5 text-teal-400" />;
    }
  };

  return (
    <div className="space-y-12">
      {/* Subheader */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-teal-400 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-teal-950/60 border border-teal-800/60 inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
          Enterprise Architecture & Governance
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-3 mb-3">
          Financial Intelligence with Human Oversight
        </h3>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Financial figures are produced by deterministic, auditable calculation engines. Predictive models support forecasting, while generative AI explains, summarises and drafts recommendations rather than independently calculating financial figures.
        </p>
      </div>

      {/* 6 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GOVERNANCE_FEATURES.map((item) => (
          <div
            key={item.id}
            className="bg-[#14243D]/90 p-6 sm:p-7 rounded-2xl border border-slate-700/80 shadow-sm hover:border-teal-500/40 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center mb-4">
                {getIcon(item.iconName)}
              </div>
              <h4 className="text-lg font-bold text-white mb-2">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-800 flex items-center gap-1.5 text-[11px] text-teal-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
              <span>Governed Engineering Standard</span>
            </div>
          </div>
        ))}
      </div>

      {/* Architectural Scope Note */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 text-center max-w-3xl mx-auto">
        Fincelora is intended exclusively as a financial planning and decision-support system. It does not hold or transmit client funds, execute money transfers, or provide commercial lending.
      </div>
    </div>
  );
};
