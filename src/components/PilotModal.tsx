import React, { useState, useEffect, useRef } from "react";
import { X, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { savePilotSubmission } from "../utils/pilotStorage";
import type { PilotFormData } from "../types";

interface PilotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PilotModal: React.FC<PilotModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<PilotFormData>({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    organisationName: ""
  });
  const [consentGiven, setConsentGiven] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof PilotFormData | "consent", string>>>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        firstInputRef.current?.focus();
      }, 50);
    } else {
      document.body.style.overflow = "unset";
      setIsSuccess(false);
      setSaveError(null);
      setErrors({});
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Trap focus inside modal
  const handleTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !modalRef.current) return;

    const focusableElements = modalRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof PilotFormData | "consent", string>> = {};

    const fullNameTrimmed = formData.fullName.trim();
    const phoneTrimmed = formData.phoneNumber.trim();
    const emailTrimmed = formData.emailAddress.trim();
    const orgTrimmed = formData.organisationName.trim();

    if (!fullNameTrimmed) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!phoneTrimmed) {
      newErrors.phoneNumber = "Please enter your phone number.";
    } else {
      const phonePattern = /^\+?[\d\s().-]+$/;
      const phoneDigits = phoneTrimmed.replace(/\D/g, "");
      if (!phonePattern.test(phoneTrimmed) || phoneDigits.length < 7 || phoneDigits.length > 15) {
        newErrors.phoneNumber = "Please enter a valid phone number (7 to 15 digits).";
      }
    }

    if (!emailTrimmed) {
      newErrors.emailAddress = "Please enter your email address.";
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailTrimmed)) {
        newErrors.emailAddress = "Please enter a valid email address.";
      }
    }

    if (!orgTrimmed) {
      newErrors.organisationName = "Please enter your organisation name.";
    }

    if (!consentGiven) {
      newErrors.consent = "Please confirm your consent before sending your pilot request.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);

    if (!validateForm()) {
      return;
    }

    try {
      savePilotSubmission({
        fullName: formData.fullName,
        phoneNumber: formData.phoneNumber,
        emailAddress: formData.emailAddress,
        organisationName: formData.organisationName
      });

      // Reset form fields on success
      setFormData({
        fullName: "",
        phoneNumber: "",
        emailAddress: "",
        organisationName: ""
      });
      setConsentGiven(false);
      setErrors({});
      setIsSuccess(true);
    } catch (err: any) {
      setSaveError(err.message || "An unexpected error occurred while processing your request.");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pilot-modal-title"
      onKeyDown={handleTabKey}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header Bar */}
        <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/80">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded border border-teal-200">
              Pilot Registration
            </span>
            <h2 id="pilot-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
              Request a Pilot
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Register your interest in the planned Fincelora platform and its future pilot opportunities.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {isSuccess ? (
            /* Professional Success State */
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900">
                  Your pilot request has been sent successfully.
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Thank you for registering your interest in Fincelora. Our trade finance and customer team will review your enquiry and be in touch shortly.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Submit Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Clean Form View (Empty by default) */
            <form onSubmit={handleSubmit} className="space-y-4">
              {saveError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{saveError}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.fullName
                      ? "border-red-400 focus:ring-red-300 bg-red-50/20"
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-200"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600 font-medium">{errors.fullName}</p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phoneNumber" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="phoneNumber"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.phoneNumber
                      ? "border-red-400 focus:ring-red-300 bg-red-50/20"
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-200"
                  }`}
                />
                {errors.phoneNumber && (
                  <p className="mt-1 text-xs text-red-600 font-medium">{errors.phoneNumber}</p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="emailAddress" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="emailAddress"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.emailAddress}
                  onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.emailAddress
                      ? "border-red-400 focus:ring-red-300 bg-red-50/20"
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-200"
                  }`}
                />
                {errors.emailAddress && (
                  <p className="mt-1 text-xs text-red-600 font-medium">{errors.emailAddress}</p>
                )}
              </div>

              {/* Organisation Name */}
              <div>
                <label htmlFor="organisationName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Organisation Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="organisationName"
                  type="text"
                  placeholder="Enter your organisation name"
                  value={formData.organisationName}
                  onChange={(e) => setFormData({ ...formData, organisationName: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.organisationName
                      ? "border-red-400 focus:ring-red-300 bg-red-50/20"
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-200"
                  }`}
                />
                {errors.organisationName && (
                  <p className="mt-1 text-xs text-red-600 font-medium">{errors.organisationName}</p>
                )}
              </div>

              {/* Consent Checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-slate-600 leading-normal">
                    I agree to receive communications regarding the Fincelora pilot programme and early-access updates.
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1 text-xs text-red-600 font-medium pl-7">{errors.consent}</p>
                )}
              </div>

              {/* Send Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 transition-all duration-200 shadow-md flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 active:scale-[0.99]"
                >
                  <span>Send a Pilot Request</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
