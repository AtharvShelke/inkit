'use client';

import React from 'react';
import { HERO_STATS } from './heroData';

interface HeroStatsProps {
  className?: string;
}

export function HeroStats({ className = '' }: HeroStatsProps) {
  return (
    <div
      className={`hero-stats flex items-center gap-6 sm:gap-8 lg:gap-10 select-none ${className}`}
      aria-label="Key enterprise metrics"
    >
      {HERO_STATS.map((stat, idx) => (
        <React.Fragment key={stat.label}>
          {idx > 0 && (
            <div className="w-[1px] h-7 bg-slate-300/50" aria-hidden="true" />
          )}
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl lg:text-[2rem] font-display font-semibold text-[#101B2E] tracking-[-0.03em] leading-none">
              {stat.value}
            </span>
            <span className="text-[11px] font-display font-medium uppercase tracking-[0.14em] text-[#344C60] mt-1.5 whitespace-nowrap">
              {stat.label}
            </span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

