'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ArchitectureModule } from '@/lib/cms-types';

interface ArchitectureBlueprintProps {
  modules: ArchitectureModule[];
  title?: string;
}

export function ArchitectureBlueprint({
  modules,
  title = 'Solution architecture',
}: ArchitectureBlueprintProps) {
  const reducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!modules || modules.length === 0) return null;

  const active = modules[selectedIdx] || modules[0];

  return (
    <div className="border-t border-b border-slate-200 py-10 sm:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1924]">
          {title}
        </h3>
        <span className="text-sm text-slate-500">
          {modules.length} core layers
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Clean stacked layer index */}
        <div className="lg:col-span-5 divide-y divide-slate-200 border-t border-b border-slate-200">
          {modules.map((mod, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={`${mod.title}-${idx}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                aria-pressed={isSelected}
                className={`relative w-full text-left py-4 pl-5 pr-3 transition-colors cursor-pointer flex items-baseline gap-4 ${
                  isSelected ? 'text-[#0B1924]' : 'text-slate-500 hover:text-[#0B1924]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="arch-layer-bar"
                    className="absolute left-0 top-3 bottom-3 w-[2px] bg-[#08766E]"
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <span className="font-mono text-xs tabular-nums shrink-0 text-[#08766E]">
                  0{idx + 1}
                </span>
                <span className="text-sm sm:text-base font-semibold leading-snug">
                  {mod.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active layer detail */}
        <div className="lg:col-span-7 lg:pl-6 min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIdx}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <h4 className="font-display text-xl sm:text-2xl font-bold text-[#0B1924] tracking-tight">
                {active.title}
              </h4>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {active.description}
              </p>

              {active.highlights && active.highlights.length > 0 && (
                <ul className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-800">
                  {active.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-[#08766E] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
