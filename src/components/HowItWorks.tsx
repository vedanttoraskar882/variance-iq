import React from "react";
import { HOW_IT_WORKS_STEPS } from "../data/about";
import { DynamicIcon } from "./common/IconHelper";
import { UseCases } from "./UseCases";
import { RefreshCw, ArrowRight } from "lucide-react";

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-[#F1F5F9] text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-blue-700 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-blue-100/70 border border-blue-200">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 mb-5">
            From Financial Data to Informed Trade Decisions
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Fincelora is designed to connect financial and operational information throughout the complete international trade lifecycle.
          </p>
        </div>

        {/* 9-Step Circular / Sequential Workflow Grid */}
        <div className="relative">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const isLast = idx === 8;

              return (
                <div
                  key={step.step}
                  className={`rounded-2xl p-6 sm:p-7 border transition-all duration-300 relative flex flex-col justify-between group ${
                    isLast
                      ? "bg-gradient-to-br from-blue-900 to-[#0B1628] text-white border-blue-800 shadow-xl"
                      : "bg-white text-slate-900 border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300"
                  }`}
                >
                  <div>
                    {/* Step badge & icon */}
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md ${
                          isLast
                            ? "bg-teal-500/20 text-teal-300 border border-teal-500/40"
                            : "bg-blue-50 text-blue-700 border border-blue-100"
                        }`}
                      >
                        STEP 0{step.step}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                          isLast
                            ? "bg-slate-800 text-teal-400 border border-slate-700"
                            : "bg-slate-50 text-slate-700 border border-slate-200"
                        }`}
                      >
                        <DynamicIcon name={step.iconName} className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3
                      className={`text-lg sm:text-xl font-bold tracking-tight mb-2.5 ${
                        isLast ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isLast ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Step Category & Cycle Tag */}
                  <div
                    className={`mt-6 pt-3 border-t text-[11px] font-medium flex items-center justify-between ${
                      isLast ? "border-slate-800 text-teal-300" : "border-slate-100 text-slate-500"
                    }`}
                  >
                    <span>{step.category}</span>
                    {isLast ? (
                      <span className="flex items-center gap-1 font-bold text-teal-400">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Loops to Step 1
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-slate-400">
                        Next <ArrowRight className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Continuous Cycle Callout */}
          <div className="mt-8 p-4 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-4 max-w-4xl mx-auto text-xs text-slate-600 flex-wrap">
            <span className="flex items-center gap-2 font-medium text-slate-800">
              <RefreshCw className="w-4 h-4 text-blue-600 flex-shrink-0" />
              Continuous Feedback Loop: Step 9 feeds actual performance back into Step 1 to refine future purchasing and forecasting accuracy.
            </span>
            <span className="text-slate-400 italic">
              * Complete workflow represents the planned platform across its development phases.
            </span>
          </div>

        </div>

        {/* 14.1 Illustrative Business Use Cases */}
        <div className="pt-10 border-t border-slate-200">
          <UseCases />
        </div>

      </div>
    </section>
  );
};
