'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { experienceLifecycle, ExperienceState } from './ExperienceLifecycle';

export function CinematicIntro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const orbitalRingsRef = useRef<HTMLDivElement>(null);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const lifecycleState = useSyncExternalStore(
    (callback) => experienceLifecycle.subscribe(callback),
    () => experienceLifecycle.getState(),
    () => 'INITIALIZING' as ExperienceState
  );

  useEffect(() => {
    if (!mounted) return;

    // Check bypass criteria: reduced motion, Playwright screenshot runner, or returning visitor
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isScreenshot =
      (window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
      process.env.NEXT_PUBLIC_SCREENSHOT === '1';
    const disableIntro = window.location.search.includes('intro=0');
    const forceIntro = !disableIntro && (window.location.search.includes('intro=1') || window.location.search.includes('forceIntro'));
    const isReload =
      (window.performance?.getEntriesByType?.('navigation')?.[0] as PerformanceNavigationTiming)?.type === 'reload' ||
      window.performance?.navigation?.type === 1;

    const seen = !forceIntro && !isReload && sessionStorage.getItem('inkit_intro_v5_seen') === '1';

    if (disableIntro || (!forceIntro && (seen || isReduced || isScreenshot))) {
      document.documentElement.classList.add('ink-intro-bypassed');
      const initialCurtain = document.getElementById('ink-initial-curtain');
      if (initialCurtain) {
        initialCurtain.style.display = 'none';
        initialCurtain.remove();
      }
      experienceLifecycle.skipToInteractive();
      return;
    }

    // Mark pre-hydration curtain as ready to hand over to dynamic intro
    const initialCurtain = document.getElementById('ink-initial-curtain');
    if (initialCurtain) {
      initialCurtain.style.display = 'none';
      initialCurtain.remove();
    }

    // Signal assets ready to state machine
    experienceLifecycle.notifyAssetsReady();

    const container = containerRef.current;
    if (!container) return;

    const ridges = container.querySelectorAll<SVGPathElement>('.intro-ridge');
    const rings = container.querySelectorAll<SVGCircleElement>('.intro-orbital-ring');

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('inkit_intro_v5_seen', '1');
        document.documentElement.classList.add('ink-intro-bypassed');
        experienceLifecycle.notifyIntroSequenceFinished();
      },
    });

    // =========================================================================
    // Phase A — Spatial emergence (0–700ms)
    // Deep spatial midnight environment, subtle atmospheric light, emissive ridge sweep
    // =========================================================================
    tl.set(container, { opacity: 1, pointerEvents: 'auto' })
      .set(markRef.current, { scale: 0.9, opacity: 0, y: 10 })
      .set(brandRef.current, { opacity: 0, y: 15, filter: 'blur(8px)' })
      .set(glowRef.current, { opacity: 0, scale: 0.8 });

    tl.to(glowRef.current, {
      opacity: 0.65,
      scale: 1.15,
      duration: 0.7,
      ease: 'power2.out',
    }, 0.05);

    tl.to(markRef.current, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.65,
      ease: 'power2.out',
    }, 0.1);

    // Staggered ridge ignition along the 16 biometric ridges
    if (ridges.length > 0) {
      tl.to(ridges, {
        fill: '#65DCD0',
        opacity: 1,
        duration: 0.45,
        stagger: {
          each: 0.025,
          from: 'center',
        },
        ease: 'power1.out',
      }, 0.15);

      tl.to(ridges, {
        fill: '#22A9A2',
        duration: 0.35,
        stagger: {
          each: 0.02,
          from: 'center',
        },
        ease: 'power1.inOut',
      }, 0.45);
    }

    // =========================================================================
    // Phase B — Planetary formation (700–1600ms)
    // Illuminate signature teal rim light, subtle orbital paths, ambient motes
    // =========================================================================
    if (rings.length > 0) {
      tl.to(rings, {
        opacity: 0.4,
        strokeDashoffset: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power2.out',
      }, 0.7);
    }

    tl.to(glowRef.current, {
      opacity: 0.85,
      scale: 1.35,
      duration: 0.9,
      ease: 'sine.inOut',
    }, 0.7);

    // =========================================================================
    // Phase C — Brand identification (1600–2400ms)
    // Reveal authentic INK IT Solutions logo & typographic brand statement
    // =========================================================================
    tl.to(brandRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.75,
      ease: 'power2.out',
    }, 1.55);

    // =========================================================================
    // Phase D — Transition into the homepage (2400–3200ms)
    // Dissolve into hero composition, curtain fades with clear spatial separation
    // =========================================================================
    tl.to(markRef.current, {
      scale: 1.08,
      y: -15,
      opacity: 0,
      filter: 'blur(10px)',
      duration: 0.7,
      ease: 'power2.in',
    }, 2.4);

    tl.to(brandRef.current, {
      opacity: 0,
      y: -10,
      filter: 'blur(6px)',
      duration: 0.55,
      ease: 'power2.in',
    }, 2.5);

    tl.to(container, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
    }, 2.7);

    // Allow user click to skip if they wish
    const handleSkip = () => {
      tl.timeScale(3);
    };
    container.addEventListener('click', handleSkip, { once: true });

    return () => {
      tl.kill();
      container.removeEventListener('click', handleSkip);
    };
  }, [mounted]);

  // Remove completely from DOM when interactive
  if (lifecycleState === 'INTERACTIVE') {
    return null;
  }

  return (
    <div
      ref={containerRef}
      id="cinematic-intro-stage"
      aria-label="Experience Loading Stage"
      className="fixed inset-0 z-[99999] bg-[#050B17] flex flex-col items-center justify-center select-none overflow-hidden transition-opacity duration-500 pointer-events-auto cursor-pointer"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        backgroundColor: '#050B17',
      }}
    >
      {/* Volumetric Radial Glow Backdrop */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute w-[440px] h-[440px] sm:w-[620px] sm:h-[620px] rounded-full pointer-events-none will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(34, 169, 162, 0.32) 0%, rgba(20, 45, 56, 0.18) 45%, transparent 70%)',
          filter: 'blur(32px)',
        }}
      />

      {/* Orbital Ring Geometry */}
      <div
        ref={orbitalRingsRef}
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <svg
          viewBox="0 0 600 600"
          className="w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] opacity-75"
        >
          <ellipse
            cx="300"
            cy="300"
            rx="210"
            ry="75"
            className="intro-orbital-ring"
            fill="none"
            stroke="rgba(34, 169, 162, 0.45)"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            transform="rotate(-25 300 300)"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="260"
            ry="95"
            className="intro-orbital-ring"
            fill="none"
            stroke="rgba(56, 189, 248, 0.35)"
            strokeWidth="1"
            strokeDasharray="4 6"
            transform="rotate(35 300 300)"
          />
        </svg>
      </div>

      {/* Biometric Mark & 16 Ridges */}
      <div
        ref={markRef}
        className="relative z-10 flex flex-col items-center justify-center will-change-transform"
      >
        <svg
          viewBox="2 0 42 43"
          className="w-24 h-24 sm:w-32 sm:h-32 block relative z-10 drop-shadow-[0_0_24px_rgba(34,169,162,0.55)]"
          shapeRendering="geometricPrecision"
        >
          {FINGERPRINT_RIDGES.map((ridge) => (
            <path
              key={ridge.id}
              d={ridge.d}
              className="intro-ridge transition-colors duration-300"
              fill="#22A9A2"
              shapeRendering="geometricPrecision"
            />
          ))}
        </svg>
      </div>

      {/* Brand Identification */}
      <div
        ref={brandRef}
        className="relative z-10 mt-7 flex flex-col items-center gap-2 pointer-events-none will-change-transform"
      >
        <Image
          src="/brand/logo-white.svg"
          alt="Ink IT Solutions"
          width={180}
          height={38}
          priority
          unoptimized
          className="h-7 sm:h-8 w-auto object-contain brightness-125"
        />
        <div className="flex items-center gap-2.5 text-xs font-sans tracking-[0.28em] text-[#65DCD0] uppercase font-medium">
          <span>Enterprise Cloud Precision</span>
          <span className="w-1 h-1 rounded-full bg-[#22A9A2]" />
          <span>Imprint Your Future</span>
        </div>
      </div>

      {/* Subtle skip affordance */}
      <div className="absolute bottom-6 text-[12px] font-sans tracking-widest text-slate-500 uppercase opacity-40">
        Click to enter
      </div>
    </div>
  );
}
