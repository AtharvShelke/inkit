'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eyebrow, FingerprintMark } from '@/components/brand';
import { registerGsapPlugins } from '@/lib/motion';
import { trustSignals } from '@/data/company';

registerGsapPlugins();

interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
}

const STATS_DATA: StatItem[] = [
  ...trustSignals.stats.map((stat, index) => ({
    id: `stat-${index}`,
    target: Number.parseInt(stat.value, 10),
    suffix: stat.value.endsWith('+') ? '+' : '',
    label: stat.label,
  })),
];

function useReducedMotion(): boolean {
  const subscribe = useCallback((callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
  }, []);

  const getSnapshot = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function StatsTiles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const isReducedMotion = useReducedMotion();

  // Count-up animation on scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container || isReducedMotion) {
      setCounts(STATS_DATA.map((s) => s.target));
      return;
    }

    const ctx = gsap.context(() => {
      const targets = STATS_DATA.map((s) => s.target);
      const tweenObj = { val0: 0, val1: 0, val2: 0, val3: 0 };

      ScrollTrigger.create({
        trigger: container,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(tweenObj, {
            val0: targets[0],
            val1: targets[1],
            val2: targets[2],
            val3: targets[3],
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: () => {
              setCounts([
                Math.round(tweenObj.val0),
                Math.round(tweenObj.val1),
                Math.round(tweenObj.val2),
                Math.round(tweenObj.val3),
              ]);
            },
          });
        },
      });
    }, container);

    return () => ctx.revert();
  }, [isReducedMotion]);

  const displayedCounts = isReducedMotion ? STATS_DATA.map((s) => s.target) : counts;

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Section Eyebrow */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <Eyebrow className="justify-center" variant="dark">
          Proof of value solutions
        </Eyebrow>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#F4F7FA] tracking-tight text-balance">
          Proven Enterprise Scale &amp; Delivery
        </h2>
      </div>

      {/* 4 Spatial Midnight Tiles Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS_DATA.map((stat, idx) => (
          <div
            key={stat.id}
            className="group relative rounded-3xl bg-[#0B1928]/85 backdrop-blur-xl border border-white/[0.08] hover:border-[#22A9A2]/40 p-7 sm:p-8 overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.6),0_0_20px_rgba(34,169,162,0.15)] transition-all duration-300 hover:-translate-y-1"
          >
            {/* Directional Top Rim Highlight */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
            />

            {/* Watermark Fingerprint Ridge Art in Top-Right Corner */}
            <div 
              aria-hidden="true"
              className="absolute -top-2 -right-2 w-16 h-16 pointer-events-none opacity-20 group-hover:opacity-40 transition-all duration-500 group-hover:scale-110"
            >
              <FingerprintMark size={56} glow={true} />
            </div>

            {/* Decorative Subtle Corner Aura */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#22A9A2]/15 to-transparent rounded-bl-full pointer-events-none" />

            {/* Count-up Metric Display (T5) */}
            <div className="relative pt-2">
              <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F4F7FA] tracking-tight block">
                {displayedCounts[idx]}
                <span className="text-[#22A9A2]">{stat.suffix}</span>
              </span>
              <p className="font-sans text-sm sm:text-base font-semibold text-slate-300 mt-2">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
