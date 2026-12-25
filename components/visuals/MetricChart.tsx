'use client';

import React from 'react';
import type { ServiceImpactMetric } from '@/lib/cms-types';

interface MetricChartProps {
  items: ServiceImpactMetric[];
}

export function MetricChart({ items }: MetricChartProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
      {items.slice(0, 4).map((item, idx) => (
        <div key={`${item.label}-${idx}`} className="py-6 px-4 first:pl-0 last:pr-0 space-y-1.5">
          <div
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1924] tabular-nums"
            data-numeric="true"
          >
            {item.metric}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-snug">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
