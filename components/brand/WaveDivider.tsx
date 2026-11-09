'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export type WaveVariant = 'a' | 'b' | 'c';

export interface WaveDividerProps {
  from?: string; // e.g. "canvas" | "cream"
  to?: string;   // e.g. "forest-700" | "forest-900" | "mint"
  variant?: WaveVariant;
  className?: string;
  flip?: boolean;
}

// 3 authentic layered wave geometry sets (overscanned from x=-150 to x=3150, y=165 for flush seam)
const WAVE_PATHS = {
  a: {
    back: 'M-150,45 C450,110 850,-15 1300,55 C1750,125 2150,20 2600,65 C2800,85 2980,105 3150,120 L3150,165 L-150,165 Z',
    mid: 'M-150,70 C520,135 980,15 1450,85 C1920,155 2350,50 2750,95 C2880,110 3020,125 3150,135 L3150,165 L-150,165 Z',
    front: 'M-150,95 C650,155 1200,20 1610,90 C2020,160 2360,75 2605,100 C2780,115 2960,135 3150,150 L3150,165 L-150,165 Z',
  },
  b: {
    back: 'M-150,30 C600,120 1100,-10 1600,50 C2100,110 2500,20 3150,80 L3150,165 L-150,165 Z',
    mid: 'M-150,60 C550,140 1150,20 1700,90 C2250,160 2650,60 3150,110 L3150,165 L-150,165 Z',
    front: 'M-150,90 C500,150 1200,40 1800,110 C2300,170 2700,90 3150,130 L3150,165 L-150,165 Z',
  },
  c: {
    back: 'M-150,50 C400,90 900,20 1400,60 C1900,100 2400,30 3150,70 L3150,165 L-150,165 Z',
    mid: 'M-150,75 C450,115 950,45 1500,85 C2050,125 2550,55 3150,95 L3150,165 L-150,165 Z',
    front: 'M-150,100 C500,135 1050,65 1600,105 C2150,145 2650,80 3150,120 L3150,165 L-150,165 Z',
  },
};

export function WaveDivider({
  from = 'canvas',
  to = 'forest-700',
  variant = 'a',
  className = '',
  flip = false,
}: WaveDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const backWaveRef = useRef<SVGPathElement>(null);
  const midWaveRef = useRef<SVGPathElement>(null);
  const frontWaveRef = useRef<SVGPathElement>(null);

  const paths = WAVE_PATHS[variant] || WAVE_PATHS.a;
  const morphVariant: WaveVariant = variant === 'a' ? 'b' : variant === 'b' ? 'c' : 'a';
  const morphPaths = WAVE_PATHS[morphVariant];

  const isReduced = typeof window !== 'undefined' ? getReducedMotion() : false;

  // Resolve palette layers dynamically from tokens
  const isMintTarget = to === 'mint';
  const backFill = isMintTarget ? '#e6f6f4' : '#cfe6d3';
  const midFill = isMintTarget ? '#cfe6d3' : '#5b9a6f';
  const frontFill = isMintTarget ? '#b5dac0' : to === 'forest-900' ? '#1f3d2b' : '#3f7a55';

  // Horizontal scroll drift with ScrollTrigger scrub: 1
  useGSAP(
    () => {
      if (getReducedMotion() || !containerRef.current) return;

      const trigger = containerRef.current;

      // 1. Back wave drifts left-to-right
      if (backWaveRef.current) {
        gsap.fromTo(
          backWaveRef.current,
          { x: -50 },
          {
            x: 50,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      // 2. Mid wave drifts right-to-left
      if (midWaveRef.current) {
        gsap.fromTo(
          midWaveRef.current,
          { x: 45 },
          {
            x: -45,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      // 3. Front wave subtle parallax
      if (frontWaveRef.current) {
        gsap.fromTo(
          frontWaveRef.current,
          { x: -20 },
          {
            x: 20,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    },
    { scope: containerRef, dependencies: [variant] }
  );

  return (
    <div
      ref={containerRef}
      data-from={from}
      data-to={to}
      className={`w-full overflow-hidden leading-none pointer-events-none select-none relative z-10 -bottom-[1px] ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 3000 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ width: '100%' }}
        className="h-16 sm:h-20 lg:h-24 block will-change-transform max-w-full"
      >
        {/* Layer 1: Mint wave (back) */}
        <path
          ref={backWaveRef}
          d={paths.back}
          fill={backFill}
          fillOpacity="0.85"
        />

        {/* Layer 2: Forest-500 wave (mid) */}
        <path
          ref={midWaveRef}
          d={paths.mid}
          fill={midFill}
          fillOpacity="0.7"
        />

        {/* Layer 3: Forest-700 wave (front, seamless into Scene 2) */}
        <path
          ref={frontWaveRef}
          d={paths.front}
          fill={frontFill}
        />
      </svg>
    </div>
  );
}
