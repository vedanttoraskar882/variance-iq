import React, { useEffect } from "react";
import { X, Shield } from "lucide-react";

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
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
      aria-labelledby="privacy-modal-title"
    >
      <div className="relative w-full max-w-xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <h2 id="privacy-modal-title" className="text-lg font-bold text-slate-900">
              Privacy Notice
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
            This Privacy Notice explains how information entered into the Fincelora website is handled.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            1. Information Collected
          </h3>
          <p>
            When you complete the "Request a Pilot" form, the application records your full name, telephone number, email address, organisation name, and an automated submission timestamp.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            2. Purpose of Processing
          </h3>
          <p>
            Information submitted is processed exclusively to evaluate design-partner compatibility, schedule product discovery conversations, and provide relevant updates concerning the Fincelora platform roadmap.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            3. Data Protection and Confidentiality
          </h3>
          <p>
            Fincelora handles all commercial enquiries with strict professional discretion. Data submitted will not be sold, rented, or distributed to unauthorised third parties.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">
            4. Enquiries and Contact
          </h3>
          <p>
            For any enquiries regarding this privacy notice or to request the update of your contact details, please submit an enquiry through the Request a Pilot form.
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
