"use client";

import React from "react";

const headlines = [
  "🗞️ India\'s GDP growth rate for FY2025-26 estimated at 6.8% — Economic Survey",
  "🏛️ Parliament passes Digital Personal Data Protection Amendment Bill 2025",
  "🌿 India achieves 200 GW renewable energy capacity ahead of 2026 target",
  "🚀 ISRO successfully launches NISAR satellite in collaboration with NASA",
  "📚 NEP 2020 implementation: 85% of universities adopt credit framework",
  "🌊 India signs new Maritime Zones Act for EEZ enforcement",
  "💊 Ayushman Bharat scheme expanded to cover 70+ age group universally",
  "🏔️ Uttarakhand becomes first state to implement Uniform Civil Code",
  "🤝 India-ASEAN Free Trade Agreement 2.0 review completed",
  "⚖️ Supreme Court upholds constitutional validity of PMLA amendments",
];

export default function CurrentAffairsTicker() {
  const doubled = [...headlines, ...headlines];

  return (
    <section
      className="py-4 bg-navy-dark border-y-2 border-teal-primary overflow-hidden"
      aria-label="Current affairs ticker"
    >
      <div className="flex items-center">
        <div className="shrink-0 px-4 py-1.5 bg-teal-primary text-white text-xs font-800 tracking-widest uppercase z-10">
          LIVE
        </div>
        <div className="ticker-wrap flex-1 overflow-hidden">
          <div className="ticker-inner">
            {doubled?.map((headline, i) => (
              <span
                key={`headline-${i}`}
                className="text-xs font-600 text-slate-200 whitespace-nowrap"
                style={{ fontWeight: 600 }}
              >
                {headline}
                <span className="mx-8 text-teal-primary opacity-50">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}