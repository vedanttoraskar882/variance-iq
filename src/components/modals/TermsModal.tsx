import React, { useEffect } from "react";
import { X, FileText } from "lucide-react";

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
    >
      <div className="relative w-full max-w-xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h2 id="terms-modal-title" className="text-lg font-bold text-slate-900">
              Website Terms of Use
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            Please read these terms carefully before exploring the Fincelora website.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            1. Development-Stage Concept Presentation
          </h3>
          <p>
            Fincelora is an early-stage business and technology concept. The website is provided solely for product presentation, conceptual illustration, and early pilot interest registration. It does not represent an operational financial service.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            2. Simulated Platform Previews
          </h3>
          <p>
            All dashboards, charts, forecasts, numbers, currency figures, and shipment workflows shown on this website are illustrative simulations. They do not constitute actual historical performance, live operational data, or guaranteed outcomes.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            3. Indicative Commercial Pricing
          </h3>
          <p>
            Subscription figures, onboarding tiers, and usage fees displayed on this site are indicative proposed rates subject to commercial validation with design partners and phased product rollouts.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            4. No Professional Financial or Legal Advice
          </h3>
          <p>
            Content on this website is for informational purposes only and does not constitute accounting, financial, investment, legal, customs, or tax advice. Businesses must seek independent professional advice for their specific trade operations.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            5. Product Development Scope
          </h3>
          <p>
            Planned capabilities, integrations, and roadmaps represent design objectives and remain subject to engineering, regulatory, and architectural validation.
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
