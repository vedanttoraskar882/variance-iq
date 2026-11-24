import React from "react";
import { Logo } from "./common/Logo";
import { ArrowRight, ShieldCheck } from "lucide-react";

interface FooterProps {
  onRequestPilot: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onRequestPilot,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 76;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const platformCapabilities = [
    { name: "Variance Intelligence", moduleId: 1 },
    { name: "Trade Operations Ledger", moduleId: 2 },
    { name: "Landed Cost", moduleId: 3 },
    { name: "Cash-Flow Forecasting", moduleId: 4 },
    { name: "Shipment-to-Cash Intelligence", moduleId: 5 },
    { name: "AI Purchasing Forecasts", moduleId: 6 },
    { name: "Cash-Aware Purchasing", moduleId: 7 },
    { name: "Document Reconciliation", moduleId: 8 },
    { name: "Financial Planning Copilot", moduleId: 9 }
  ];

  return (
    <footer id="footer" className="bg-[#060D18] text-white pt-20 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-slate-800/80">
          
          {/* Column 1: Brand & Description (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm pt-2">
              Fincelora is developing integrated financial intelligence for SMEs engaged in international trade, connecting shipment commitments, purchasing decisions and future cash performance.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-teal-400">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>S2C Method & Trade Operations Ledger</span>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Platform", href: "#platform" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Market Pricing", href: "#pricing" },
                { label: "FAQ", href: "#faq" }
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Platform Capabilities (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Platform Capabilities
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {platformCapabilities.map((cap) => (
                <li key={cap.name}>
                  <a
                    href={`#module-${cap.moduleId}`}
                    onClick={(e) => handleNavClick(e, `#module-${cap.moduleId}`)}
                    className="text-slate-400 hover:text-teal-300 transition-colors"
                  >
                    {cap.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Get In Touch
            </h4>
            <div className="space-y-2">
              <h5 className="text-sm font-bold text-white">
                Interested in Becoming a Design Partner?
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Register your interest in the planned Fincelora platform and future pilot opportunities.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={onRequestPilot}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 transition-all shadow-md active:scale-95"
              >
                <span>Request a Pilot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear} Fincelora. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-slate-300 underline underline-offset-2 transition-colors"
            >
              Privacy Notice
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-slate-300 underline underline-offset-2 transition-colors"
            >
              Website Terms
            </button>
          </div>

          <div className="text-[11px] text-slate-500 italic text-center sm:text-right">
            Development-stage financial intelligence platform. Illustrative product information is subject to change.
          </div>
        </div>

      </div>
    </footer>
  );
};
