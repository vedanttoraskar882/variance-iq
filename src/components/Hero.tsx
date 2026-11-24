import React from "react";
import { ArrowRight, Sparkles, Compass } from "lucide-react";
import { DashboardPreview } from "./hero/DashboardPreview";

interface HeroProps {
  onRequestPilot: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestPilot }) => {
  const scrollToPlatform = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const platformEl = document.getElementById("platform");
    if (platformEl) {
      const headerOffset = 76;
      const elementPosition = platformEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#0B1628] text-white overflow-hidden"
    >
      {/* Background Animated Grids & Subtle Glow Nodes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #60A5FA 1px, transparent 0)`,
            backgroundSize: "36px 36px"
          }}
        />

        {/* Ambient Moving Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-blue-600/15 via-teal-500/10 to-indigo-600/10 rounded-full blur-[130px] animate-pulse-subtle" />
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-700/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-600/10 rounded-full blur-[100px]" />

        {/* Subtle connected SVG node lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <line x1="10%" y1="20%" x2="40%" y2="45%" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 8" />
          <line x1="40%" y1="45%" x2="80%" y2="30%" stroke="#0D9488" strokeWidth="1" strokeDasharray="4 8" />
          <line x1="80%" y1="30%" x2="95%" y2="70%" stroke="#3B82F6" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="10%" cy="20%" r="3" fill="#60A5FA" />
          <circle cx="40%" cy="45%" r="3.5" fill="#0D9488" />
          <circle cx="80%" cy="30%" r="3" fill="#3B82F6" />
          <circle cx="95%" cy="70%" r="3" fill="#2DD4BF" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Text Content */}
        <div className="text-center max-w-4xl mx-auto space-y-6 sm:space-y-8">
          
          {/* Small Introductory Label */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/70 text-xs sm:text-sm font-semibold tracking-wider text-teal-300 uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>FINANCIAL INTELLIGENCE FOR INTERNATIONAL TRADE</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] text-white">
            From{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-300 to-teal-400">
              Shipment to Cash
            </span>
            .<br className="hidden sm:inline" /> Financial Intelligence for International Trade.
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            Fincelora is developing an integrated AI-powered financial intelligence platform that connects shipments, purchasing, inventory, landed costs and cash-flow forecasting, helping trading SMEs make more informed financial decisions.
          </p>

          {/* CTA Buttons Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onRequestPilot}
              type="button"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl shadow-lg shadow-blue-900/30 hover:from-blue-500 hover:to-teal-500 hover:shadow-teal-900/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B1628] focus:ring-blue-400 transition-all duration-200 active:scale-[0.98]"
            >
              <span>Request a Pilot</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href="#platform"
              onClick={scrollToPlatform}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 rounded-xl hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              <Compass className="w-5 h-5 text-teal-400" />
              <span>Explore the Platform</span>
            </a>
          </div>

          {/* Clean Executive Pill */}
          <div className="pt-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              S2C Method | Connecting Operations & Cash Headroom
            </span>
          </div>
        </div>

        {/* Hero Interactive Dashboard Visual */}
        <div className="mt-14 sm:mt-18 relative">
          <DashboardPreview />
        </div>

      </div>
    </section>
  );
};
