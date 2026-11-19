'use client';

import { useRef, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, X, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getReducedMotion } from '@/lib/motion';
import { setHeroProgress, setHeroEntrance, onHero3DReady } from '@/components/three/heroProgress';
import { HeroStats } from '@/components/hero/HeroStats';
import { HeroScrollIndicator } from '@/components/hero/HeroScrollIndicator';
import { usePageTransition } from '@/components/transition';
import { HERO_CONFIG } from '@/lib/heroConfig';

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
  const galacticRef = useRef<HTMLDivElement>(null);

  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [showSkipIntro, setShowSkipIntro] = useState(false);
  const { markIntroSeen } = usePageTransition();

  const primaryCtaRef = useRef<HTMLAnchorElement>(null);
  const secondaryCtaRef = useRef<HTMLButtonElement>(null);
  const skipEntranceRef = useRef<(() => void) | null>(null);

  // GSAP Master Opening Entrance Sequence & ScrollTrigger (~2.4s total, buttery smooth)
  useEffect(() => {
    let removeEntranceListeners: (() => void) | null = null;
    let removePointerListeners: (() => void) | null = null;

    const ctx = gsap.context(() => {

      const isReduced = getReducedMotion();
      const isScreenshot =
        typeof window !== 'undefined' &&
        ((window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
          process.env.NEXT_PUBLIC_SCREENSHOT === '1');
      const isPlaywright =
        typeof navigator !== 'undefined' && navigator.webdriver === true;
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
          orbitProgresses: [1, 1, 1],
          satScales: [1, 1, 1],
          cameraDistance: 16.5,
          cameraAngle: 0,
          sceneGroupZ: isMobileNow ? -1.8 : -2.8,
        });
        gsap.set(['.hero-bg-glow', '.hero-bg-grid', '.hero-bg-galactic'], { opacity: 1 });
        gsap.set('.hero-bg-galactic-ray', { scaleX: 1, opacity: 1 });
        gsap.set('#hero-visual', { scale: 1, opacity: 1 });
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
          { opacity: 1, y: 0, yPercent: 0, scale: 1, filter: 'blur(0px)' }
        );
        if (primaryCtaRef.current) gsap.set(primaryCtaRef.current, { opacity: 1, y: 0, scale: 1 });
        if (secondaryCtaRef.current) gsap.set(secondaryCtaRef.current, { opacity: 1, y: 0, scale: 1 });
      };

      // Instant bypass for prefers-reduced-motion, Playwright test runner, or returning session visitors
      const shouldBypass =
        !forceIntro &&
        (isReduced || isScreenshot || isPlaywright || hasSeenIntro);

      if (shouldBypass) {
        applySettledState();
      } else {
        setShowSkipIntro(true);

        const isMobileNow = typeof window !== 'undefined' ? window.innerWidth < 1024 : false;
        const targetGroupZ = isMobileNow ? -1.8 : -2.8;

        const entranceProxy = {
          settle: 0,
          speed: 2.2,
          fpScale: 0.30,
          fpEmergence: 1.0,
          orbit0: 0,
          orbit1: 0,
          orbit2: 0,
          sat0: 0,
          sat1: 0,
          sat2: 0,
          sat3: 0,
          cameraDistance: 15.0,
          cameraAngle: 0.0,
          sceneGroupZ: targetGroupZ,
        };

        const update3D = () => {
          setHeroEntrance(
            entranceProxy.settle,
            entranceProxy.speed,
            entranceProxy.settle >= 0.99 && entranceProxy.orbit2 >= 0.99,
            {
              fpScale: entranceProxy.fpScale,
              fpEmergence: entranceProxy.fpEmergence,
              orbitProgresses: [
                entranceProxy.orbit0,
                entranceProxy.orbit1,
                entranceProxy.orbit2,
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
        gsap.set('.hero-h1-inner', { y: 24, filter: 'blur(8px)' });
        gsap.set('.hero-badge-pill', { y: 12, scale: 0.96 });
        gsap.set(['.hero-subcopy', '.hero-ctas'], { y: 14 });
        gsap.set('.hero-bottom-bar', { y: 12 });
        gsap.set('.hero-bg-glow', { opacity: 0.35 });
        gsap.set('.hero-bg-grid', { opacity: 0.20 });
        gsap.set('.hero-bg-galactic', { opacity: 0 });
        gsap.set('.hero-bg-galactic-ray', { scaleX: 0.35, opacity: 0, transformOrigin: '35% 50%' });
        if (primaryCtaRef.current) gsap.set(primaryCtaRef.current, { opacity: 0, y: 14, scale: 0.95 });
        if (secondaryCtaRef.current) gsap.set(secondaryCtaRef.current, { opacity: 0, y: 14, scale: 0.95 });

        let activeTimeline: gsap.core.Timeline | null = null;
        let hasStartedEntrance = false;
        let entranceTimer: ReturnType<typeof setTimeout> | null = null;
        let watchdogTimer: ReturnType<typeof setTimeout> | null = null;

        const finishEntrance = () => {
          if (entranceTimer) clearTimeout(entranceTimer);
          if (watchdogTimer) clearTimeout(watchdogTimer);
          applySettledState(true);
          sessionStorage.setItem('inkit_intro_v4_seen', '1');
          sessionStorage.setItem('inkit_hero_intro_seen', '1');
          markIntroSeen();
          setShowSkipIntro(false);
          removeEntranceListeners?.();
        };

        const startEntrance = () => {
          if (hasStartedEntrance) return;
          hasStartedEntrance = true;

          if (typeof window !== 'undefined') {
            (window as unknown as { __heroEntranceActive?: boolean }).__heroEntranceActive = true;
          }

          // =============================================================
          // MASTER CINEMATIC FLUID TIMELINE (~0.95s, fast, fluid, zero pause)
          // 0.00s: Cross-fade from pulsating curtain to live 3D planet in center
          // 0.02s: Central planet swells (0.30 -> 1.0)
          // 0.08s-0.24s: Orbit rings form & satellites ignite around the enlarging planet
          // 0.28s: Planetary system glides smoothly to left anchor (-4.6)
          // 0.38s: Badges float in on the right
          // 0.42s: 3-line headline reveals line-by-line with blur-to-focus
          // 0.58s: Subcopy & CTAs glide up
          // 0.65s: Floating navbar & bottom metrics bar fade in
          // 0.85s: Skip intro control fades out
          // 0.95s: Settled
          // =============================================================
          const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            onComplete: finishEntrance,
          });
          activeTimeline = tl;

          // 1. Fluid Cross-Fade & Expansion of Curtain into Live 3D Scene
          const curtain = typeof document !== 'undefined' ? document.getElementById('ink-initial-curtain') : null;
          if (curtain) {
            tl.to(
              ['.initial-curtain-text', '.initial-curtain-flare', '.initial-curtain-flare-beam'],
              { opacity: 0, duration: 0.20, ease: 'power2.out' },
              0.0
            );
            tl.to(
              '.initial-curtain-mark',
              { scale: 1.30, opacity: 0, duration: 0.35, ease: 'power2.inOut' },
              0.02
            );
            tl.to(
              curtain,
              {
                opacity: 0,
                duration: 0.35,
                ease: 'power2.inOut',
                onComplete: () => {
                  curtain.style.display = 'none';
                  curtain.remove();
                },
              },
              0.05
            );
          }

          // 2. Planet Enlargement in Center (Logo swells & expands from 0.30 -> 1.0)
          tl.to(
            entranceProxy,
            {
              fpScale: 1.0,
              duration: 0.45,
              ease: 'power2.out',
              onUpdate: update3D,
            },
            0.02
          );

          // 3. Rings Form Around the Enlarging Planet & Satellites Emerge
          tl.to(
            entranceProxy,
            {
              orbit0: 1.0,
              sat0: 1.0,
              duration: 0.38,
              ease: 'back.out(1.15)',
              onUpdate: update3D,
            },
            0.08
          );

          tl.to(
            entranceProxy,
            {
              orbit1: 1.0,
              sat1: 1.0,
              duration: 0.38,
              ease: 'back.out(1.15)',
              onUpdate: update3D,
            },
            0.15
          );

          tl.to(
            entranceProxy,
            {
              orbit2: 1.0,
              sat2: 1.0,
              sat3: 1.0,
              duration: 0.38,
              ease: 'back.out(1.15)',
              onUpdate: update3D,
            },
            0.22
          );

          // 4. Takes Its Place at the Left of the Hero
          tl.to(
            entranceProxy,
            {
              settle: 1.0,
              cameraDistance: 16.5,
              cameraAngle: 0.0,
              sceneGroupZ: targetGroupZ,
              speed: 1.0,
              duration: 0.58,
              ease: 'power3.inOut',
              onUpdate: update3D,
            },
            0.26
          );

          // Space elements in motion behind (depth parallax & galactic horizon)
          tl.to(
            '.hero-bg-glow',
            { opacity: 0.90, duration: 0.65, ease: 'sine.inOut' },
            0.28
          );
          tl.to(
            '.hero-bg-grid',
            { opacity: 0.35, duration: 0.65, ease: 'sine.inOut' },
            0.32
          );
          tl.to(
            '.hero-bg-galactic',
            { opacity: 1, duration: 0.75, ease: 'sine.inOut' },
            0.26
          );
          tl.to(
            '.hero-bg-galactic-ray',
            { scaleX: 1, opacity: 1, duration: 0.70, ease: 'power2.out' },
            0.26
          );

          // 5. Right-side Editorial Column Materialization (Appears smoothly after planet moves to left)
          tl.to(
            '.hero-badge-pill',
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.35,
              stagger: 0.05,
              ease: 'power2.out',
            },
            0.56
          );

          tl.to(
            '.hero-h1-inner',
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.45,
              stagger: 0.07,
              ease: 'power3.out',
            },
            0.62
          );

          tl.to(
            ['.hero-subcopy', '.hero-ctas'],
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              stagger: 0.06,
              ease: 'power2.out',
            },
            0.75
          );
          if (primaryCtaRef.current) {
            tl.to(
              primaryCtaRef.current,
              { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' },
              0.78
            );
          }
          if (secondaryCtaRef.current) {
            tl.to(
              secondaryCtaRef.current,
              { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' },
              0.82
            );
          }

          if (headerEl) {
            tl.to(
              headerEl,
              { opacity: 1, y: 0, duration: 0.40, ease: 'power2.out' },
              0.82
            );
          }

          tl.to(
            ['.hero-bottom-bar', '.hero-stats', '.hero-scroll-indicator'],
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              ease: 'power2.out',
            },
            0.88
          );

          const skipBtn = typeof document !== 'undefined' ? document.querySelector('.hero-skip-intro') : null;
          if (skipBtn) {
            tl.to(
              skipBtn,
              { opacity: 0, duration: 0.20, ease: 'power2.out' },
              0.95
            );
          }
        };

        // Smooth transition on 3D ready: curtain stays pulsing until 3D has compiled & rendered frame 1
        const unbind3D = onHero3DReady(() => {
          if (entranceTimer) clearTimeout(entranceTimer);
          startEntrance();
        });

        // Fail-safe fallback only in case 3D/WebGL fails to initialize on older devices (3000ms)
        entranceTimer = setTimeout(() => {
          startEntrance();
        }, 3000);

        // Fail-safe watchdog: guarantees 100% settled and interactive after 4500ms max
        watchdogTimer = setTimeout(() => {
          finishEntrance();
        }, 4500);

        skipEntranceRef.current = () => {
          if (entranceTimer) clearTimeout(entranceTimer);
          if (watchdogTimer) clearTimeout(watchdogTimer);
          unbind3D();
          if (activeTimeline) {
            activeTimeline.progress(1);
          }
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
        window.addEventListener('touchmove', skipEntrance, { passive: true, once: true });
        window.addEventListener('keydown', handleKey);

        removeEntranceListeners = () => {
          window.removeEventListener('wheel', skipEntrance);
          window.removeEventListener('touchmove', skipEntrance);
          window.removeEventListener('keydown', handleKey);
        };
      }

      // ScrollTrigger progress tracking
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
        onUpdate: (self) => {
          if (self.progress > 0.01) {
            skipEntranceRef.current?.();
          }
          setHeroProgress(self.progress);
          const p = self.progress;
          if (bgGridRef.current) gsap.set(bgGridRef.current, { y: p * -30 });
          if (bgGlowRef.current) gsap.set(bgGlowRef.current, { y: p * -45 });
          if (galacticRef.current) gsap.set(galacticRef.current, { y: p * -22 });
        },
      });

      // Pointer Parallax with Damped Spring / Lerp
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(pointer: fine)').matches &&
        bgGridRef.current &&
        bgGlowRef.current
      ) {
        const gridX = gsap.quickTo(bgGridRef.current, 'x', { duration: HERO_CONFIG.motion.durations.deliberate, ease: 'power2.out' });
        const gridY = gsap.quickTo(bgGridRef.current, 'y', { duration: HERO_CONFIG.motion.durations.deliberate, ease: 'power2.out' });
        const glowX = gsap.quickTo(bgGlowRef.current, 'x', { duration: HERO_CONFIG.motion.durations.scene, ease: 'power2.out' });
        const glowY = gsap.quickTo(bgGlowRef.current, 'y', { duration: HERO_CONFIG.motion.durations.scene, ease: 'power2.out' });
        const galX = galacticRef.current ? gsap.quickTo(galacticRef.current, 'x', { duration: HERO_CONFIG.motion.durations.scene, ease: 'power2.out' }) : null;
        const galY = galacticRef.current ? gsap.quickTo(galacticRef.current, 'y', { duration: HERO_CONFIG.motion.durations.scene, ease: 'power2.out' }) : null;

        const onPointerMove = (e: PointerEvent) => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;

          gridX(relX * 12);
          gridY(relY * 12);
          glowX(relX * 28);
          glowY(relY * 28);
          galX?.(relX * 18);
          galY?.(relY * 18);
        };

        const onPointerLeave = () => {
          gridX(0);
          gridY(0);
          glowX(0);
          glowY(0);
          galX?.(0);
          galY?.(0);
        };

        const el = containerRef.current;
        if (el) {
          el.addEventListener('pointermove', onPointerMove, { passive: true });
          el.addEventListener('pointerleave', onPointerLeave, { passive: true });
        }

        // Magnetic Attraction Physics for Primary & Secondary CTAs (max 6px pull)
        const magneticCleanups: (() => void)[] = [];
        const setupMagnetic = (btn: HTMLElement | null, maxPull = 6) => {
          if (!btn) return;
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.32, ease: 'power2.out' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.32, ease: 'power2.out' });
          const onMove = (ev: MouseEvent) => {
            const b = btn.getBoundingClientRect();
            const dx = ev.clientX - (b.left + b.width / 2);
            const dy = ev.clientY - (b.top + b.height / 2);
            const clampedX = Math.max(-maxPull, Math.min(maxPull, dx * 0.18));
            const clampedY = Math.max(-maxPull, Math.min(maxPull, dy * 0.18));
            xTo(clampedX);
            yTo(clampedY);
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

        setupMagnetic(primaryCtaRef.current, HERO_CONFIG.motion.magneticPull);
        setupMagnetic(secondaryCtaRef.current, HERO_CONFIG.motion.magneticPull);

        removePointerListeners = () => {
          if (el) {
            el.removeEventListener('pointermove', onPointerMove);
            el.removeEventListener('pointerleave', onPointerLeave);
          }
          magneticCleanups.forEach((fn) => fn());
        };
      }

    });

    return () => {
      ctx.revert();
      removeEntranceListeners?.();
      removePointerListeners?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      aria-label="Enterprise Architecture Introduction"
      className="relative h-[100svh] min-h-[660px] max-h-[1080px] w-full flex flex-col justify-between text-[#F4F7F6] overflow-hidden pt-20 sm:pt-24 lg:pt-20 xl:pt-24 pb-3 sm:pb-4 bg-transparent"
    >
      {/* ============================================================
          ATMOSPHERIC ENVIRONMENT & SPATIAL VOLUMETRIC BACKGROUND
          - Midnight navy (#050B17) & deep blue (#091426) spatial atmosphere
          - Controlled transitions between deep navy, dark teal (#063C43) and restrained indigo (#28204B)
          - Multi-layered depth with zero harsh gradient circles or neon bloom
          - Fine SVG dither/grain overlay to eliminate banding
          ============================================================ */}
      <div
        id="hero-bg"
        className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
        aria-hidden="true"
        style={{
          backgroundColor: '#050B17',
          backgroundImage:
            'radial-gradient(140% 110% at 28% 46%, #09192C 0%, #071726 32%, #050E1C 62%, #030712 100%)',
        }}
      >
        {/* Layer 1: Atmospheric spatial gradients (Teal core near planet + Restrained indigo in cosmic depth + Warm amber partner echo) */}
        <div
          ref={bgGlowRef}
          className="hero-bg-glow absolute inset-0 pointer-events-none will-change-transform"
          style={{
            background:
              'radial-gradient(110% 85% at 28% 50%, rgba(10, 82, 92, 0.28) 0%, rgba(6, 60, 67, 0.14) 42%, transparent 72%), ' +
              'radial-gradient(120% 90% at 84% 20%, rgba(40, 32, 75, 0.24) 0%, rgba(20, 16, 46, 0.10) 48%, transparent 76%), ' +
              'radial-gradient(90% 70% at 52% 82%, rgba(6, 60, 67, 0.16) 0%, rgba(5, 11, 23, 0.06) 52%, transparent 80%), ' +
              'radial-gradient(70% 50% at 76% 68%, rgba(255, 181, 71, 0.045) 0%, transparent 65%)',
          }}
        />

        {/* Layer 2: Celestial Horizon Depth Backing (Seamlessly anchors 3D Volumetric Horizon Sheet) */}
        <div
          ref={galacticRef}
          className="hero-bg-galactic absolute inset-x-0 top-0 bottom-0 pointer-events-none will-change-transform overflow-hidden"
        >
          {/* Galactic Disc Gaseous Belt (Continuous Across Entire Hero Width) */}
          <div
            className="hero-bg-galactic-dust absolute inset-x-0 h-[320px] pointer-events-none will-change-transform opacity-70"
            style={{
              top: `${HERO_CONFIG.galacticHorizon.yPercent}%`,
              transform: 'translateY(-50%)',
              background:
                'radial-gradient(ellipse 95% 65% at 48% 50%, rgba(10, 82, 92, 0.26) 0%, rgba(40, 32, 75, 0.14) 44%, rgba(9, 20, 38, 0.06) 75%, transparent 100%)',
              filter: 'blur(42px)',
            }}
          />

          {/* Central Dark Rift / Dust Filament (Subtle Interstellar Dust Band) */}
          <div
            className="absolute inset-x-0 h-[18px] pointer-events-none opacity-30 mix-blend-multiply"
            style={{
              top: `${HERO_CONFIG.galacticHorizon.yPercent}%`,
              transform: 'translateY(-50%)',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(5, 11, 23, 0.40) 15%, rgba(5, 11, 23, 0.70) 45%, rgba(5, 11, 23, 0.70) 55%, rgba(5, 11, 23, 0.40) 85%, transparent 100%)',
              filter: 'blur(4px)',
            }}
          />

          {/* Anamorphic Horizontal Horizon Core Ray (Razor-Thin 1.5px Optical Anchor, Zero Neon Bloom) */}
          <div
            className="hero-bg-galactic-ray absolute inset-x-0 h-[1.5px] pointer-events-none will-change-transform z-10"
            style={{
              top: `${HERO_CONFIG.galacticHorizon.yPercent}%`,
              transform: 'translateY(-50%)',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(40, 198, 192, 0.12) 12%, rgba(66, 217, 204, 0.38) 28%, rgba(220, 232, 240, 0.72) 48%, #ffffff 50%, rgba(220, 232, 240, 0.72) 52%, rgba(66, 217, 204, 0.38) 72%, rgba(40, 198, 192, 0.12) 88%, transparent 100%)',
              boxShadow:
                '0 0 10px rgba(66, 217, 204, 0.40), 0 0 24px rgba(6, 60, 67, 0.30)',
            }}
          />

          {/* Soft Atmospheric Horizon Dispersion Glow (Restrained Falloff) */}
          <div
            className="absolute inset-x-0 h-[120px] pointer-events-none opacity-65"
            style={{
              top: `${HERO_CONFIG.galacticHorizon.yPercent}%`,
              transform: 'translateY(-50%)',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(6, 60, 67, 0.10) 16%, rgba(40, 198, 192, 0.22) 42%, rgba(220, 232, 240, 0.38) 50%, rgba(40, 198, 192, 0.22) 58%, rgba(6, 60, 67, 0.10) 84%, transparent 100%)',
              filter: 'blur(20px)',
            }}
          />
        </div>

        {/* Layer 3: Ultra-delicate precision datum grid with corner crosshairs */}
        <div
          ref={bgGridRef}
          className="hero-bg-grid absolute inset-0 pointer-events-none will-change-transform opacity-30"
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="space-grid" width="160" height="160" patternUnits="userSpaceOnUse">
                <path d="M 160 0 L 0 0 0 160" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="0.9" fill="rgba(34, 169, 162, 0.30)" />
                <path d="M -4 0 L 4 0 M 0 -4 L 0 4" stroke="rgba(40, 198, 192, 0.20)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#space-grid)" />
          </svg>
        </div>

        {/* Layer 4: Faint film grain / dither texture to eliminate gradient banding */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-[1] opacity-20 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* ============================================================
          3D VIEWPORT LAYER (Full-bleed across the entire hero background)
          Hosts Drei scoped View - Fingerprint sculpture, sweeping planetary
          orbits, traveling photons, and stardust field.
          Remount Order #0: Scene Canvas at z-index 0
          ============================================================ */}
      <div
        id="hero-visual"
        ref={visualRef}
        className="absolute inset-0 w-full h-full pointer-events-auto z-0 overflow-hidden"
      >
        <HeroOrbit />
      </div>

      {/* ============================================================
          MAIN VIEWPORT CONTENT (Responsive Grid, max-w-[1280px])
          Desktop (>=1280): Left 50% planet anchor / Right 50% headline
          Tablet (768-1279): Planet scales to ~85% above, headline below
          Mobile (<768): Planet centered in upper ~40vh, headline below, CTAs stacked
          Remount Order #2: Content at z-index 2 (crisply above 3D scene & scrim)
          ============================================================ */}
      <div className="relative z-[2] w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 flex-1 flex flex-col justify-center my-auto min-h-0 pointer-events-none">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6 xl:gap-8 items-center w-full my-auto">

          {/* TOP / LEFT: Transparent spatial anchor for 3D Planet */}
          <div
            id="hero-core-anchor"
            className="xl:col-span-6 flex items-center justify-center relative order-1 h-[230px] sm:h-[300px] xl:h-[540px] w-full pointer-events-none"
          >
            {/* Transparent spatial anchor preserves layout and bounds 3D planet */}
          </div>

          {/* BOTTOM / RIGHT: Editorial Typography Block (with soft dark gradient scrim) */}
          <div className="xl:col-span-6 flex flex-col justify-center z-[2] order-2 pl-0 xl:pl-6 my-auto pointer-events-auto relative">
            {/* Ultra-soft feathered radial scrim behind headline with zero visible box borders */}
            <div
              className="absolute -inset-x-24 -inset-y-20 z-[1] pointer-events-none"
              style={{
                opacity: HERO_CONFIG.layoutZones.scrimOpacity,
                background:
                  'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(3, 7, 18, 0.45) 0%, rgba(3, 7, 18, 0.18) 40%, transparent 70%)',
                filter: 'blur(48px)',
              }}
              aria-hidden="true"
            />

            <div className="flex flex-col text-left relative z-[2]">
              {/* Reading Order #1: Trust badges (single quiet row, smaller dark pills) */}
              <div className="hero-eyebrow flex flex-wrap items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4 select-none">
                {/* SAP Gold Partner Pill */}
                <div className="hero-badge-pill shrink-0 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                  <Image
                    src="/brand/sap-gold-logo.png"
                    alt="SAP Gold Partner"
                    width={34}
                    height={18}
                    className="h-3.5 w-auto object-contain brightness-110"
                  />
                  <span className="text-[11px] font-sans font-medium tracking-wide text-slate-300">
                    Gold Partner
                  </span>
                </div>

                {/* Oracle Partner Pill */}
                <div className="hero-badge-pill shrink-0 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
                  <Image
                    src="/brand/oracle-partner-logo.png"
                    alt="Oracle Partner"
                    width={40}
                    height={14}
                    className="h-3 w-auto object-contain brightness-110"
                  />
                  <span className="text-[11px] font-sans font-medium tracking-wide text-slate-300">
                    Partner
                  </span>
                </div>

                {/* ISO 27001 Pill */}
                <div className="hero-badge-pill shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
                  <span className="text-[11px] font-sans font-medium tracking-wider text-slate-300">
                    ISO 27001
                  </span>
                </div>
              </div>

              {/* Reading Order #2: Headline in exactly 3 lines: Your customers / and employees / deserve better. */}
              <h1 className="hero-h1 text-[clamp(2.35rem,4.4vw,4.75rem)] font-display tracking-[-0.03em] leading-[1.04] font-semibold text-balance">
                <span className="hero-h1-mask block overflow-hidden">
                  <span className="hero-h1-inner block font-semibold text-[#F4F7F6]">
                    Your customers
                  </span>
                </span>
                <span className="hero-h1-mask block overflow-hidden mt-0.5">
                  <span className="hero-h1-inner block font-semibold text-[#F4F7F6]">
                    and employees
                  </span>
                </span>
                <span className="hero-h1-mask block overflow-hidden mt-0.5">
                  <span className="hero-h1-inner hero-h1-highlight block font-semibold text-[#22A9A2]">
                    deserve better.
                  </span>
                </span>
              </h1>

              {/* Reading Order #3: Subline in ~65% opacity */}
              <p className="hero-subcopy text-sm sm:text-base lg:text-[1.125rem] font-medium text-slate-300/70 mt-3 sm:mt-4 font-display tracking-[-0.01em] leading-relaxed max-w-[28ch]">
                Let&apos;s do it together.
              </p>

              {/* Reading Order #4: CTAs (Full-width stacked on mobile, inline on desktop) */}
              <div className="hero-ctas flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-5 sm:mt-6">
                {/* Primary CTA: Solid emerald with inner highlight, soft glow, and light sweep */}
                <Link
                  ref={primaryCtaRef}
                  href="#capabilities"
                  className="group relative inline-flex items-center justify-center gap-3 h-12 sm:h-14 px-7 sm:px-8 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs sm:text-sm font-semibold tracking-wide shadow-[0_0_24px_rgba(34,169,162,0.30)] hover:shadow-[0_0_32px_rgba(34,169,162,0.48)] border-t border-white/25 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712] will-change-transform"
                >
                  <span className="relative z-10">Explore our offerings</span>
                  <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
                  {/* Subtle animated light sweep on hover */}
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform ease-in-out pointer-events-none" />
                </Link>

                {/* Secondary CTA: Ghost 'Watch story' with circular play icon and thin border */}
                <button
                  ref={secondaryCtaRef}
                  type="button"
                  onClick={() => setStoryModalOpen(true)}
                  className="group inline-flex items-center justify-center gap-3 h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-[#F4F7F6] hover:text-white border border-white/12 hover:border-[#22A9A2]/60 shadow-[0_0_20px_rgba(255,255,255,0.03)] hover:shadow-[0_0_24px_rgba(34,169,162,0.18)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712] will-change-transform"
                >
                  <span className="w-8 h-8 rounded-full border border-white/20 group-hover:border-[#22A9A2] bg-white/10 flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                    <Play className="w-3 h-3 fill-current text-[#F4F7F6] group-hover:text-[#22A9A2] transition-colors translate-x-0.5" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium tracking-wide">Watch story</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ============================================================
          Reading Order #5: BOTTOM SECTION BAR
          Scroll Indicator (Left) & Stats (Right)
          Borderless row with hairline dividers, no gray frosted slab
          Remount Order #2: Content at z-index 2
          ============================================================ */}
      <div className="relative z-[2] w-full max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 pb-3 sm:pb-4 pointer-events-auto">
        <div className="hero-bottom-bar w-full flex flex-col sm:flex-row items-center sm:items-baseline justify-between gap-5 sm:gap-6 pt-3 border-none bg-transparent">
          {/* Bottom-Left: Scroll to explore */}
          <HeroScrollIndicator />

          {/* Bottom-Right: 3 Company Key Metrics */}
          <HeroStats />
        </div>
      </div>

      {/* ============================================================
          INTERACTIVE BRAND STORY MODAL (Watch story CTA)
          ============================================================ */}
      {storyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xl animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#031815] border border-white/15 p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200 text-[#F4F7F6]">
            {/* Close Button */}
            <button
              onClick={() => setStoryModalOpen(false)}
              aria-label="Close story preview"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-slate-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Content */}
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
              <span className="text-xs font-mono uppercase font-semibold text-[#38e8db]">
                Ink IT Solutions Dossier
              </span>
            </div>

            <h3 id="story-modal-title" className="text-2xl font-bold tracking-tight text-[#F4F7F6]">
              Transforming Enterprise Architecture with Precision
            </h3>

            <p className="text-sm text-slate-300/80 leading-relaxed mt-3">
              Founded in Melbourne in 2014, INK IT Solutions is an SAP Gold Partner with delivery teams across India, the Middle East, the United States, Malaysia, and Singapore. Its published services include SAP S/4HANA, SAP CX, SAP SuccessFactors, SAP BTP, and enterprise application support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200 font-medium">
                  SAP Gold Partner Certified Delivery
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200 font-medium">
                  ISO 27001 certified
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200 font-medium">
                  Clean Core Architectural Protocol
                </span>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => setStoryModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-semibold text-slate-300 hover:bg-white/10 transition-colors"
              >
                Close
              </button>
              <Link
                href="/about-us"
                onClick={() => setStoryModalOpen(false)}
                className="px-5 py-2.5 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-xs font-semibold text-white transition-colors"
              >
                Read full overview
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          SKIP INTRO CONTROL
          Anchored in upper right below header during first entrance.
          Floating "Replay intro" removed to eliminate UI clutter.
          ============================================================ */}
      {showSkipIntro && (
        <button
          type="button"
          onClick={() => skipEntranceRef.current?.()}
          aria-label="Skip introduction animation"
          className="hero-skip-intro absolute top-20 sm:top-24 right-6 sm:right-10 lg:right-12 z-30 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#030712]/80 hover:bg-[#050B1A] text-slate-300 hover:text-white border border-white/15 hover:border-white/35 backdrop-blur-md text-[11px] font-mono tracking-wider uppercase transition-all duration-200 pointer-events-auto shadow-xl group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2]"
        >
          <span>Skip Intro</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-slate-400 group-hover:text-white font-mono">Esc</span>
        </button>
      )}
    </section>
  );
}
