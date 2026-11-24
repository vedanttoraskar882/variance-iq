import React from "react";
import { GraduationCap, Briefcase, Wrench, ShieldCheck } from "lucide-react";
import { FOUNDER_INFO } from "../data/about";

export const FounderProfile: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-8 sm:p-10 lg:p-12 border border-slate-200/90 shadow-xl relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-teal-500 to-blue-700" />

      <div className="space-y-8">
        
        {/* Top Header: Founder designation without any photo placeholder */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              Leadership & Domain Foundation
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {FOUNDER_INFO.name}
            </h3>
            <p className="text-base font-semibold text-teal-700 mt-0.5">
              {FOUNDER_INFO.title}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 border border-slate-200">
              ACCA Part-Qualified (9/13 completed)
            </span>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200">
              MSc FinTech
            </span>
          </div>
        </div>

        {/* Biography */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
            Domain Experience & Motivation
          </h4>
          <p className="text-base text-slate-700 leading-relaxed font-normal">
            {FOUNDER_INFO.biography}
          </p>
        </div>

        {/* Qualifications & Experience 2-col Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
          
          {/* Qualifications */}
          <div className="space-y-3 bg-slate-50/70 p-6 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              <span>Education & Qualifications</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-600">
              {FOUNDER_INFO.qualifications.map((q, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 text-[11px] text-slate-500 italic">
              <strong>MSc Dissertation:</strong> "{FOUNDER_INFO.dissertation}"
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3 bg-slate-50/70 p-6 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Briefcase className="w-4 h-4 text-teal-600" />
              <span>Finance & Operational Roles</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-600">
              {FOUNDER_INFO.experience.map((exp, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 flex-shrink-0" />
                  <div>
                    <strong className="text-slate-800">{exp.role}</strong>
                    <span className="text-slate-500"> — {exp.company}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Core Expertise Badges */}
        <div className="pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Core Financial & Analytical Capabilities
          </h4>
          <div className="flex flex-wrap gap-2">
            {FOUNDER_INFO.coreExpertise.map((item, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Technical Systems */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Wrench className="w-3.5 h-3.5 text-slate-600" />
            <span>Systems Proficiency:</span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-600">
            {FOUNDER_INFO.technicalTools.map((tool, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md bg-blue-50/80 border border-blue-200 text-blue-900 font-medium"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
