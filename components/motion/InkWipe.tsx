'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
  const waveTrackRef = useRef<HTMLDivElement>(null);
  const waveWaveRef = useRef<HTMLDivElement>(null);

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
    from === 'hero-split'
      ? 'linear-gradient(108deg, #041817 0%, #041817 34%, rgba(8, 40, 38, 0.85) 44%, #cde1e6 58%, #f6fafb 72%, #ffffff 100%)'
      : from === 'forest'
        ? 'var(--ink-forest-900)'
        : from === 'dark'
          ? 'var(--ink-950)'
          : from === 'cream'
            ? 'var(--cream-200)'
            : 'var(--canvas)';

  useEffect(() => {
    const trigger = containerRef.current;
    const wipeEl = wipeRef.current;
    const waveTrackEl = waveTrackRef.current;
    const waveWaveEl = waveWaveRef.current;
    if (!trigger || !wipeEl) return;

    let idleWaveTween: gsap.core.Tween | null = null;
    let horizontalWaveTween: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      const isReduced = getReducedMotion();

      if (isReduced) {
        // Reduced motion: 150ms opacity fade without scaling or drift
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
        return;
      }

      // 1. T1 Entrance Wipe: reveals wave boundary with subtle lateral ink flow
      gsap.fromTo(
        wipeEl,
        {
          scaleY: MOTION.waveDrift.revealScale,
          yPercent: MOTION.waveDrift.revealOffsetPercent,
          xPercent: flip ? 1.5 : -1.5,
          transformOrigin: flip ? 'top center' : 'bottom center',
        },
        {
          scaleY: 1,
          yPercent: 0,
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: 'top 95%',
            end: 'top 45%',
            scrub: 1,
          },
        }
      );

      // 2. Continuous Scroll-Linked Lateral Wave Drift across the entire boundary crossing
      if (waveTrackEl) {
        gsap.fromTo(
          waveTrackEl,
          {
            xPercent: flip ? 1.8 : -1.8,
            scaleX: 1.04, // 4% overscan ensures no lateral seam is revealed during drift
            transformOrigin: 'center center',
          },
          {
            xPercent: flip ? -1.8 : 1.8,
            scaleX: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }

      // 3. Continuous Horizontal Wavelike Animation (organic lateral tide swaying & liquid skew)
      if (waveWaveEl) {
        horizontalWaveTween = gsap.fromTo(
          waveWaveEl,
          {
            xPercent: flip ? 3.5 : -3.5,
            skewX: flip ? 1.5 : -1.5,
            scaleX: 1.08, // 8% overscan completely conceals edges during horizontal sway
            transformOrigin: 'center center',
          },
          {
            xPercent: flip ? -3.5 : 3.5,
            skewX: flip ? -1.5 : 1.5,
            scaleX: 1.08,
            duration: 4.8,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          }
        );

        // Pause if initially off-screen
        const rect = trigger.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
          horizontalWaveTween.pause();
        }
      }

      // 4. Subtle Idle Liquid Wave Breathing (organic vertical swell)
      const svgEl = (waveWaveEl ?? waveTrackEl ?? wipeEl).querySelector('svg');
      if (svgEl) {
        idleWaveTween = gsap.to(svgEl, {
          y: flip ? 4 : -4,
          scaleY: 1.025,
          transformOrigin: flip ? 'top center' : 'bottom center',
          duration: 4.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });

        // Pause if initially off-screen
        const rect = trigger.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
          idleWaveTween.pause();
        }
      }

      // Throttle continuous wave loops: only active when wave boundary is within the viewport
      ScrollTrigger.create({
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => {
          horizontalWaveTween?.play();
          idleWaveTween?.play();
        },
        onLeave: () => {
          horizontalWaveTween?.pause();
          idleWaveTween?.pause();
        },
        onEnterBack: () => {
          horizontalWaveTween?.play();
          idleWaveTween?.play();
        },
        onLeaveBack: () => {
          horizontalWaveTween?.pause();
          idleWaveTween?.pause();
        },
      });
    }, containerRef);

    // Pause idle wave loop when tab is hidden or backgrounded
    const handleVisibility = () => {
      if (document.hidden) {
        horizontalWaveTween?.pause();
        idleWaveTween?.pause();
      } else {
        const rect = trigger.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          horizontalWaveTween?.play();
          idleWaveTween?.play();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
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
      style={{ background: outgoingSceneColor }}
    >
      <div ref={wipeRef} className="w-full will-change-transform">
        <div ref={waveTrackRef} className="w-full will-change-transform">
          <div ref={waveWaveRef} className="w-full will-change-transform">
            <WaveDivider
              from={typeof from === 'string' ? from : 'canvas'}
              to={waveToToken}
              variant={variant}
              flip={flip}
              className="w-full block"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
