import React from "react";
import {
  EyeOff,
  ClockAlert,
  TrendingDown,
  AlertTriangle,
  FileSpreadsheet,
  FileX
} from "lucide-react";
import { MARKET_PROBLEMS } from "../data/problems";

export const MarketProblems: React.FC = () => {
  const getProblemIcon = (id: string) => {
    switch (id) {
      case "prob-1": return <EyeOff className="w-6 h-6 text-amber-400" />;
      case "prob-2": return <ClockAlert className="w-6 h-6 text-red-400" />;
      case "prob-3": return <TrendingDown className="w-6 h-6 text-blue-400" />;
      case "prob-4": return <AlertTriangle className="w-6 h-6 text-amber-400" />;
      case "prob-5": return <FileSpreadsheet className="w-6 h-6 text-teal-400" />;
      case "prob-6": return <FileX className="w-6 h-6 text-red-400" />;
      default: return <AlertTriangle className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC] text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-blue-700 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200">
            Market Challenges
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-3 mb-4">
            International Trade Should Not Mean Disconnected Finances
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Trading SMEs frequently rely on disconnected accounting systems, shipment trackers and spreadsheets, making it difficult to understand the financial consequences of operational decisions.
          </p>
        </div>

        {/* 6 Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {MARKET_PROBLEMS.map((prob, index) => (
            <div
              key={prob.id}
              className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Icon & Problem Number */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                    {getProblemIcon(prob.id)}
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-400">
                    0{index + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {prob.title}
                </h3>

                {/* Subtitle / summary */}
                <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-3">
                  {prob.summary}
                </div>

                {/* Detail */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {prob.detail}
                </p>
              </div>

              {/* Status bar */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                <span className="w-2 h-2 rounded-full bg-red-500/80"></span>
                <span>Operational Blindspot</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
