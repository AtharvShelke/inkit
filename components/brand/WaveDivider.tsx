'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion, MOTION } from '@/lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export type WaveVariant = 'a' | 'b' | 'c';

export interface WaveDividerProps {
  from?: string;
  to?: string;
  variant?: WaveVariant;
  className?: string;
  flip?: boolean;
}

// Layered paths overscan the viewBox so the edges stay covered at every viewport width.
const WAVE_PATHS = {
  a: {
    // Each layer follows the same curve with a fixed vertical offset. Keeping
    // their control points in lockstep prevents the bands from crossing.
    back: 'M-150,42 C450,58 850,20 1300,38 C1750,56 2150,24 2600,42 C2800,50 2980,58 3150,66 L3150,165 L-150,165 Z',
    mid: 'M-150,58 C450,74 850,36 1300,54 C1750,72 2150,40 2600,58 C2800,66 2980,74 3150,82 L3150,165 L-150,165 Z',
    front: 'M-150,74 C450,90 850,52 1300,70 C1750,88 2150,56 2600,74 C2800,82 2980,90 3150,98 L3150,165 L-150,165 Z',
  },
  b: {
    back: 'M-150,38 C600,62 1100,18 1600,42 C2100,66 2500,30 3150,58 L3150,165 L-150,165 Z',
    mid: 'M-150,54 C600,78 1100,34 1600,58 C2100,82 2500,46 3150,74 L3150,165 L-150,165 Z',
    front: 'M-150,70 C600,94 1100,50 1600,74 C2100,98 2500,62 3150,90 L3150,165 L-150,165 Z',
  },
  c: {
    back: 'M-150,44 C400,56 900,26 1400,44 C1900,62 2400,32 3150,50 L3150,165 L-150,165 Z',
    mid: 'M-150,60 C400,72 900,42 1400,60 C1900,78 2400,48 3150,66 L3150,165 L-150,165 Z',
    front: 'M-150,76 C400,88 900,58 1400,76 C1900,94 2400,64 3150,82 L3150,165 L-150,165 Z',
  },
};

const SCENE_COLORS: Record<string, string> = {
  canvas: 'var(--canvas)',
  light: 'var(--canvas)',
  cream: 'var(--cream-200)',
  'cream-200': 'var(--cream-200)',
  mint: 'var(--ink-mint-200)',
  forest: 'var(--ink-forest-900)',
  'forest-900': 'var(--ink-forest-900)',
  'forest-700': 'var(--ink-forest-700)',
  dark: 'var(--ink-950)',
  'ink-950': 'var(--ink-950)',
};

function sceneColor(theme: string): string {
  return SCENE_COLORS[theme] ?? 'var(--canvas)';
}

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

  // Keep the three branded layers intact while the front layer resolves to
  // the incoming scene. The wrapper stays the outgoing color above the wave.
  const backFill = 'var(--ink-teal-100)';
  const midFill = 'var(--ink-forest-500)';
  const frontFill = sceneColor(to);
  const fromFill = sceneColor(from);

  // Horizontal scroll drift with ScrollTrigger scrub: 1
  useGSAP(
    () => {
      if (getReducedMotion() || !containerRef.current) return;

      const trigger = containerRef.current;

      // The three bands move at different speeds and depths as this boundary
      // crosses the viewport. All animated properties remain transforms.
      if (backWaveRef.current) {
        gsap.fromTo(
          backWaveRef.current,
          { x: -MOTION.waveDrift.back, y: -MOTION.waveDrift.backY },
          {
            x: MOTION.waveDrift.back,
            y: MOTION.waveDrift.backY,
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

      if (midWaveRef.current) {
        gsap.fromTo(
          midWaveRef.current,
          { x: MOTION.waveDrift.mid, y: MOTION.waveDrift.midY },
          {
            x: -MOTION.waveDrift.mid,
            y: -MOTION.waveDrift.midY,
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

      if (frontWaveRef.current) {
        gsap.fromTo(
          frontWaveRef.current,
          { x: -MOTION.waveDrift.front, y: -MOTION.waveDrift.frontY },
          {
            x: MOTION.waveDrift.front,
            y: MOTION.waveDrift.frontY,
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
      style={{ backgroundColor: fromFill }}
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
        />

        {/* Layer 2: Forest-500 wave (mid) */}
        <path
          ref={midWaveRef}
          d={paths.mid}
          fill={midFill}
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
