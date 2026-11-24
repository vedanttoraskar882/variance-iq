import React from "react";
import { PRICING_PLANS, ONBOARDING_INFO } from "../data/pricing";
import { PricingComparison } from "./pricing/PricingComparison";
import { Check, Sparkles, ArrowRight, Info } from "lucide-react";

interface PricingProps {
  onRequestPilot: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onRequestPilot }) => {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-[#F8FAFC] text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-blue-700 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200">
            PROPOSED PRICING
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 mb-4">
            Financial Intelligence That Scales with Your Business
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Flexible proposed subscription plans designed for trading SMEs, growing importers and professional finance teams.
          </p>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isHighlighted = plan.highlight;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative group ${
                  isHighlighted
                    ? "bg-gradient-to-b from-blue-50/80 via-white to-teal-50/30 border-2 border-blue-600 shadow-xl shadow-blue-500/10 ring-1 ring-blue-500/30 -translate-y-1"
                    : "bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300"
                }`}
              >
                {/* Highlight Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 fill-current" />
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Plan Name & Target */}
                  <div className="mb-4">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 min-h-[32px] leading-relaxed">
                      {plan.targetAudience}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="my-6 pb-6 border-b border-slate-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                        {plan.price}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 font-medium block mt-1">
                      {plan.billing}
                    </span>
                  </div>

                  {/* Included Features */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                      Included Capabilities:
                    </span>
                    <ul className="space-y-2.5 text-xs text-slate-600">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <div
                            className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              isHighlighted
                                ? "bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            <Check className="w-2.5 h-2.5" />
                          </div>
                          <span className="leading-tight">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-4">
                  <button
                    onClick={onRequestPilot}
                    type="button"
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm ${
                      isHighlighted
                        ? "bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 text-white shadow-blue-500/20"
                        : "bg-slate-900 hover:bg-slate-800 text-white"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 15.1 Additional Commercial Charges Panel */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            <Info className="w-4 h-4 text-blue-600" />
            <span>Implementation & Service Tiers</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900 mb-6">
            Onboarding and Additional Usage
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* One-time Onboarding Fee */}
            <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  One-Time Onboarding Fee
                </span>
                <span className="text-xl font-extrabold text-slate-900">
                  {ONBOARDING_INFO.feeRange}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Duration: <strong className="text-slate-700">{ONBOARDING_INFO.duration}</strong>
              </p>
              <ul className="space-y-2 pt-2 text-xs text-slate-600">
                {ONBOARDING_INFO.inclusions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Document Processing Add-on & Disclaimers */}
            <div className="space-y-4">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-1">
                  Additional Document Processing
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {ONBOARDING_INFO.additionalUsage}
                </p>
              </div>

              {/* Exact Pricing Disclaimer */}
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 leading-relaxed">
                <strong className="block mb-1">Commercial Validation Notice:</strong>
                "{ONBOARDING_INFO.disclaimer}"
              </div>
            </div>

          </div>
        </div>

        {/* 15.2 Feature Comparison Table */}
        <div className="pt-8">
          <PricingComparison />
        </div>

      </div>
    </section>
  );
};
