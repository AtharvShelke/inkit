'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mascot } from '@/components/brand';
import { Eyebrow } from '@/components/brand';
import { registerGsapPlugins } from '@/lib/motion';

registerGsapPlugins();

interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  mascotPose?: 'wave' | 'idle' | 'think' | 'celebrate';
}

const STATS_DATA: StatItem[] = [
  { id: 'stat-consultants', target: 300, suffix: '', label: 'Consultants', mascotPose: 'wave' },
  { id: 'stat-packages', target: 30, suffix: '+', label: 'Packaged Solutions', mascotPose: 'think' },
  { id: 'stat-pocs', target: 45, suffix: '', label: 'POCs Delivered', mascotPose: 'idle' },
  { id: 'stat-clients', target: 50, suffix: '+', label: 'Enterprise Clients', mascotPose: 'celebrate' },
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
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const isReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isReducedMotion) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const animState = { val0: 0, val1: 0, val2: 0, val3: 0 };

      ScrollTrigger.create({
        trigger: container,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(animState, {
            val0: STATS_DATA[0].target,
            val1: STATS_DATA[1].target,
            val2: STATS_DATA[2].target,
            val3: STATS_DATA[3].target,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: () => {
              setCounts([
                Math.round(animState.val0),
                Math.round(animState.val1),
                Math.round(animState.val2),
                Math.round(animState.val3),
              ]);
            },
            onComplete: () => {
              setIsCompleted(true);
            },
          });
        },
      });
    }, container);

    return () => ctx.revert();
  }, [isReducedMotion]);

  const displayedCounts = isReducedMotion ? STATS_DATA.map((s) => s.target) : counts;
  const showCelebrate = isReducedMotion || isCompleted;

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Section Eyebrow */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <Eyebrow className="justify-center" textColor="text-teal-800">
          Proof of value solutions
        </Eyebrow>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight text-balance">
          Proven Enterprise Scale &amp; Delivery
        </h2>
      </div>

      {/* 4 Cream Tiles Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS_DATA.map((stat, idx) => (
          <div
            key={stat.id}
            className="group relative rounded-3xl bg-[#fdfbf7] border border-black/[0.08] p-7 sm:p-8 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1"
          >
            {/* Peeking Mascot Art in Top-Right Corner */}
            <div 
              aria-hidden="true"
              className="absolute -top-3 -right-3 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1"
            >
              <Mascot 
                state={showCelebrate ? 'celebrate' : (stat.mascotPose || 'idle')} 
                size={70} 
                lookAtPointer={true} 
              />
            </div>

            {/* Decorative Subtle Corner Aura */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#22A9A2]/10 to-transparent rounded-bl-full pointer-events-none" />

            {/* Count-up Metric Display (T5) */}
            <div className="relative pt-2">
              <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#004d40] tracking-tight block">
                {displayedCounts[idx]}
                <span className="text-[#22A9A2]">{stat.suffix}</span>
              </span>
              <p className="font-sans text-sm sm:text-base font-semibold text-slate-700 mt-2">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
