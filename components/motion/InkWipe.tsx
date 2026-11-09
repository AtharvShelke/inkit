'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { WaveDivider, WaveVariant } from '@/components/brand/WaveDivider';
import { SceneTheme } from './SceneContext';
import { getReducedMotion, MOTION, registerGsapPlugins } from '@/lib/motion';

registerGsapPlugins();

export interface InkWipeProps {
  from?: SceneTheme | string;
  to?: SceneTheme | string;
  variant?: WaveVariant;
  flip?: boolean;
  className?: string;
  id?: string;
}

export function InkWipe({
  from = 'light',
  to = 'forest',
  variant = 'a',
  flip = false,
  className = '',
  id,
}: InkWipeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  // Map scene theme to WaveDivider target token
  const waveToToken =
    to === 'forest'
      ? 'forest-900'
      : to === 'dark'
        ? 'ink-950'
        : to === 'cream'
          ? 'cream'
          : 'canvas';
  const outgoingSceneColor =
    from === 'forest'
      ? 'var(--ink-forest-900)'
      : from === 'dark'
        ? 'var(--ink-950)'
        : from === 'cream'
          ? 'var(--cream-200)'
          : 'var(--canvas)';

  useEffect(() => {
    const trigger = containerRef.current;
    const wipeEl = wipeRef.current;
    if (!trigger || !wipeEl) return;

    const ctx = gsap.context(() => {
      const isReduced = getReducedMotion();

      if (isReduced) {
        // Reduced motion: 150ms opacity fade without scaling
        gsap.fromTo(
          wipeEl,
          { opacity: 0.6 },
          {
            opacity: 1,
            duration: 0.15,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top 90%',
              end: 'top 60%',
              scrub: false,
            },
          }
        );
      } else {
        // T1: Wave SVG boundary wipes from flat/offset -> full wavy coverage scrubbed to scroll
        gsap.fromTo(
          wipeEl,
          {
            scaleY: MOTION.waveDrift.revealScale,
            yPercent: MOTION.waveDrift.revealOffsetPercent,
            transformOrigin: flip ? 'top center' : 'bottom center',
          },
          {
            scaleY: 1,
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top 95%',
              end: 'top 45%',
              scrub: 1,
            },
          }
        );
      }
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [flip]);

  return (
    <div
      ref={containerRef}
      id={id}
      aria-hidden="true"
      data-transition="T1-InkWipe"
      className={`relative w-full overflow-hidden select-none pointer-events-none -mb-[1px] ${className}`}
      style={{ backgroundColor: outgoingSceneColor }}
    >
      <div ref={wipeRef} className="w-full will-change-transform">
        <WaveDivider
          from={typeof from === 'string' ? from : 'canvas'}
          to={waveToToken}
          variant={variant}
          flip={flip}
          className="w-full block"
        />
      </div>
    </div>
  );
}
