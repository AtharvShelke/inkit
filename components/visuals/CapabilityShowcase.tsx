'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ServiceCapabilityCard } from '@/lib/cms-types';
import type { DomainTheme } from './domainVisuals';

interface CapabilityShowcaseProps {
  capabilities: ServiceCapabilityCard[];
  features?: string[];
  theme: DomainTheme;
  serviceTitle: string;
}

export function CapabilityShowcase({
  capabilities,
  features = [],
  serviceTitle,
}: CapabilityShowcaseProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const items: ServiceCapabilityCard[] =
    capabilities.length > 0
      ? capabilities
      : features.slice(0, 6).map((f) => ({
          title: f,
          desc: `Enterprise capability delivered as part of ${serviceTitle}.`,
        }));

  if (items.length === 0) return null;

  const active = items[activeIndex] || items[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left: Clean Editorial Tab List */}
      <div
        className="lg:col-span-5 divide-y divide-slate-200 border-t border-b border-slate-200"
        role="tablist"
        aria-label="Core capabilities"
      >
        {items.map((cap, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={`${cap.title}-${idx}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`relative w-full text-left py-4 pl-5 pr-2 transition-colors cursor-pointer flex items-baseline gap-4 ${
                isActive ? 'text-[#0B1924]' : 'text-slate-500 hover:text-[#0B1924]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="capability-active-line"
                  className="absolute left-0 top-3 bottom-3 w-[2px] bg-[#08766E]"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              <span className="font-mono text-xs tabular-nums shrink-0 text-[#08766E]">
                0{idx + 1}
              </span>
              <span className="text-sm sm:text-base font-semibold leading-snug">
                {cap.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Focused Architectural Copy & Quiet Progress Bar */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-7 sm:p-9 space-y-6">
        <div className="h-[2px] w-full bg-slate-100 overflow-hidden" aria-hidden="true">
          <motion.div
            className="h-full bg-[#08766E]"
            initial={false}
            animate={{ width: `${((activeIndex + 1) / items.length) * 100}%` }}
            transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1924] tracking-tight">
              {active.title}
            </h3>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              {active.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
