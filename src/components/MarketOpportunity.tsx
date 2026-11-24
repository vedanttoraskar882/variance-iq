import React from "react";
import { MARKET_STATISTICS } from "../data/problems";
import { TrendingUp, Info } from "lucide-react";

export const MarketOpportunity: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#0B1628] text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <span className="text-teal-400 font-semibold tracking-wider text-xs uppercase px-3 py-1 rounded-full bg-teal-950/60 border border-teal-800/60 inline-flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" />
            Market Context & Opportunity
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-3 mb-4">
            Built for the Needs of UK Trading Businesses
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            The UK international trade ecosystem represents a vast population of importing and exporting enterprises navigating complex supply chains and foreign exchange obligations.
          </p>
        </div>

        {/* 4 Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MARKET_STATISTICS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#14243D]/80 border border-slate-700/80 rounded-2xl p-6 sm:p-7 backdrop-blur-sm relative overflow-hidden group hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
              <div className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-2">
                {stat.label}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-normal">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Required Source Note */}
        <div className="mt-10 p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3 max-w-4xl mx-auto text-xs text-slate-400">
          <Info className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-slate-300">Source:</strong> HMRC Customs Importer and Exporter Population 2024, as referenced in the Fincelora revised business concept. The serviceable market figure is a planning estimate subject to further validation. These figures illustrate the wider UK commercial trade ecosystem and do not represent existing Fincelora users, customers or operating volume.
          </p>
        </div>

      </div>
    </section>
  );
};
