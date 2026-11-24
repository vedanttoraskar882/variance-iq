import React from "react";
import type { PlatformModule } from "../../types";
import { DynamicIcon } from "../common/IconHelper";
import { Sparkles, CheckCircle2 } from "lucide-react";

interface ModuleCardProps {
  module: PlatformModule;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ module }) => {
  const isCore = module.isCoreInnovation;

  return (
    <div
      id={`module-${module.id}`}
      className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative group ${
        isCore
          ? "bg-gradient-to-br from-[#102340] to-[#152B4E] border-2 border-teal-400/80 shadow-xl shadow-teal-950/30 text-white ring-1 ring-teal-400/30"
          : "bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 text-slate-900"
      }`}
    >
      {/* Top Banner if Core Innovation */}
      {isCore && (
        <div className="absolute -top-3.5 left-6 bg-gradient-to-r from-teal-500 to-blue-600 text-slate-950 text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1.5 tracking-wider">
          <Sparkles className="w-3.5 h-3.5 fill-current" />
          CORE PLATFORM INNOVATION
        </div>
      )}

      <div>
        {/* Module Header: ID, Icon, Phase */}
        <div className="flex items-center justify-between mb-5">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
              isCore
                ? "bg-teal-500/20 text-teal-300 border border-teal-400/30"
                : "bg-blue-50 text-blue-600 border border-blue-100"
            }`}
          >
            <DynamicIcon name={module.iconName} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                isCore
                  ? "bg-slate-800 text-teal-300 border border-slate-700"
                  : "bg-slate-100 text-slate-600 border border-slate-200"
              }`}
            >
              {module.phase}
            </span>
            <span
              className={`text-xs font-mono font-bold ${
                isCore ? "text-slate-400" : "text-slate-400"
              }`}
            >
              0{module.id}
            </span>
          </div>
        </div>

        {/* Module Name */}
        <h3
          className={`text-xl font-bold tracking-tight mb-2.5 ${
            isCore ? "text-white" : "text-slate-900"
          }`}
        >
          {module.name}
        </h3>

        {/* Module Description */}
        <p
          className={`text-xs sm:text-sm leading-relaxed mb-5 ${
            isCore ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {module.description}
        </p>

        {/* Key Capabilities List */}
        <div className="pt-4 border-t border-slate-200/40">
          <h4
            className={`text-xs font-bold uppercase tracking-wider mb-3 ${
              isCore ? "text-teal-400" : "text-slate-400"
            }`}
          >
            Planned Key Capabilities
          </h4>
          <ul className="space-y-2 text-xs">
            {module.capabilities.map((cap, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-2 ${
                  isCore ? "text-slate-200" : "text-slate-600"
                }`}
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${
                    isCore ? "text-teal-400" : "text-blue-500"
                  }`}
                />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer Status */}
      <div
        className={`mt-6 pt-4 border-t text-[11px] font-medium flex items-center justify-between ${
          isCore ? "border-slate-700 text-teal-300" : "border-slate-100 text-slate-500"
        }`}
      >
        <span>Deterministic Architecture</span>
        <span className="font-mono">{isCore ? "Central Methodology" : "Planned Module"}</span>
      </div>
    </div>
  );
};
