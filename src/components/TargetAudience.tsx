import React from "react";
import {
  Container,
  Globe,
  Warehouse,
  ShoppingCart,
  Store,
  Briefcase,
  UserCheck,
  Layers,
  Sparkles
} from "lucide-react";
import { TARGET_AUDIENCES, PRIMARY_MARKET_HIGHLIGHT } from "../data/about";

export const TargetAudience: React.FC = () => {
  const getSegmentIcon = (iconName: string) => {
    switch (iconName) {
      case "Container": return <Container className="w-5 h-5 text-blue-600" />;
      case "Globe": return <Globe className="w-5 h-5 text-teal-600" />;
      case "Warehouse": return <Warehouse className="w-5 h-5 text-indigo-600" />;
      case "ShoppingCart": return <ShoppingCart className="w-5 h-5 text-amber-600" />;
      case "Store": return <Store className="w-5 h-5 text-emerald-600" />;
      case "Briefcase": return <Briefcase className="w-5 h-5 text-blue-700" />;
      case "UserCheck": return <UserCheck className="w-5 h-5 text-teal-700" />;
      case "Layers": return <Layers className="w-5 h-5 text-purple-600" />;
      default: return <Container className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-12">
      {/* Subheader */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-blue-700 font-semibold tracking-wider text-xs uppercase px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200">
          Target Customer Profiles
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-3 mb-3">
          Designed for Businesses That Trade Internationally
        </h3>
        <p className="text-sm sm:text-base text-slate-600">
          Tailored for operators, finance leaders and professional advisors who need unified operational and liquidity visibility.
        </p>
      </div>

      {/* Primary Initial Market Highlight Callout */}
      <div className="bg-gradient-to-r from-blue-50 via-teal-50 to-emerald-50 rounded-2xl p-6 sm:p-7 border border-teal-200 shadow-sm max-w-4xl mx-auto flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs font-bold text-teal-900 uppercase tracking-wide block mb-1">
            Primary Initial Market Focus
          </span>
          <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
            "{PRIMARY_MARKET_HIGHLIGHT}"
          </p>
        </div>
      </div>

      {/* 8 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TARGET_AUDIENCES.map((seg) => (
          <div
            key={seg.id}
            className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                {getSegmentIcon(seg.iconName)}
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">
                {seg.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {seg.description}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-medium text-blue-600">
              <span>Specific trade logic</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
