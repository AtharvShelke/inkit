'use client';

import React from 'react';
import { AnimatedCounter } from './AnimatedCounter';

export interface MetricItem {
  value: string;
  label: string;
  sub?: string;
}

export function MetricStrip({
  items,
  active,
  className = '',
}: {
  items: MetricItem[];
  active?: boolean;
  className?: string;
}) {
  if (!items || items.length === 0) return null;

  const colsClass =
    items.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : 'grid-cols-2 lg:grid-cols-4';

  return (
    <div
      className={`grid ${colsClass} divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-y border-white/10 py-4 text-center sm:text-left ${className}`}
    >
      {items.map((item, idx) => (
        <div key={idx} className="py-2.5 sm:py-0 px-4 space-y-1">
          <AnimatedCounter
            value={item.value}
            active={active}
            className="text-2xl sm:text-3xl font-extrabold font-mono text-[#54F0E4] block tracking-tight"
          />
          <div className="text-xs sm:text-sm font-semibold text-white">{item.label}</div>
          {item.sub && <div className="text-xs text-slate-400">{item.sub}</div>}
        </div>
      ))}
    </div>
  );
}
