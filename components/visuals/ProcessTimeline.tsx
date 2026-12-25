'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import type { SapActivateStage } from '@/lib/cms-types';

interface ProcessTimelineProps {
  stages: SapActivateStage[];
  heading?: string;
}

export function ProcessTimeline({
  stages,
  heading = 'SAP Activate Delivery Roadmap',
}: ProcessTimelineProps) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  if (!stages || stages.length === 0) return null;

  const active = stages[activeIdx] || stages[0];
  const progressPct = ((activeIdx + 1) / stages.length) * 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1924] tracking-tight">
          {heading}
        </h3>
        <span className="text-xs font-mono text-[#08766E] font-semibold">
          Stage 0{active.step} of 0{stages.length} · {active.phase}
        </span>
      </div>

      {/* Progress Track & Interactive Stepper Nodes */}
      <div className="relative">
        <div className="hidden sm:block absolute top-5 left-0 right-0 h-[2px] bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#08766E]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 relative z-10">
          {stages.map((stage, idx) => {
            const isActive = idx === activeIdx;
            const isCompleted = idx < activeIdx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex flex-col items-start sm:items-center gap-2 p-2.5 sm:p-1 rounded-lg sm:rounded-none transition-all cursor-pointer text-left sm:text-center border sm:border-0 ${
                  isActive
                    ? 'bg-[#EFF8F7] sm:bg-transparent border-[#22A9A2]'
                    : 'bg-white sm:bg-transparent border-slate-200'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold border-2 transition-all ${
                    isActive
                      ? 'bg-[#08766E] border-[#08766E] text-white scale-105'
                      : isCompleted
                        ? 'bg-[#EFF8F7] border-[#22A9A2] text-[#08766E]'
                        : 'bg-white border-slate-300 text-slate-600 hover:border-[#22A9A2]'
                  }`}
                >
                  0{stage.step}
                </span>
                <span
                  className={`text-xs font-semibold leading-tight ${
                    isActive ? 'text-[#08766E]' : 'text-slate-700'
                  }`}
                >
                  {stage.phase}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Synchronized Stage Detail Panel */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.step}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
          >
            <div className="lg:col-span-7 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#08766E] font-semibold">
                Phase 0{active.step} · {active.phase}
              </div>
              <h4 className="font-display text-lg font-bold text-[#0B1924]">
                {active.headline}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {active.description}
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-6 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Key Deliverables
              </div>
              <ul className="space-y-1.5">
                {active.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
