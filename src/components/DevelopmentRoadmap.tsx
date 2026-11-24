import React from "react";
import { Clock, Calendar } from "lucide-react";
import { ROADMAP_PHASES } from "../data/roadmap";

export const DevelopmentRoadmap: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Subheader */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-teal-700 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200">
          Product Roadmap
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-3 mb-3">
          A Phased Approach to Financial Intelligence
        </h3>
        <p className="text-sm sm:text-base text-slate-600">
          Our planned engineering milestones follow a structured, phased architecture. All capabilities are in planned development.
        </p>
      </div>

      {/* 4 Phases Timeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {ROADMAP_PHASES.map((phase, idx) => {
          const isPhase1 = idx === 0;

          return (
            <div
              key={phase.phase}
              className={`rounded-2xl p-6 border flex flex-col justify-between transition-all duration-200 ${
                isPhase1
                  ? "bg-gradient-to-b from-blue-50/60 to-white border-blue-300 shadow-md ring-1 ring-blue-200"
                  : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div>
                {/* Phase Number & Timeline */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-xs font-extrabold uppercase px-2.5 py-1 rounded-md ${
                      isPhase1
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-700 border border-slate-200"
                    }`}
                  >
                    {phase.phase}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {phase.timeline}
                  </span>
                </div>

                {/* Phase Title */}
                <h4 className="text-lg font-bold text-slate-900 mb-4 min-h-[48px]">
                  {phase.title}
                </h4>

                {/* Capabilities List */}
                <ul className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-4">
                  {phase.capabilities.map((cap, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                          isPhase1 ? "bg-blue-600" : "bg-teal-500"
                        }`}
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Status Note */}
              <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  Planned Development
                </span>
                <span>Stage 0{idx + 1}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Phased Roadmap Clarification Note */}
      <div className="text-center text-xs text-slate-500 pt-2">
        <span>* Note: All timelines and feature deliveries are indicative engineering projections subject to design-partner validation.</span>
      </div>
    </div>
  );
};
