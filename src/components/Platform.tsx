import React from "react";
import { PLATFORM_MODULES } from "../data/modules";
import { ModuleCard } from "./platform/ModuleCard";
import { S2CMethod } from "./platform/S2CMethod";
import { ShipmentGraph } from "./platform/ShipmentGraph";
import { CashAwareDemo } from "./platform/CashAwareDemo";
import { IntegrationSection } from "./platform/IntegrationSection";
import { GovernanceSection } from "./platform/GovernanceSection";
import { Layers } from "lucide-react";

export const Platform: React.FC = () => {
  return (
    <section id="platform" className="py-24 sm:py-32 bg-[#0B1628] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
        
        {/* Platform Section Main Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-teal-400 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-teal-950/60 border border-teal-800/60 inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            THE FINCELORA PLATFORM
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4 mb-5">
            Nine Modules. One Integrated Financial Intelligence Platform.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Fincelora is designed around nine interconnected modules that share a common Trade Operations Ledger, financial calculation engines and governance framework. Each module addresses a different part of the international trade and financial planning lifecycle.
          </p>
        </div>

        {/* 9 Modules Grid (3-col desktop, 2-col tablet, 1-col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PLATFORM_MODULES.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>

        {/* Core Innovation & S2C Methodology (Section 9) */}
        <div className="pt-10 border-t border-slate-800">
          <S2CMethod />
        </div>

        {/* Shipment-to-Cash Interactive Visual (Section 10) */}
        <div className="pt-10 border-t border-slate-800">
          <ShipmentGraph />
        </div>

        {/* Cash-Aware Purchasing Demonstration (Section 11) */}
        <div className="pt-10 border-t border-slate-800">
          <CashAwareDemo />
        </div>

        {/* Planned Integrations (Section 12) */}
        <div className="pt-10 border-t border-slate-800">
          <div className="bg-[#F8FAFC] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-20 rounded-3xl">
            <IntegrationSection />
          </div>
        </div>

        {/* Governance and Security (Section 13) */}
        <div className="pt-10 border-t border-slate-800">
          <GovernanceSection />
        </div>

      </div>
    </section>
  );
};
