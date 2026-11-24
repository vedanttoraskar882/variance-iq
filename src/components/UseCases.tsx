import React, { useState } from "react";
import { USE_CASES } from "../data/useCases";
import { Container, Clock, TrendingUp, AlertTriangle, FileText, CheckCircle2 } from "lucide-react";

export const UseCases: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(USE_CASES[0].id);

  const getUseCaseIcon = (id: string) => {
    switch (id) {
      case "recurring-containers": return <Container className="w-5 h-5 text-blue-600" />;
      case "shipment-delay": return <Clock className="w-5 h-5 text-red-500" />;
      case "pre-season-po": return <TrendingUp className="w-5 h-5 text-teal-600" />;
      case "fx-freight-shock": return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case "cash-variance": return <FileText className="w-5 h-5 text-indigo-600" />;
      default: return <Container className="w-5 h-5 text-blue-600" />;
    }
  };

  const activeCase = USE_CASES.find((c) => c.id === activeTab) || USE_CASES[0];

  return (
    <div className="space-y-12">
      {/* Subheader */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-blue-700 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200">
          Operational Scenarios
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-3 mb-2">
          How Fincelora Is Designed to Support Trading Businesses
        </h3>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Illustrative Use Cases — Not Existing Customer Results
        </p>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Explore how our planned calculation models address real-world challenges faced by UK importers and financial teams.
        </p>
      </div>

      {/* Interactive Tabs Row */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-5xl mx-auto">
        {USE_CASES.map((item) => {
          const isActive = item.id === activeTab;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-slate-900 text-white shadow-md ring-2 ring-blue-500/30"
                  : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {getUseCaseIcon(item.id)}
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Details Card */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 lg:p-12 border border-slate-200 shadow-xl max-w-5xl mx-auto relative overflow-hidden">
        
        {/* Top Tag */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
              {getUseCaseIcon(activeCase.id)}
            </div>
            <div>
              <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {activeCase.title}
              </h4>
              <span className="text-xs font-semibold text-blue-600">
                Focus: {activeCase.tag}
              </span>
            </div>
          </div>

          <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-500">
            Simulated Case Study
          </span>
        </div>

        {/* 2-Column Comparison: Scenario vs Planned Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left: The Scenario */}
          <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Operational Scenario
            </h5>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {activeCase.scenario}
            </p>
          </div>

          {/* Right: Planned Fincelora Support */}
          <div className="space-y-3 bg-gradient-to-br from-blue-50/70 to-teal-50/70 p-6 rounded-2xl border border-teal-200">
            <h5 className="text-xs font-bold uppercase tracking-wider text-teal-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              Planned Fincelora Support
            </h5>
            <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
              {activeCase.varianceSupport}
            </p>
          </div>

        </div>

        {/* Footer Note */}
        <div className="mt-8 pt-4 border-t border-slate-100 text-xs text-slate-400 text-center">
          * Illustrative Use Cases — Not Existing Customer Results. Designed to demonstrate proposed product capabilities.
        </div>
      </div>
    </div>
  );
};
