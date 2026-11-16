'use client';

import  { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, X, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion, GSAP_EASE, MOTION } from '@/lib/motion';
import { setHeroProgress, setHeroEntrance } from '@/components/three/heroProgress';
import { HeroStats } from '@/components/hero/HeroStats';
import { HeroScrollIndicator } from '@/components/hero/HeroScrollIndicator';
import { usePageTransition } from '@/components/transition';

const HeroOrbit = dynamic(() => import('@/components/three/HeroOrbit'), {
  ssr: false,
  loading: () => null,
});

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ArchitecturalHero() {
  const containerRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const bgGridRef = useRef<HTMLDivElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);
  const bgCurvesRef = useRef<HTMLDivElement>(null);
  const splitBgRef = useRef<HTMLDivElement>(null);

  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [showSkipIntro, setShowSkipIntro] = useState(false);
  const { markIntroSeen } = usePageTransition();

  const primaryCtaRef = useRef<HTMLAnchorElement>(null);
  const secondaryCtaRef = useRef<HTMLButtonElement>(null);
  const skipEntranceRef = useRef<(() => void) | null>(null);

  // GSAP Master Opening Entrance Sequence & ScrollTrigger
  useGSAP(
    () => {
      if (!containerRef.current) return;

      let removeEntranceListeners: (() => void) | null = null;
      let removePointerListeners: (() => void) | null = null;

      const isReduced = getReducedMotion();
      const isScreenshot =
        typeof window !== 'undefined' &&
        ((window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
          process.env.NEXT_PUBLIC_SCREENSHOT === '1');
      const isPlaywright =
        typeof navigator !== 'undefined' && (navigator.webdriver === true);
      const isReload =
        typeof window !== 'undefined' &&
        ((window.performance?.getEntriesByType?.('navigation')?.[0] as PerformanceNavigationTiming)?.type === 'reload' ||
          window.performance?.navigation?.type === 1);

      if (isReload && typeof window !== 'undefined') {
        sessionStorage.removeItem('inkit_intro_v4_seen');
        sessionStorage.removeItem('inkit_hero_intro_seen');
      }

      const forceIntro =
        typeof window !== 'undefined' &&
        window.location.search.indexOf('intro') !== -1;
      const hasSeenIntro =
        !forceIntro &&
        !isReload &&
        typeof window !== 'undefined' &&
        sessionStorage.getItem('inkit_intro_v4_seen') === '1';

      const applySettledState = (animateHeader = false) => {
        if (typeof document !== 'undefined') {
          document.documentElement.classList.add('ink-intro-bypassed');
          const curtain = document.getElementById('ink-initial-curtain');
          if (curtain) {
            curtain.style.display = 'none';
            curtain.remove();
          }
          const header = document.querySelector('header');
          if (header) {
            if (animateHeader) {
              gsap.fromTo(
                header,
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' }
              );
            } else {
              gsap.set(header, { opacity: 1, y: 0 });
            }
          }
        }
        const isMobileNow = typeof window !== 'undefined' ? window.innerWidth < 1024 : false;
        setHeroEntrance(1, 1, true, {
          fpScale: 1,
          fpEmergence: 1,
          orbitProgress: 1,
          orbitProgresses: [1, 1, 1, 1, 1],
          satScales: [1, 1, 1, 1],
          cameraDistance: 16.5,
          cameraAngle: 0,
          sceneGroupZ: isMobileNow ? -1.8 : -2.8,
        });
        gsap.set(['.hero-bg-glow', '.hero-bg-grid', '.hero-bg-curves'], { opacity: 1 });
        gsap.set('#hero-visual', { scale: 1, opacity: 1 });
        gsap.set('.hero-split-surface', {
          clipPath: 'polygon(0% 0, 100% 0, 100% 100%, 0% 100%)',
          opacity: 1,
        });
        gsap.set(
          [
            '.hero-badge-pill',
            '.hero-eyebrow',
            '.hero-h1-inner',
            '.hero-subcopy',
            '.hero-ctas',
            '.hero-bottom-bar',
            '.hero-stats',
            '.hero-scroll-indicator',
          ],
          { opacity: 1, y: 0, yPercent: 0, scale: 1 }
        );
        if (primaryCtaRef.current) gsap.set(primaryCtaRef.current, { opacity: 1, y: 0, scale: 1 });
        if (secondaryCtaRef.current) gsap.set(secondaryCtaRef.current, { opacity: 1, y: 0, scale: 1 });
      };

      // Instant bypass for prefers-reduced-motion, Playwright test runner, or returning session visitors
      if (isReduced || isScreenshot || isPlaywright || hasSeenIntro) {
        applySettledState();
      } else {
        setShowSkipIntro(true);

        const isMobileNow = typeof window !== 'undefined' ? window.innerWidth < 1024 : false;
        const targetGroupZ = isMobileNow ? -1.8 : -2.8;

        const entranceProxy = {
          settle: 0,
          speed: 2.2,
          fpScale: 1.04,
          fpEmergence: 0,
          orbit0: 0,
          orbit1: 0,
          orbit2: 0,
          orbit3: 0,
          orbit4: 0,
          sat0: 0,
          sat1: 0,
          sat2: 0,
          sat3: 0,
          cameraDistance: 11.5,
          cameraAngle: 0.08,
          sceneGroupZ: 0,
        };

        const update3D = () => {
          setHeroEntrance(
            entranceProxy.settle,
            entranceProxy.speed,
            entranceProxy.settle >= 0.99 && entranceProxy.orbit3 >= 0.99,
            {
              fpScale: entranceProxy.fpScale,
              fpEmergence: entranceProxy.fpEmergence,
              orbitProgresses: [
                entranceProxy.orbit0,
                entranceProxy.orbit1,
                entranceProxy.orbit2,
                entranceProxy.orbit3,
                entranceProxy.orbit4,
              ],
              satScales: [
                entranceProxy.sat0,
                entranceProxy.sat1,
                entranceProxy.sat2,
                entranceProxy.sat3,
              ],
              cameraDistance: entranceProxy.cameraDistance,
              cameraAngle: entranceProxy.cameraAngle,
              sceneGroupZ: entranceProxy.sceneGroupZ,
            }
          );
        };

        // Initialize 3D entrance state
        update3D();

        // 1. Initial full-screen deep emerald-black environment
        gsap.set('.hero-split-surface', {
          clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
          opacity: 0,
        });
        gsap.set('#hero-visual', { scale: 1, opacity: 1 });
        const headerEl = typeof document !== 'undefined' ? document.querySelector('header') : null;
        if (headerEl) {
          gsap.set(headerEl, { opacity: 0, y: -20 });
        }
        gsap.set(
          [
            '.hero-badge-pill',
            '.hero-h1-inner',
            '.hero-subcopy',
            '.hero-ctas',
            '.hero-bottom-bar',
          ],
          { opacity: 0 }
        );
        gsap.set('.hero-h1-inner', { yPercent: 110 });
        gsap.set('.hero-badge-pill', { y: 14, scale: 0.95 });
        gsap.set(['.hero-subcopy', '.hero-ctas'], { y: 16 });
        gsap.set('.hero-bottom-bar', { y: 14 });
        gsap.set('.hero-bg-glow', { opacity: 0.35 });
        gsap.set(['.hero-bg-curves', '.hero-bg-grid'], { opacity: 0.25 });
        if (primaryCtaRef.current) gsap.set(primaryCtaRef.current, { opacity: 0, y: 16, scale: 0.92 });
        if (secondaryCtaRef.current) gsap.set(secondaryCtaRef.current, { opacity: 0, y: 16, scale: 0.92 });

        const finishEntrance = () => {
          applySettledState(true);
          sessionStorage.setItem('inkit_intro_v4_seen', '1');
          sessionStorage.setItem('inkit_hero_intro_seen', '1');
          markIntroSeen();
          setShowSkipIntro(false);
          removeEntranceListeners?.();
        };

        // Master entrance sequence:
        // Initial lightweight animation runs via compositor-accelerated CSS keyframes on the curtain (2.2s).
        // The heavy 3D & editorial reveal runs for exactly 5.0 seconds, then finishes automatically.
        const tl = gsap.timeline({
          defaults: { ease: GSAP_EASE.smooth },
          delay: 2.2,
          onComplete: finishEntrance,
        });

        // =============================================================
        // 5-SECOND NEXT ANIMATION SEQUENCE (0.0s – 5.0s)
        // 1. Curtain dissolves into WebGL 3D space & core emerges (0.0s – 0.8s)
        // =============================================================
        const curtain = typeof document !== 'undefined' ? document.getElementById('ink-initial-curtain') : null;
        if (curtain) {
          tl.to(
            curtain,
            {
              opacity: 0,
              duration: 0.75,
              ease: 'power2.inOut',
              onComplete: () => {
                curtain.style.display = 'none';
                curtain.remove();
              },
            },
            0.0
          );
        }

        // 3D Planet Core Emergence (Seamless handover into 3D extruded jade core)
        tl.to(
          entranceProxy,
          {
            fpEmergence: 1.0,
            fpScale: 1.15,
            duration: 1.0,
            ease: 'power2.inOut',
            onUpdate: update3D,
          },
          0.0
        );

        tl.to(
          '.hero-bg-glow',
          { opacity: 0.85, duration: 0.8, ease: 'sine.inOut' },
          0.2
        );
        tl.to(
          ['.hero-bg-curves', '.hero-bg-grid'],
          { opacity: 0.65, duration: 0.8, ease: 'sine.inOut' },
          0.4
        );

        // =============================================================
        // 2. Camera Pullback & Sequential Orbital Unfurling (0.4s – 2.4s)
        // =============================================================
        tl.to(
          entranceProxy,
          {
            cameraDistance: 16.5,
            cameraAngle: 0.0,
            duration: 1.6,
            ease: 'power3.inOut',
            onUpdate: update3D,
          },
          0.4
        );

        // Orbit 1: Core SAP Platform (SAP S/4HANA Clean Core ERP)
        tl.to(
          entranceProxy,
          {
            orbit0: 1.0,
            sat0: 1.0,
            duration: 0.65,
            ease: 'back.out(1.2)',
            onUpdate: update3D,
          },
          0.7
        );

        // Orbit 2: Cloud Extensibility (SAP BTP Cloud)
        tl.to(
          entranceProxy,
          {
            orbit1: 1.0,
            sat1: 1.0,
            duration: 0.65,
            ease: 'back.out(1.2)',
            onUpdate: update3D,
          },
          1.1
        );

        // Orbit 3: Enterprise Intelligence (SAP Analytics Cloud & Joule AI)
        tl.to(
          entranceProxy,
          {
            orbit2: 1.0,
            sat2: 1.0,
            duration: 0.65,
            ease: 'back.out(1.2)',
            onUpdate: update3D,
          },
          1.5
        );

        // Orbit 4: Process Architecture & Governance (Signavio — Solar Amber)
        tl.to(
          entranceProxy,
          {
            orbit3: 1.0,
            orbit4: 1.0,
            sat3: 1.0,
            speed: 1.0,
            duration: 0.65,
            ease: 'back.out(1.2)',
            onUpdate: update3D,
          },
          1.9
        );

        // =============================================================
        // 3. Architectural Settle & Push Behind (2.2s – 3.4s)
        // Planet & orbits glide into left column and push deeper into Z-depth
        // =============================================================
        tl.to(
          entranceProxy,
          {
            settle: 1.0,
            fpScale: 1.0,
            sceneGroupZ: targetGroupZ,
            duration: 1.2,
            ease: 'power3.inOut',
            onUpdate: update3D,
          },
          2.2
        );

        tl.to(
          '.hero-split-surface',
          {
            clipPath: 'polygon(0% 0, 100% 0, 100% 100%, 0% 100%)',
            opacity: 1,
            duration: 1.1,
            ease: 'power3.inOut',
          },
          2.3
        );

        tl.to(
          ['.hero-bg-glow', '.hero-bg-curves'],
          { opacity: 1, duration: 0.8, ease: 'power2.out' },
          2.6
        );

        // =============================================================
        // 4. Editorial Content Reveal (3.2s – 4.7s)
        // Badges -> Headline -> Tagline -> CTAs -> Metrics
        // (Navigation appears after animation is complete via finishEntrance)
        // =============================================================
        tl.to(
          '.hero-badge-pill',
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
          },
          3.2
        );

        tl.to(
          '.hero-h1-inner',
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.60,
            stagger: 0.10,
            ease: 'power3.out',
          },
          3.4
        );

        tl.fromTo(
          '.hero-h1-highlight',
          { filter: 'drop-shadow(0 0 14px rgba(8, 121, 108, 0.35))' },
          { filter: 'drop-shadow(0 0 0px rgba(8, 121, 108, 0))', duration: 0.65, ease: 'power2.out' },
          3.7
        );

        tl.to(
          '.hero-subcopy',
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          3.7
        );

        tl.to(
          '.hero-ctas',
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          3.9
        );

        if (primaryCtaRef.current) {
          tl.to(
            primaryCtaRef.current,
            { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.2)' },
            3.9
          );
        }

        if (secondaryCtaRef.current) {
          tl.to(
            secondaryCtaRef.current,
            { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.2)' },
            4.0
          );
        }

        tl.to(
          ['.hero-bottom-bar', '.hero-scroll-indicator'],
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          4.2
        );

        // Anchor timeline duration to exactly 5.0 seconds
        tl.set({}, {}, 5.0);

        // Smooth skip transition
        skipEntranceRef.current = () => {
          tl.progress(1);
          finishEntrance();
        };

        const skipEntrance = () => {
          skipEntranceRef.current?.();
        };

        const handleKey = (e: KeyboardEvent) => {
          if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
            skipEntranceRef.current?.();
          }
        };

        window.addEventListener('wheel', skipEntrance, { passive: true, once: true });
        window.addEventListener('scroll', skipEntrance, { passive: true, once: true });
        window.addEventListener('touchmove', skipEntrance, { passive: true, once: true });
        window.addEventListener('keydown', handleKey);

        removeEntranceListeners = () => {
          window.removeEventListener('wheel', skipEntrance);
          window.removeEventListener('scroll', skipEntrance);
          window.removeEventListener('touchmove', skipEntrance);
          window.removeEventListener('keydown', handleKey);
        };
      }

      // ScrollTrigger progress tracking
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          if (self.progress > 0.01) {
            skipEntranceRef.current?.();
          }
          setHeroProgress(self.progress);
          const p = self.progress;
          if (bgGridRef.current) gsap.set(bgGridRef.current, { y: p * -30 });
          if (bgGlowRef.current) gsap.set(bgGlowRef.current, { y: p * -50 });
          if (bgCurvesRef.current) gsap.set(bgCurvesRef.current, { y: p * -40 });
        },
      });

      // Pointer Parallax (60fps quickTo)
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(pointer: fine)').matches &&
        bgGridRef.current &&
        bgGlowRef.current &&
        bgCurvesRef.current
      ) {
        const gridX = gsap.quickTo(bgGridRef.current, 'x', { duration: MOTION.durations.deliberate, ease: GSAP_EASE.smooth });
        const gridY = gsap.quickTo(bgGridRef.current, 'y', { duration: MOTION.durations.deliberate, ease: GSAP_EASE.smooth });
        const glowX = gsap.quickTo(bgGlowRef.current, 'x', { duration: MOTION.durations.scene, ease: GSAP_EASE.smooth });
        const glowY = gsap.quickTo(bgGlowRef.current, 'y', { duration: MOTION.durations.scene, ease: GSAP_EASE.smooth });
        const curvesX = gsap.quickTo(bgCurvesRef.current, 'x', { duration: MOTION.durations.grand, ease: GSAP_EASE.smooth });
        const curvesY = gsap.quickTo(bgCurvesRef.current, 'y', { duration: MOTION.durations.grand, ease: GSAP_EASE.smooth });

        const onPointerMove = (e: PointerEvent) => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;

          gridX(relX * 12);
          gridY(relY * 12);
          glowX(relX * 32);
          glowY(relY * 32);
          curvesX(relX * 18);
          curvesY(relY * 18);
        };

        const onPointerLeave = () => {
          gridX(0);
          gridY(0);
          glowX(0);
          glowY(0);
          curvesX(0);
          curvesY(0);
        };

        const el = containerRef.current;
        el.addEventListener('pointermove', onPointerMove, { passive: true });
        el.addEventListener('pointerleave', onPointerLeave, { passive: true });

        // Apple-grade Magnetic Button Attraction Physics for Primary & Secondary CTAs
        const magneticCleanups: (() => void)[] = [];
        const setupMagnetic = (btn: HTMLElement | null, factor = 0.22) => {
          if (!btn) return;
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power2.out' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power2.out' });
          const onMove = (ev: MouseEvent) => {
            const b = btn.getBoundingClientRect();
            const dx = ev.clientX - (b.left + b.width / 2);
            const dy = ev.clientY - (b.top + b.height / 2);
            xTo(dx * factor);
            yTo(dy * factor);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };
          btn.addEventListener('mousemove', onMove);
          btn.addEventListener('mouseleave', onLeave);
          magneticCleanups.push(() => {
            btn.removeEventListener('mousemove', onMove);
            btn.removeEventListener('mouseleave', onLeave);
          });
        };

        setupMagnetic(primaryCtaRef.current, 0.20);
        setupMagnetic(secondaryCtaRef.current, 0.18);

        removePointerListeners = () => {
          el.removeEventListener('pointermove', onPointerMove);
          el.removeEventListener('pointerleave', onPointerLeave);
          magneticCleanups.forEach((fn) => fn());
        };
      }

      return () => {
        removeEntranceListeners?.();
        removePointerListeners?.();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      aria-label="Enterprise Architecture Introduction"
      className="relative h-[100svh] min-h-[660px] max-h-[1080px] w-full flex flex-col justify-between text-[#111A20] overflow-hidden pt-28 sm:pt-32 lg:pt-32 xl:pt-36 pb-3 sm:pb-5"
      style={{
        backgroundColor: '#062B27',
        backgroundImage:
          'radial-gradient(ellipse 90% 80% at 20% 50%, #073B35 0%, #062B27 50%, #041E1B 100%), radial-gradient(ellipse 55% 65% at 25% 48%, rgba(11, 73, 66, 0.45) 0%, rgba(20, 90, 80, 0.20) 45%, transparent 75%)',
        boxShadow: 'inset 0 0 120px rgba(4, 26, 23, 0.45)',
      }}
    >
      {/* ============================================================
          LUMINOUS SPLIT HALF BACKGROUND (Right Column Surface)
          Atmospheric illumination layer bridging seamlessly into the 3D space.
          Uses layered radial gradients and soft volumetric light diffusion.
          ============================================================ */}
      <div
        ref={splitBgRef}
        className="hero-split-surface absolute inset-0 pointer-events-none z-[1] overflow-hidden will-change-[clip-path,opacity]"
        style={{
          background:
            'radial-gradient(ellipse 75% 90% at 88% 44%, #FAFCFB 0%, #F7F8F5 32%, #F1F5F3 48%, rgba(221, 233, 231, 0.94) 64%, rgba(200, 220, 213, 0.70) 75%, rgba(165, 195, 184, 0.40) 84%, transparent 96%), radial-gradient(ellipse 65% 80% at 68% 48%, rgba(200, 220, 213, 0.35) 0%, rgba(165, 195, 184, 0.22) 38%, rgba(20, 90, 80, 0.14) 62%, transparent 85%)',
          transform: 'translateZ(0)',
        }}
        aria-hidden="true"
      >
        {/* Controlled ambient light diffusion bleed into the spatial transition region */}
        <div
          className="absolute inset-y-0 left-[20%] lg:left-[30%] w-[45vw] pointer-events-none opacity-50"
          style={{
            background:
              'radial-gradient(ellipse 55% 80% at 60% 50%, rgba(221, 233, 231, 0.35) 0%, rgba(200, 220, 213, 0.20) 40%, rgba(165, 195, 184, 0.10) 65%, transparent 85%)',
          }}
        />
      </div>

      {/* ============================================================
          ATMOSPHERIC ENVIRONMENT & VOLUMETRIC BACKGROUND DEPTH
          - Deep forest to midnight emerald atmospheric depth behind 3D fingerprint
          - Luminous warm porcelain & soft ivory right zone for editorial typography
          - Precision hairline celestial trajectories and delicate datum coordinates
          ============================================================ */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
        aria-hidden="true"
      >
        {/* Layer 1: Atmospheric depth field & volumetric light diffusion */}
        <div
          ref={bgGlowRef}
          className="hero-bg-glow absolute inset-0 pointer-events-none will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 65% 75% at 24% 48%, rgba(6, 43, 39, 0.92) 0%, rgba(7, 59, 53, 0.72) 35%, rgba(11, 73, 66, 0.35) 60%, transparent 82%), radial-gradient(ellipse 70% 80% at 85% 36%, rgba(250, 252, 251, 0.96) 0%, rgba(241, 245, 243, 0.65) 45%, rgba(221, 233, 231, 0.25) 68%, transparent 88%)',
          }}
        />

        {/* Layer 1b: Atmospheric depth pocket directly behind Fingerprint Core */}
        <div
          className="absolute top-[6%] left-[2%] w-[min(58vw,780px)] h-[88%] pointer-events-none select-none z-[1]"
          style={{
            background:
              'radial-gradient(ellipse 55% 55% at 46% 50%, rgba(6, 43, 39, 0.95) 0%, rgba(7, 59, 53, 0.82) 35%, rgba(11, 73, 66, 0.45) 60%, rgba(20, 90, 80, 0.15) 78%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Layer 1c: Atmospheric Volumetric Light Scattering Cone */}
        <div
          className="absolute -top-[20%] right-[5%] w-[85vw] h-[95vh] pointer-events-none select-none z-[1] opacity-65"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 78% 28%, rgba(250, 252, 251, 0.88) 0%, rgba(241, 245, 243, 0.50) 35%, rgba(221, 233, 231, 0.20) 60%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        {/* Layer 2: Precision hairline celestial trajectory splines */}
        <div
          ref={bgCurvesRef}
          className="hero-bg-curves absolute inset-0 pointer-events-none will-change-transform"
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="celestialArcGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C8B282" stopOpacity="0.30" />
                <stop offset="50%" stopColor="#D9C59A" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#A5C3B8" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="celestialArcSilver" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#DDE9E7" stopOpacity="0.25" />
                <stop offset="45%" stopColor="#A5C3B8" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0B4942" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {/* Extremely delicate, ultra-thin celestial trajectory splines */}
            <path
              d="M -120 780 C 140 600, 420 540, 720 620 C 960 680, 1200 800, 1480 880"
              stroke="url(#celestialArcGold)"
              strokeWidth="0.8"
              fill="none"
            />
            <path
              d="M -160 880 C 100 720, 380 660, 680 720 C 940 780, 1220 860, 1500 920"
              stroke="url(#celestialArcSilver)"
              strokeWidth="0.6"
              fill="none"
            />
          </svg>
        </div>

        {/* Layer 3: Precision scientific datum coordinate grid */}
        <div
          ref={bgGridRef}
          className="hero-bg-grid absolute inset-0 pointer-events-none will-change-transform opacity-60"
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="datum-grid" width="160" height="160" patternUnits="userSpaceOnUse">
                <path d="M 160 0 L 0 0 0 160" fill="none" stroke="rgba(165, 195, 184, 0.08)" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="1" fill="rgba(165, 195, 184, 0.22)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#datum-grid)" />
          </svg>
        </div>

        {/* Layer 4: Deep contrasting plinth backing & soft teal horizon mist */}
        <div
          className="absolute -bottom-[15%] -left-[10%] w-[min(56vw,720px)] aspect-square rounded-full pointer-events-none select-none z-[1] opacity-75"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 40%, rgba(6, 43, 39, 0.95) 0%, rgba(7, 59, 53, 0.60) 35%, rgba(11, 73, 66, 0.20) 60%, transparent 80%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* ============================================================
          3D VIEWPORT LAYER (Full-bleed across the entire hero background)
          Hosts Drei scoped View - Fingerprint sculpture, sweeping planetary
          orbits, traveling photons, silk waves, and stardust field.
          ============================================================ */}
      <div
        id="hero-visual"
        ref={visualRef}
        className="absolute inset-0 w-full h-full pointer-events-auto z-10 overflow-hidden"
      >
        <HeroOrbit />
      </div>

      {/* ============================================================
          MAIN VIEWPORT CONTENT (Split Grid Composition on top of 3D Scene)
          Left: Transparent spatial anchor for 3D Fingerprint Planet
          Right: Compact editorial typography, official partner badges, CTAs
          ============================================================ */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 flex-1 flex flex-col justify-center my-auto min-h-0 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-4 xl:gap-8 items-center flex-1 my-auto">

          {/* LEFT COLUMN (Cols 1–6 / 1–7): Transparent spatial anchor */}
          <div
            id="hero-core-anchor"
            className="lg:col-span-6 xl:col-span-7 flex items-center justify-center relative order-2 lg:order-1 h-[420px] sm:h-[500px] lg:h-[580px] xl:h-[660px] w-full pointer-events-none"
          >
            {/* Transparent spatial anchor preserves layout and provides bounding box for QA pixel tests */}
          </div>

          {/* RIGHT COLUMN (Cols 7–12 / 8–12): Premium Compact Editorial Typography */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center z-20 order-1 lg:order-2 pl-0 lg:pl-6 xl:pl-8 pt-4 sm:pt-6 lg:pt-8 space-y-3 sm:space-y-4 pointer-events-auto">

            {/* Main Editorial Hero Content */}
            <div className="flex flex-col text-left">
              {/* Eyebrow: Luxury Enterprise Architecture & Verified Partner badges */}
              <div className="hero-eyebrow flex flex-wrap items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4 select-none">
                {/* SAP Gold Partner Pill (Refined Champagne Gold Accent) */}
                <div className="hero-badge-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-amber-200/60 shadow-[0_2px_8px_rgba(16,27,46,0.04)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d97706]/90" />
                  <Image
                    src="/brand/sap-gold-logo.png"
                    alt="SAP Gold Partner"
                    width={36}
                    height={20}
                    className="h-4 sm:h-4.5 w-auto object-contain"
                  />
                  <span className="text-xs font-sans font-medium tracking-wide text-[#182A3F]">
                    Gold Partner
                  </span>
                </div>

                {/* Oracle Partner Pill */}
                <div className="hero-badge-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/70 shadow-[0_2px_8px_rgba(16,27,46,0.04)]">
                  <Image
                    src="/brand/oracle-partner-logo.png"
                    alt="Oracle Partner"
                    width={44}
                    height={16}
                    className="h-3 sm:h-3.5 w-auto object-contain"
                  />
                  <span className="text-xs font-sans font-medium tracking-wide text-[#182A3F]">
                    Partner
                  </span>
                </div>

                {/* ISO 27001 Pill */}
                <div className="hero-badge-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/70 shadow-[0_2px_8px_rgba(16,27,46,0.04)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#08796C]" />
                  <span className="text-xs font-sans font-medium tracking-wider text-[#182A3F]">
                    ISO 27001
                  </span>
                </div>
              </div>

              {/* H1 Headline: Luxury Apple-grade editorial display typography (Compact) */}
              <h1 className="hero-h1 text-[2.2rem] sm:text-[2.85rem] lg:text-[3.25rem] xl:text-[3.75rem] font-display tracking-[-0.032em] leading-[1.08] text-balance">
                <span className="hero-h1-mask block overflow-hidden">
                  <span className="hero-h1-inner block font-semibold text-[#101B2E]">
                    Your customers
                  </span>
                </span>
                <span className="hero-h1-mask block overflow-hidden mt-0.5">
                  <span className="hero-h1-inner block font-semibold text-[#182A3F]">
                    and employees
                  </span>
                </span>
                <span className="hero-h1-mask block overflow-hidden mt-0.5">
                  <span className="hero-h1-inner hero-h1-highlight block font-semibold text-[#08796C]">
                    deserve better.
                  </span>
                </span>
              </h1>

              {/* Supporting Editorial Subtitle */}
              <p className="hero-subcopy text-lg sm:text-xl lg:text-[1.3rem] font-normal text-[#344C60] mt-3.5 sm:mt-4 font-display tracking-[-0.012em] leading-relaxed">
                Let&apos;s do it together.
              </p>

              {/* Dual CTA Buttons */}
              <div className="hero-ctas flex flex-wrap items-center gap-4 sm:gap-5 mt-5 sm:mt-6">
                {/* Primary CTA: Apple-style polished emerald pill with magnetic hover */}
                <Link
                  ref={primaryCtaRef}
                  href="#capabilities"
                  className="group relative inline-flex items-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#08796C] hover:bg-[#06695F] text-white text-xs sm:text-sm font-medium tracking-wide shadow-[0_6px_20px_rgba(8,121,108,0.22)] border-t border-white/20 transition-all duration-300 hover:shadow-[0_10px_26px_rgba(8,121,108,0.30)] hover:-translate-y-0.5 active:translate-y-0 will-change-transform"
                >
                  <span>Explore our offerings</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                {/* Secondary CTA: Frosted glassmorphism watch story with magnetic hover */}
                <button
                  ref={secondaryCtaRef}
                  type="button"
                  onClick={() => setStoryModalOpen(true)}
                  className="group inline-flex items-center gap-3 text-xs sm:text-sm font-medium text-[#182A3F] hover:text-[#08796C] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-full py-1.5 px-3 hover:bg-white/60 will-change-transform"
                >
                  <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200/80 group-hover:border-[#08796C] bg-white/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-105 shadow-[0_2px_8px_rgba(16,27,46,0.04)]">
                    <Play className="w-3.5 h-3.5 fill-[#182A3F] text-[#182A3F] group-hover:fill-[#08796C] group-hover:text-[#08796C] transition-colors translate-x-0.5" />
                  </span>
                  <span className="font-medium tracking-wide">Watch story</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ============================================================
          BOTTOM SECTION BAR: Scroll Indicator (Left) & Stats (Right)
          ============================================================ */}
      <div
        className="hero-bottom-bar relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2.5 sm:pt-3 border-t"
        style={{
          borderImage:
            'linear-gradient(to right, rgba(11, 73, 66, 0.25) 0%, rgba(165, 195, 184, 0.35) 40%, rgba(221, 233, 231, 0.50) 80%, rgba(247, 248, 245, 0.65) 100%) 1',
        }}
      >
        {/* Bottom-Left: Scroll to explore */}
        <HeroScrollIndicator />

        {/* Bottom-Right: 3 Company Key Metrics */}
        <HeroStats />
      </div>


      {/* ============================================================
          INTERACTIVE BRAND STORY MODAL (Watch story CTA)
          ============================================================ */}
      {storyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl rounded-2xl bg-white border border-slate-100 p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200 text-slate-900">
            {/* Close Button */}
            <button
              onClick={() => setStoryModalOpen(false)}
              aria-label="Close story preview"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors text-slate-600 hover:text-slate-900"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Content */}
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
              <span className="text-xs font-mono uppercase font-semibold text-slate-500">
                Ink IT Solutions Dossier
              </span>
            </div>

            <h3 id="story-modal-title" className="text-2xl font-bold tracking-tight text-slate-900">
              Transforming Enterprise Architecture with Precision
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed mt-3">
              Founded in Melbourne in 2014, INK IT Solutions is an SAP Gold Partner with delivery teams across India, the Middle East, the United States, Malaysia, and Singapore. Its published services include SAP S/4HANA, SAP CX, SAP SuccessFactors, SAP BTP, and enterprise application support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#08796C] shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 font-medium">
                  SAP Gold Partner Certified Delivery
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#08796C] shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 font-medium">
                  ISO 27001 certified
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#08796C] shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 font-medium">
                  Clean Core Architectural Protocol
                </span>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => setStoryModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <Link
                href="/about-us"
                onClick={() => setStoryModalOpen(false)}
                className="px-5 py-2.5 rounded-full bg-[#08796C] hover:bg-[#06695F] text-xs font-semibold text-white transition-colors"
              >
                Read full overview
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          ACCESSIBLE SKIP INTRO CONTROL & REPLAY INTRO
          ============================================================ */}
      {showSkipIntro ? (
        <button
          type="button"
          onClick={() => skipEntranceRef.current?.()}
          aria-label="Skip introduction animation"
          className="hero-skip-intro absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 hover:bg-slate-900/85 text-slate-300 hover:text-white border border-white/15 hover:border-white/35 backdrop-blur-md text-[11px] font-mono tracking-wider uppercase transition-all duration-200 pointer-events-auto shadow-xl group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          <span>Skip Intro</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-slate-400 group-hover:text-white font-mono">Esc</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            sessionStorage.removeItem('inkit_intro_v4_seen');
            sessionStorage.removeItem('inkit_hero_intro_seen');
            window.location.search = '?intro=1';
          }}
          aria-label="Replay cinematic introduction"
          className="hero-replay-intro absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/40 hover:bg-slate-900/70 text-slate-400 hover:text-teal-200 border border-white/10 hover:border-teal-400/30 backdrop-blur-md text-[10px] font-mono tracking-wider uppercase transition-all duration-200 pointer-events-auto opacity-50 hover:opacity-100 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          <Play className="w-2.5 h-2.5 fill-current" />
          <span>Replay Intro</span>
        </button>
      )}
    </section>
  );
}
