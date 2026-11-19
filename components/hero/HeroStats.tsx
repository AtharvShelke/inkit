'use client';

import React, { useEffect, useState, useRef } from 'react';
import { HERO_STATS } from './heroData';
import { getReducedMotion } from '@/lib/motion';

interface HeroStatsProps {
  className?: string;
}

interface ParsedStat {
  target: number;
  suffix: string;
  prefix: string;
  label: string;
}

const PARSED_STATS: ParsedStat[] = HERO_STATS.map((s) => {
  const match = s.value.match(/([^\d]*)(\d+)([^\d]*)/);
  return {
    prefix: match ? match[1] : '',
    target: match ? parseInt(match[2], 10) : 0,
    suffix: match ? match[3] : '',
    label: s.label,
  };
});

export function HeroStats({ className = '' }: HeroStatsProps) {
  // Consistently initialize with target values on both server & client to prevent hydration mismatch
  const [counts, setCounts] = useState<number[]>(() =>
    PARSED_STATS.map((s) => s.target)
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (hasAnimatedRef.current) return;
    const isReduced = getReducedMotion();
    const hasSeen =
      typeof window !== 'undefined' &&
      sessionStorage.getItem('inkit_intro_v4_seen') === '1';

    if (isReduced || hasSeen) {
      hasAnimatedRef.current = true;
      return;
    }

    // Counting-up animation on first view (starting around 1.8s)
    hasAnimatedRef.current = true;
    let animationFrameId: number;

    const delayTimeout = setTimeout(() => {
      // Reset to 0 just before counting up
      setCounts(PARSED_STATS.map(() => 0));

      const startTime = performance.now();
      const duration = 1400; // 1.4s buttery count-up

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);

        setCounts(
          PARSED_STATS.map((s) => Math.round(s.target * easeOut))
        );

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(tick);
        }
      };

      animationFrameId = requestAnimationFrame(tick);
    }, 2100);

    return () => {
      clearTimeout(delayTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className={`hero-stats grid grid-cols-3 sm:flex items-baseline gap-2 sm:gap-6 lg:gap-8 select-none w-full sm:w-auto ${className}`}
      aria-label="Key enterprise metrics"
    >
      {PARSED_STATS.map((stat, idx) => (
        <React.Fragment key={stat.label}>
          {idx > 0 && (
            <div
              className="hidden sm:block w-[1px] h-8 sm:h-9 bg-white/10 shrink-0 self-center"
              aria-hidden="true"
            />
          )}
          <div className="flex flex-col text-center sm:text-left">
            <span className="font-display tabular-nums text-2xl sm:text-3xl lg:text-[2.65rem] font-bold text-[#F4F7F6] tracking-[-0.03em] leading-none">
              {stat.prefix}
              {counts[idx]}
              {stat.suffix}
            </span>
            <span className="text-[8px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.08em] sm:tracking-[0.14em] text-slate-400/90 mt-1 sm:mt-1.5 whitespace-normal sm:whitespace-nowrap leading-tight">
              {stat.label}
            </span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
