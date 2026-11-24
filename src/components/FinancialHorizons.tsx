import React from "react";
import { History, Container, TrendingUp, ArrowRight } from "lucide-react";
import { TIME_HORIZONS } from "../data/problems";

export const FinancialHorizons: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case "what-happened":
        return <History className="w-6 h-6 text-blue-400" />;
      case "what-is-committed":
        return <Container className="w-6 h-6 text-teal-400" />;
      case "what-will-happen":
        return <TrendingUp className="w-6 h-6 text-indigo-400" />;
      default:
        return <History className="w-6 h-6 text-blue-400" />;
    }
  };

  const getBorderGradient = (id: string) => {
    switch (id) {
      case "what-happened":
        return "border-blue-500/30 group-hover:border-blue-400";
      case "what-is-committed":
        return "border-teal-500/40 group-hover:border-teal-400 shadow-teal-500/5";
      case "what-will-happen":
        return "border-indigo-500/30 group-hover:border-indigo-400";
      default:
        return "border-slate-700";
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#0F1D33] text-white relative overflow-hidden border-t border-slate-800/80">
      {/* Background connector track on desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-teal-400 font-semibold tracking-wider text-xs uppercase px-3 py-1 rounded-full bg-teal-950/60 border border-teal-800/50">
            Three Financial Time Horizons
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-3 mb-4">
            Understand Your Past, Present and Future Finances
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Fincelora connects historical performance, live operational commitments, and predictive forward planning into a unified, continuous financial intelligence process.
          </p>
        </div>

        {/* 3 Connected Cards Grid */}
        <div className="relative">
          {/* Visual connecting line behind the cards on desktop */}
          <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-0.5 bg-gradient-to-r from-blue-500/40 via-teal-500/60 to-indigo-500/40 -translate-y-12 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {TIME_HORIZONS.map((item, index) => (
              <div
                key={item.id}
                className={`group bg-[#14243D]/90 backdrop-blur-md rounded-2xl p-7 sm:p-8 border ${getBorderGradient(
                  item.id
                )} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative flex flex-col justify-between`}
              >
                <div>
                  {/* Top Row: Tag & Step Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700">
                      {item.horizon}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                      {getIcon(item.id)}
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-2.5 pt-4 border-t border-slate-700/60 text-xs text-slate-300">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Connection Indicator */}
                <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-slate-500">Step {index + 1} of 3</span>
                  <div className="flex items-center gap-1 text-teal-400 font-medium">
                    <span>Continuous Flow</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
