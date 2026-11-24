import React from "react";
import { COMPARISON_FEATURES } from "../../data/pricing";
import { Check, Minus } from "lucide-react";

export const PricingComparison: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto">
        <h4 className="text-xl sm:text-2xl font-bold text-slate-900">
          Compare Platform Capabilities by Plan
        </h4>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review core feature availability across our proposed commercial tiers.
        </p>
      </div>

      {/* Horizontally scrollable comparison table container */}
      <div className="w-full overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left border-collapse min-w-[620px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <th className="py-4 px-6 text-slate-900 w-2/5">Feature / Capability</th>
              <th className="py-4 px-4 text-center w-1/5">Insight<br/><span className="text-[11px] font-normal text-slate-500 lowercase">£149/mo</span></th>
              <th className="py-4 px-4 text-center w-1/5 bg-blue-50/40 text-blue-900">Trade<br/><span className="text-[11px] font-normal text-blue-700 lowercase">£349/mo</span></th>
              <th className="py-4 px-4 text-center w-1/5">Trade Pro<br/><span className="text-[11px] font-normal text-slate-500 lowercase">£649/mo</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
            {COMPARISON_FEATURES.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-3.5 px-6 font-medium text-slate-800">
                  {row.name}
                </td>
                
                {/* Insight */}
                <td className="py-3.5 px-4 text-center">
                  {row.insight ? (
                    <div className="flex justify-center">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-center text-slate-300">
                      <Minus className="w-4 h-4" />
                    </div>
                  )}
                </td>

                {/* Trade (Highlighted) */}
                <td className="py-3.5 px-4 text-center bg-blue-50/20">
                  {row.trade ? (
                    <div className="flex justify-center">
                      <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-center text-slate-300">
                      <Minus className="w-4 h-4" />
                    </div>
                  )}
                </td>

                {/* Trade Pro */}
                <td className="py-3.5 px-4 text-center">
                  {row.tradePro ? (
                    <div className="flex justify-center">
                      <div className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-center text-slate-300">
                      <Minus className="w-4 h-4" />
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-center text-xs text-slate-400">
        * Practice / Enterprise plans are configured according to individual organisational requirements and multi-entity volumes.
      </div>
    </div>
  );
};
