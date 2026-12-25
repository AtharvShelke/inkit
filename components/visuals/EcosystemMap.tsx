'use client';

import React from 'react';

interface EcosystemMapProps {
  coreLabel: string;
  technologies: string[];
  integrationPillars: string[];
  industries: string[];
}

export function EcosystemMap({
  technologies,
  integrationPillars,
  industries,
}: EcosystemMapProps) {
  const uniqueTech = Array.from(new Set(technologies)).slice(0, 10);
  const uniquePillars = Array.from(
    new Set(integrationPillars.filter((p) => !uniqueTech.includes(p)))
  ).slice(0, 8);
  const uniqueIndustries = Array.from(new Set(industries)).slice(0, 10);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 border-t border-slate-200 pt-8">
      <div className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#08766E]">
          Platform Stack
        </h3>
        <ul className="divide-y divide-slate-200/80 border-t border-slate-200/80">
          {uniqueTech.map((item, i) => (
            <li key={i} className="py-2.5 text-sm text-[#0B1924]">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {uniquePillars.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#08766E]">
            Integration Pillars
          </h3>
          <ul className="divide-y divide-slate-200/80 border-t border-slate-200/80">
            {uniquePillars.map((item, i) => (
              <li key={i} className="py-2.5 text-sm text-[#0B1924]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#08766E]">
          Industries Served
        </h3>
        <ul className="divide-y divide-slate-200/80 border-t border-slate-200/80">
          {uniqueIndustries.map((item, i) => (
            <li key={i} className="py-2.5 text-sm text-[#0B1924]">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
