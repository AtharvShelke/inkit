'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface BeforeAfterFlowProps {
  challenges: string[];
  outcomes: string[];
  serviceTitle?: string;
}

export function BeforeAfterFlow({
  challenges,
  outcomes,
}: BeforeAfterFlowProps) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const safeChallenges = challenges.slice(0, 5);
  const safeOutcomes = outcomes.slice(0, 5);
  const maxRows = Math.max(safeChallenges.length, safeOutcomes.length);

  if (maxRows === 0) return null;

  return (
    <div className="border-t border-slate-200">
      <div className="hidden md:grid md:grid-cols-[1fr_48px_1fr] gap-4 py-3 border-b border-slate-200 text-xs font-medium uppercase tracking-[0.06em] text-slate-500">
        <span>Before</span>
        <span aria-hidden="true" />
        <span className="text-[#08766E]">After</span>
      </div>

      <div className="divide-y divide-slate-200">
        {Array.from({ length: maxRows }).map((_, idx) => {
          const challenge = safeChallenges[idx];
          const outcome = safeOutcomes[idx];
          const isDimmed = activeIdx !== null && activeIdx !== idx;

          return (
            <motion.div
              key={idx}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: reducedMotion ? 0 : idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              className={`grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] gap-2 md:gap-4 py-5 items-baseline transition-opacity duration-200 ${
                isDimmed ? 'opacity-45' : 'opacity-100'
              }`}
            >
              <p className="text-sm text-slate-600 leading-relaxed">
                {challenge || 'Fragmented processes and manual handoffs'}
              </p>

              <div className="hidden md:flex justify-center text-slate-300" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </div>

              <p className="text-sm sm:text-[15px] text-[#0B1924] font-medium leading-relaxed">
                {outcome || 'Streamlined, governed enterprise execution'}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
