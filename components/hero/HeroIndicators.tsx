'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_PRODUCT_SLIDES } from './heroData';

interface HeroIndicatorsProps {
  total?: number;
  activeIndex?: number;
  onChange?: (index: number) => void;
  className?: string;
}

export function HeroIndicators({
  total = HERO_PRODUCT_SLIDES.length,
  activeIndex = 0,
  onChange,
  className = '',
}: HeroIndicatorsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-label="Hero navigation rail"
      aria-orientation="vertical"
      role="tablist"
      className={`hero-indicators hidden md:flex flex-col items-center gap-2.5 p-1.5 rounded-full bg-white/60 backdrop-blur-lg border border-white/80 shadow-[0_4px_16px_rgba(0,0,0,0.04)] select-none ${className}`}
    >
      {Array.from({ length: total }).map((_, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={idx}
            role="tab"
            aria-selected={isActive}
            aria-label={`Show ${HERO_PRODUCT_SLIDES[idx]?.title ?? `service ${idx + 1}`}`}
            onClick={() => onChange?.(idx)}
            className="group relative flex items-center justify-center w-11 h-11 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <motion.span
              aria-hidden="true"
              className={`relative flex items-center justify-center w-4 h-4 rounded-full border-[1.5px] transition-colors duration-200 ${
                isActive ? 'border-[#006F65] bg-teal-50/50' : 'border-transparent bg-transparent'
              }`}
              animate={{ scale: isActive ? 1 : 0.72, opacity: isActive ? 1 : 0.78 }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 28 }}
            >
              <span className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                isActive ? 'bg-[#006F65]' : 'bg-slate-300 group-hover:bg-slate-500'
              }`} />
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}

