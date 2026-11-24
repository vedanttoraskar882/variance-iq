import React from "react";
import { PLANNED_INTEGRATIONS } from "../../data/integrations";
import { Layers, Database, FileSpreadsheet, Download } from "lucide-react";

export const IntegrationSection: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Subheader */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-blue-700 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200">
          Ecosystem Compatibility
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-3 mb-3">
          Designed to Work Alongside Your Existing Systems
        </h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Fincelora is intended to complement existing accounting, inventory, e-commerce and international trade systems without requiring businesses to replace their existing financial infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Column 1: Initial Accounting Connectors */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-blue-600 tracking-wider mb-4">
              <Database className="w-4 h-4 text-blue-600" />
              <span>Initial Accounting Connectors</span>
            </div>
            <div className="space-y-3">
              {PLANNED_INTEGRATIONS.initialAccounting.map((conn, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 text-sm">{conn.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{conn.type}</div>
                  <span className="inline-block mt-2 text-[10px] font-semibold text-blue-700 bg-blue-100/70 px-2 py-0.5 rounded">
                    {conn.phase}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
            Read-only financial sync
          </div>
        </div>

        {/* Column 2: Later Planned Connectors */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-teal-600 tracking-wider mb-4">
              <Layers className="w-4 h-4 text-teal-600" />
              <span>Later Planned Connectors</span>
            </div>
            <div className="space-y-2 text-xs">
              {PLANNED_INTEGRATIONS.laterConnectors.map((conn, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800 block">{conn.name}</span>
                    <span className="text-[11px] text-slate-500">{conn.type}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Phase 2</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
            Inventory & Multi-Channel
          </div>
        </div>

        {/* Column 3: Planned Trade Data Sources */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-indigo-600 tracking-wider mb-4">
              <FileSpreadsheet className="w-4 h-4 text-indigo-600" />
              <span>Planned Trade Data Sources</span>
            </div>
            <div className="space-y-2.5 text-xs text-slate-600">
              {PLANNED_INTEGRATIONS.tradeSources.map((src, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                  <div className="font-bold text-slate-800">{src.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{src.description}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
            Flexible operational ingestion
          </div>
        </div>

        {/* Column 4: Planned Report Exports */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-600 tracking-wider mb-4">
              <Download className="w-4 h-4 text-amber-600" />
              <span>Planned Report Exports</span>
            </div>
            <div className="space-y-3">
              {PLANNED_INTEGRATIONS.reportExports.map((rep, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 text-sm">{rep.name}</div>
                  <div className="text-xs text-slate-500 mt-1">{rep.description}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
            Board & Lender Governance
          </div>
        </div>

      </div>

      {/* Integration Disclaimer */}
      <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 max-w-4xl mx-auto text-xs text-slate-500 text-center leading-relaxed">
        <strong>Planned Integration Architecture:</strong> Named platforms, software systems, and file protocols represent planned compatibility targets in the product roadmap. Fincelora does not claim official affiliations, certified integrations, or active API connections at this development stage.
      </div>
    </div>
  );
};
