import React from "react";
import { FounderProfile } from "./FounderProfile";
import { TargetAudience } from "./TargetAudience";
import { DevelopmentRoadmap } from "./DevelopmentRoadmap";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F8FAFC] text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Section Intro */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-blue-700 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200">
            ABOUT FINCELORA
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 mb-5">
            Built from Real-World Financial Experience
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            <p>
              Fincelora is being developed to address the gap between international trade operations and financial planning.
            </p>
            <p>
              By connecting supplier commitments, shipment milestones, inventory information and financial data, the proposed platform aims to provide trading businesses with a clearer understanding of their financial position before decisions are made.
            </p>
            <p className="text-sm sm:text-base text-slate-500 italic">
              The concept originated from the founder's hands-on experience in management accounting, financial reporting, working-capital monitoring and cash-flow forecasting across active trading and distribution businesses, combined with postgraduate academic research in financial technology and applied machine learning.
            </p>
          </div>
        </div>

        {/* 7.1 Founder Profile */}
        <div>
          <FounderProfile />
        </div>

        {/* 7.2 Target Audience */}
        <div>
          <TargetAudience />
        </div>

        {/* 7.3 Development Roadmap */}
        <div>
          <DevelopmentRoadmap />
        </div>

      </div>
    </section>
  );
};
