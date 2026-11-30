'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { scrollDirector } from './ScrollDirector';

// Designated Brand Assets
export const INTRO_MARK_SRC = '/brand/ink-fingerprint-mark.svg';
export const INTRO_LOCKUP_SRC = '/brand/logo-white.svg';

const WORDMARK_PATHS = [
  'M51.25,26.09l-0.1-18.34l2.74-0.01l0.1,18.34L51.25,26.09z',
  'M61.82,26.03l-3.48-13.27l0.07,13.29l-2.46,0.01l-0.1-18.34l3.43-0.02l2.87,10.97L62.1,7.69l2.44-0.01l0.1,18.34 L61.82,26.03z',
  'M72.84,25.98l-2.7-7.3l-0.84,1.68L69.34,26l-2.74,0.01L66.5,7.67l2.74-0.01l0.04,7.99l3.54-8.01l2.74-0.01l-3.76,8.2 l3.86,10.15L72.84,25.98z',
  'M80.76,25.94l-0.1-18.34l2.74-0.01l0.09,18.34L80.76,25.94z',
  'M84.61,10.19l-0.01-2.62l8.46-0.04l0.01,2.62l-2.86,0.01l0.08,15.72l-2.74,0.01l-0.08-15.72L84.61,10.19z',
  'M97.78,11.91c-0.01-1.49,0.33-2.63,1-3.43s1.68-1.2,3-1.21s2.33,0.39,3.02,1.18c0.68,0.79,1.03,1.93,1.04,3.41l0,0.58 l-2.59,0.01l0-0.76c-0.01-1.21-0.47-1.81-1.38-1.8c-0.91,0-1.36,0.61-1.36,1.82c0,0.68,0.19,1.32,0.56,1.92 c0.37,0.6,0.81,1.15,1.34,1.63c0.53,0.49,1.05,1,1.59,1.53s0.98,1.19,1.35,1.99c0.37,0.79,0.56,1.67,0.56,2.63 c0.01,1.48-0.33,2.63-1.03,3.42c-0.69,0.8-1.7,1.2-3.03,1.21s-2.34-0.38-3.04-1.18c-0.7-0.79-1.06-1.93-1.06-3.41l-0.01-1.13 l2.59-0.01l0.01,1.31c0.01,1.19,0.48,1.78,1.43,1.77s1.42-0.6,1.41-1.79c0-0.68-0.19-1.32-0.56-1.92s-0.81-1.14-1.34-1.63 c-0.52-0.49-1.05-0.99-1.59-1.53c-0.53-0.53-0.98-1.19-1.35-1.98C97.97,13.74,97.78,12.87,97.78,11.91z',
  'M107.25,21.4l-0.05-9.54c-0.01-1.47,0.34-2.61,1.05-3.41c0.71-0.81,1.74-1.21,3.08-1.22s2.37,0.39,3.09,1.19 c0.72,0.8,1.08,1.93,1.09,3.4l0.05,9.54c0.01,1.47-0.34,2.6-1.05,3.41c-0.71,0.81-1.73,1.21-3.08,1.22 c-1.34,0.01-2.38-0.39-3.09-1.19C107.62,24,107.26,22.86,107.25,21.4z M109.94,11.66l0.05,9.91c0.01,1.2,0.48,1.8,1.43,1.8 s1.41-0.61,1.41-1.81l-0.05-9.91c-0.01-1.21-0.48-1.81-1.43-1.8S109.93,10.45,109.94,11.66z',
  'M117.35,25.75L117.26,7.4L120,7.39l0.08,15.72l4.5-0.02l0.01,2.62L117.35,25.75z',
  'M125.57,7.36l2.74-0.01l0.07,14.15c0.01,1.19,0.48,1.78,1.43,1.77c0.95,0,1.42-0.6,1.41-1.79l-0.07-14.15l2.59-0.01 l0.07,13.97c0.01,1.48-0.33,2.63-1.03,3.43c-0.69,0.8-1.7,1.2-3.03,1.21s-2.34-0.38-3.04-1.18c-0.7-0.79-1.05-1.93-1.06-3.41 L125.57,7.36z',
  'M134.81,9.93l-0.01-2.62l8.46-0.04l0.01,2.62l-2.86,0.02l0.08,15.72l-2.74,0.01l-0.08-15.72L134.81,9.93z',
  'M144.55,25.61l-0.09-18.34l2.74-0.01l0.09,18.34L144.55,25.61z',
  'M149.03,21.18l-0.05-9.54c-0.01-1.47,0.34-2.61,1.05-3.41c0.71-0.81,1.74-1.21,3.08-1.22c1.34-0.01,2.37,0.39,3.09,1.19 c0.72,0.8,1.08,1.93,1.09,3.4l0.05,9.54c0.01,1.47-0.34,2.6-1.05,3.41c-0.71,0.81-1.74,1.21-3.08,1.22 c-1.34,0.01-2.37-0.39-3.09-1.19C149.4,23.78,149.03,22.65,149.03,21.18z M151.71,11.44l0.05,9.91c0.01,1.2,0.48,1.81,1.43,1.8 c0.95,0,1.42-0.61,1.41-1.81l-0.05-9.91c-0.01-1.21-0.48-1.81-1.43-1.8C152.18,9.63,151.71,10.24,151.71,11.44z',
  'M164.97,25.5l-3.48-13.27l0.07,13.29l-2.46,0.01l-0.09-18.34l3.43-0.02l2.87,10.97l-0.06-10.98l2.44-0.01l0.09,18.34 L164.97,25.5z',
  'M169.33,11.54c-0.01-1.49,0.33-2.63,1-3.43c0.68-0.8,1.68-1.2,3-1.21c1.33-0.01,2.33,0.39,3.02,1.18 c0.68,0.79,1.03,1.93,1.04,3.41l0,0.58l-2.59,0.01l0-0.76c-0.01-1.21-0.47-1.81-1.38-1.8c-0.91,0-1.36,0.61-1.36,1.82 c0,0.68,0.19,1.32,0.56,1.92c0.37,0.6,0.81,1.15,1.34,1.63c0.53,0.49,1.05,1,1.59,1.52c0.53,0.53,0.98,1.19,1.35,1.99 c0.37,0.79,0.56,1.67,0.56,2.63c0.01,1.48-0.33,2.63-1.03,3.43c-0.69,0.8-1.7,1.2-3.03,1.21s-2.34-0.39-3.04-1.18 s-1.06-1.93-1.06-3.41l-0.01-1.13l2.59-0.01l0.01,1.31c0.01,1.19,0.48,1.78,1.43,1.77s1.42-0.6,1.41-1.79 c0-0.68-0.19-1.32-0.56-1.92c-0.37-0.6-0.82-1.14-1.34-1.63c-0.53-0.49-1.05-1-1.59-1.53c-0.53-0.53-0.99-1.19-1.35-1.98 C169.52,13.37,169.33,12.5,169.33,11.54z',
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function subscribeIntro(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('inkit-intro-done', callback);
  return () => window.removeEventListener('inkit-intro-done', callback);
}

function getClientIntroSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  if ((window as unknown as { __inkit_intro_done?: boolean }).__inkit_intro_done === true) {
    return true;
  }
  const searchParams = new URLSearchParams(window.location.search);
  const force = searchParams.get('intro') === '1' || searchParams.has('forceIntro');
  if (force) return false;

  // Intro loader should ONLY appear on the landing page ('/')
  if (window.location.pathname !== '/') return true;

  return (
    searchParams.get('intro') === '0' ||
    (window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
    searchParams.get('screenshot') === '1' ||
    document.documentElement.classList.contains('ink-intro-bypassed') ||
    (window as unknown as { __inkit_spa_active?: boolean }).__inkit_spa_active === true
  );
}

function getServerIntroSnapshot(): boolean {
  return false;
}

function setChromeReady() {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-chrome', 'ready');
    window.dispatchEvent(new CustomEvent('inkit-chrome-ready'));
  }
}

export function IntroController({ onIntroComplete }: { onIntroComplete?: () => void }) {
  const isDone = useSyncExternalStore(
    subscribeIntro,
    getClientIntroSnapshot,
    getServerIntroSnapshot
  );

  const [percent, setPercent] = useState(0);
  const [ridgeStops, setRidgeStops] = useState<{ s1: string; s2: string }[]>(() =>
    FINGERPRINT_RIDGES.map(() => ({ s1: '0%', s2: '4%' }))
  );
  const [pulseScale, setPulseScale] = useState(1.0);
  const [glowOpacity, setGlowOpacity] = useState(0);
  const [markOffset, setMarkOffset] = useState({ x: 128, scale: 2.0 });
  const [wordmarkWipe, setWordmarkWipe] = useState('100%');
  const [taglineOpacity, setTaglineOpacity] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [exitRadius, setExitRadius] = useState(150);

  const containerRef = useRef<HTMLDivElement>(null);

  // Initial site load sequence (minimum 2.5s contract)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mainEl = document.getElementById('main-content');

    // 7.5s Failsafe timer: absolute guarantee that chrome becomes ready
    const failsafeTimer = setTimeout(() => {
      setChromeReady();
      if (mainEl) {
        mainEl.removeAttribute('inert');
        mainEl.removeAttribute('aria-hidden');
      }
    }, 7500);

    // Immediate bypass for ?intro=0, SCREENSHOT=1, or client navigation back to '/'
    if (isDone) {
      setChromeReady();
      (window as unknown as { __inkit_spa_active?: boolean }).__inkit_spa_active = true;
      if (mainEl) {
        mainEl.removeAttribute('inert');
        mainEl.removeAttribute('aria-hidden');
      }
      scrollDirector.unfreeze();
      document.documentElement.style.overflow = '';
      window.dispatchEvent(new CustomEvent('inkit-intro-complete'));
      onIntroComplete?.();
      return () => clearTimeout(failsafeTimer);
    }

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Freeze scroll & trap during intro
    scrollDirector.freeze();
    document.documentElement.style.overflow = 'hidden';
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    if (mainEl) {
      mainEl.setAttribute('inert', '');
      mainEl.setAttribute('aria-hidden', 'true');
    }

    // Handle Reduced Motion (800ms static lockup + counter, no draw-in animation)
    if (isReduced) {
      setChromeReady();
      setRidgeStops(FINGERPRINT_RIDGES.map(() => ({ s1: '100%', s2: '100%' })));
      setMarkOffset({ x: 0, scale: 1.0 });
      setWordmarkWipe('0%');
      setTaglineOpacity(1);

      const reducedStartTime = performance.now();
      let animId: number;

      const reducedTick = (now: number) => {
        const elapsed = now - reducedStartTime;
        const progress = Math.min(1.0, elapsed / 800);
        setPercent(Math.floor(progress * 100));

        if (progress < 1.0) {
          animId = requestAnimationFrame(reducedTick);
        } else {
          setIsExiting(true);
          setChromeReady();
          window.dispatchEvent(new CustomEvent('inkit-planet-ignite'));
          window.dispatchEvent(new CustomEvent('inkit-intro-exit-start'));
          window.dispatchEvent(new CustomEvent('inkit-intro-complete'));

          setTimeout(() => {
            try {
              (window as unknown as { __inkit_intro_done?: boolean }).__inkit_intro_done = true;
              (window as unknown as { __inkit_spa_active?: boolean }).__inkit_spa_active = true;
              document.documentElement.classList.add('ink-intro-bypassed');
              window.dispatchEvent(new CustomEvent('inkit-intro-done'));
              scrollDirector.unfreeze();
              document.documentElement.style.overflow = '';
              if (mainEl) {
                mainEl.removeAttribute('inert');
                mainEl.removeAttribute('aria-hidden');
                mainEl.focus({ preventScroll: true });
              }
              onIntroComplete?.();
            } finally {
              setChromeReady();
            }
          }, 150);
        }
      };

      animId = requestAnimationFrame(reducedTick);
      return () => {
        clearTimeout(failsafeTimer);
        cancelAnimationFrame(animId);
        setChromeReady();
        if (mainEl) {
          mainEl.removeAttribute('inert');
          mainEl.removeAttribute('aria-hidden');
        }
      };
    }

    // Standard Intro Sequence (>= 2600ms contract, synchronized with real loading progress)
    let elapsed = 0;
    let smoothProgress = 0;
    let holdElapsed = 0;
    let exitElapsed = 0;
    let lastTime = performance.now();
    let isPaused = document.visibilityState === 'hidden';
    let exitTriggered = false;
    let enterCh1Dispatched = false;
    let exitCompleted = false;
    let animId: number;
    let qaFrozenTime: number | null = null;

    const searchParams = new URLSearchParams(window.location.search);
    const paramTime = searchParams.get('intro_time');
    if (paramTime) {
      qaFrozenTime = parseFloat(paramTime);
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        isPaused = true;
      } else {
        isPaused = false;
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let docLoaded = document.readyState === 'complete';
    const handleWindowLoad = () => {
      docLoaded = true;
    };
    if (!docLoaded) {
      window.addEventListener('load', handleWindowLoad, { once: true });
    }

    let fontsReady = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    let webglSupported = false;
    try {
      const testCanvas = document.createElement('canvas');
      webglSupported = !!(
        window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
      );
    } catch {
      webglSupported = false;
    }

    const applyFrame = (ms: number) => {
      const sec = ms / 1000;

      // 1. Update 16 ridge directional masks (ridge i starts at 0.25 + i * 0.07s, duration 0.9s)
      const nextStops = FINGERPRINT_RIDGES.map((_, i) => {
        const startSec = 0.25 + i * 0.07;
        const p = Math.max(0, Math.min(1.0, (sec - startSec) / 0.9));
        const eased = easeInOutCubic(p);
        return {
          s1: (eased * 100).toFixed(1) + '%',
          s2: Math.min(100, eased * 100 + 4).toFixed(1) + '%',
        };
      });
      setRidgeStops(nextStops);

      // 2. Pulse when all ridges complete (scale 1 -> 1.02 -> 1, glow behind at 18% opacity)
      if (sec >= 1.75 && sec < 1.95) {
        const pulseP = (sec - 1.75) / 0.2;
        const s = 1.0 + Math.sin(pulseP * Math.PI) * 0.02;
        setPulseScale(s);
        setGlowOpacity(Math.sin(pulseP * Math.PI) * 0.18);
      } else {
        setPulseScale(1.0);
        setGlowOpacity(0);
      }

      // 3. Stage 2 (lockup): at ≈ 1.95s the mark translates to its lockup position (FLIP, 500ms)
      if (sec < 1.95) {
        setMarkOffset({ x: 128, scale: 2.0 });
        setWordmarkWipe('100%');
        setTaglineOpacity(0);
      } else {
        const flipP = Math.min(1.0, (sec - 1.95) / 0.5);
        const flipEase = easeInOutCubic(flipP);
        setMarkOffset({
          x: 128 * (1 - flipEase),
          scale: 2.0 - 1.0 * flipEase,
        });

        const wipeP = Math.min(1.0, (sec - 1.95) / 0.45);
        const wipeEase = 1 - Math.pow(1 - wipeP, 3);
        setWordmarkWipe(((1 - wipeEase) * 100).toFixed(1) + '%');

        const tagP = Math.min(1.0, (sec - 2.05) / 0.4);
        setTaglineOpacity(Math.max(0, Math.min(1.0, tagP)));
      }
    };

    (window as unknown as { __introSetTime?: (ms: number) => void }).__introSetTime = (ms: number) => {
      qaFrozenTime = ms;
      applyFrame(ms);
      const timeFrac = Math.min(1.0, ms / 2500);
      setPercent(Math.min(100, Math.floor(easeInOutCubic(timeFrac) * 100)));
      if (ms >= 2500) {
        const exitP = Math.min(1.0, (ms - 2500) / 900);
        setIsExiting(true);
        setExitRadius(150 * (1 - easeInOutCubic(exitP)));
      } else {
        setIsExiting(false);
        setExitRadius(150);
      }
    };

    const finishIntro = () => {
      if (exitCompleted) return;
      exitCompleted = true;
      try {
        (window as unknown as { __inkit_intro_done?: boolean }).__inkit_intro_done = true;
        (window as unknown as { __inkit_spa_active?: boolean }).__inkit_spa_active = true;
        document.documentElement.classList.add('ink-intro-bypassed');
        window.dispatchEvent(new CustomEvent('inkit-intro-done'));
        window.dispatchEvent(new CustomEvent('inkit-intro-complete'));

        scrollDirector.unfreeze();
        document.documentElement.style.overflow = '';

        if (mainEl) {
          mainEl.removeAttribute('inert');
          mainEl.removeAttribute('aria-hidden');
          mainEl.focus({ preventScroll: true });
        }
        onIntroComplete?.();
      } finally {
        setChromeReady();
      }
    };

    const tick = (now: number) => {
      if (qaFrozenTime !== null) {
        applyFrame(qaFrozenTime);
        const timeFrac = Math.min(1.0, qaFrozenTime / 2500);
        setPercent(Math.min(100, Math.floor(easeInOutCubic(timeFrac) * 100)));
        animId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(100, Math.max(0, now - lastTime));
      lastTime = now;

      if (!isPaused) {
        elapsed += dt;
      }

      // Compute real loading readiness (0.0 -> 1.0)
      let realProgress = 0;
      if (docLoaded || document.readyState === 'complete') {
        realProgress += 0.15;
      }
      if (fontsReady || (document.fonts && document.fonts.check('800 64px "Plus Jakarta Sans"'))) {
        realProgress += 0.15;
      }
      if (!webglSupported) {
        if (docLoaded || elapsed >= 400) {
          realProgress += 0.7;
        }
      } else {
        if (document.getElementById('webgl') || document.getElementById('webgl-container') || document.querySelector('canvas')) {
          realProgress += 0.2;
        }
        if ((window as unknown as { __planetReady?: boolean }).__planetReady) {
          realProgress += 0.25;
        }
        if ((window as unknown as { __firstFrameRendered?: boolean }).__firstFrameRendered) {
          realProgress += 0.25;
        }
      }

      // Failsafe: after 6.0s, allow completion so user is never stuck
      if (elapsed >= 6000) {
        realProgress = 1.0;
      }
      realProgress = Math.min(1.0, realProgress);

      if (!exitTriggered && !isPaused) {
        // Target progress stays slightly below 1.0 until all real assets are ready,
        // and advances smoothly so the full logo uncover + 0-100% count-up is always visible.
        const targetProgress = realProgress >= 0.999 ? 1.0 : Math.min(realProgress, 0.94);
        const maxStep = dt / 2600; // Minimum ~2.6s for full 0 -> 100% animation
        if (smoothProgress < targetProgress) {
          const catchupStep = Math.min(dt / 900, (targetProgress - smoothProgress) * 0.12 + maxStep);
          smoothProgress = Math.min(targetProgress, smoothProgress + Math.max(maxStep * 0.85, Math.min(maxStep * 1.6, catchupStep)));
        }

        const displayPercent = Math.min(100, Math.round(smoothProgress * 100));
        setPercent(displayPercent);

        // Drive logo uncover animation directly from smoothProgress (0..1 -> 0..2500ms)
        applyFrame(smoothProgress * 2500);

        // Once 100% and full logo uncover are reached, hold briefly (~280ms) before iris exit
        if (smoothProgress >= 0.999) {
          smoothProgress = 1.0;
          setPercent(100);
          applyFrame(2500);
          holdElapsed += dt;
          if (holdElapsed >= 280) {
            exitTriggered = true;
            setIsExiting(true);
            setChromeReady();
            window.dispatchEvent(new CustomEvent('inkit-planet-ignite'));
            window.dispatchEvent(new CustomEvent('inkit-intro-exit-start'));
          }
        }
      } else if (exitTriggered && !isPaused) {
        exitElapsed += dt;
        const exitP = Math.min(1.0, exitElapsed / 900);
        setExitRadius(150 * (1 - easeInOutCubic(exitP)));

        if (exitElapsed >= 350 && !enterCh1Dispatched) {
          enterCh1Dispatched = true;
          window.dispatchEvent(new CustomEvent('inkit-intro-enter-ch1'));
        }

        if (exitElapsed >= 900) {
          setExitRadius(0);
          finishIntro();
          return;
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(failsafeTimer);
      cancelAnimationFrame(animId);
      window.removeEventListener('load', handleWindowLoad);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      setChromeReady();
      if (mainEl) {
        mainEl.removeAttribute('inert');
        mainEl.removeAttribute('aria-hidden');
      }
    };
  }, [isDone, onIntroComplete]);

  // If initial intro is done, do not render anything
  if (isDone) return null;

  return (
    <div
      ref={containerRef}
      id="intro-controller"
      role="status"
      aria-live="polite"
      suppressHydrationWarning
      className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center pointer-events-auto select-none"
      style={{
        clipPath: isExiting
          ? `circle(${exitRadius.toFixed(1)}% at 50% 50%)`
          : 'circle(150% at 50% 50%)',
        transition: 'none',
        willChange: 'clip-path',
      }}
    >
      <span className="sr-only">Loading</span>

      {/* Full Brand Lockup Assembly (340px max width, centered in viewport) */}
      <div
        id="intro-lockup-assembly"
        className="relative flex items-center justify-center"
        style={{ width: '340px', height: '86px' }}
      >
        {/* Fingerprint Mark Wrapper (FLIP transition from center to lockup position) */}
        <div
          id="intro-mark-wrapper"
          className="absolute left-0 top-0 w-[84px] h-[86px]"
          style={{
            transform: `translateX(${markOffset.x.toFixed(2)}px) scale(${markOffset.scale.toFixed(3)})`,
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        >
          {/* Glow copy behind mark (at 18% opacity during pulse, not on mark itself) */}
          <div
            id="intro-mark-glow"
            className="absolute inset-0 pointer-events-none"
            style={{
              filter: 'blur(6px)',
              opacity: glowOpacity,
              transition: 'opacity 0.2s ease',
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="2 0 42 43"
              className="w-full h-full block"
              fill="#22A9A2"
              shapeRendering="geometricPrecision"
            >
              {FINGERPRINT_RIDGES.map((ridge) => (
                <path key={ridge.id} d={ridge.d} />
              ))}
            </svg>
          </div>

          {/* Clean Solid Fingerprint Mark: fill=#22A9A2, stroke=none, filter=none */}
          <svg
            id="intro-mark-svg"
            viewBox="2 0 42 43"
            className="w-full h-full block relative z-10"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
            style={{
              transform: `scale(${pulseScale.toFixed(3)})`,
              transformOrigin: 'center center',
              transition: 'transform 0.15s ease-out',
            }}
          >
            <defs>
              {FINGERPRINT_RIDGES.map((ridge, i) => (
                <React.Fragment key={`mask-frag-${ridge.id}`}>
                  <linearGradient
                    id={`intro-grad-${ridge.id}`}
                    x1="0"
                    y1="0"
                    x2="0.8"
                    y2="1"
                    gradientUnits="objectBoundingBox"
                  >
                    <stop
                      offset={ridgeStops[i]?.s1 || '0%'}
                      stopColor="#ffffff"
                    />
                    <stop
                      offset={ridgeStops[i]?.s2 || '4%'}
                      stopColor="#000000"
                    />
                  </linearGradient>
                  <mask
                    id={`intro-mask-${ridge.id}`}
                    maskContentUnits="objectBoundingBox"
                  >
                    <rect
                      x="0"
                      y="0"
                      width="1"
                      height="1"
                      fill={`url(#intro-grad-${ridge.id})`}
                    />
                  </mask>
                </React.Fragment>
              ))}
            </defs>

            {FINGERPRINT_RIDGES.map((ridge) => (
              <path
                key={ridge.id}
                id={`intro-${ridge.id}`}
                d={ridge.d}
                fill="#22A9A2"
                stroke="none"
                filter="none"
                mask={`url(#intro-mask-${ridge.id})`}
              />
            ))}
          </svg>
        </div>

        {/* Wordmark INK IT SOLUTIONS & Tagline (Stage 2 Lockup) */}
        <div
          id="intro-wordmark-group"
          className="absolute left-[96px] top-[14px] w-[244px] flex flex-col gap-1.5 pointer-events-none select-none"
        >
          {/* Wordmark wipe from left via clip-path (450ms) */}
          <div
            id="intro-wordmark-wipe"
            style={{
              clipPath: `inset(0 ${wordmarkWipe} 0 0)`,
              willChange: 'clip-path',
            }}
          >
            <svg
              viewBox="50 7 126 20"
              className="w-full h-[34px] block"
              shapeRendering="geometricPrecision"
              aria-hidden="true"
            >
              <g fill="#F4F7F6">
                {WORDMARK_PATHS.map((d, idx) => (
                  <path key={`wm-${idx}`} d={d} />
                ))}
              </g>
            </svg>
          </div>

          {/* Tagline: Inter 12px, .14em, --text-muted (#94A3B8) */}
          <span
            id="intro-tagline"
            className="font-sans text-[12px] tracking-[0.14em] text-[#94A3B8] uppercase leading-none"
            style={{
              opacity: taglineOpacity,
              willChange: 'opacity',
            }}
          >
            Imprint your future
          </span>
        </div>
      </div>

      {/* Counter 0-100% in Geist Mono with +32px extra gap (mt-14 instead of mt-6) to prevent crowding */}
      <div className="mt-14 flex flex-col items-center min-h-[24px]">
        <span
          data-numeric
          className="font-mono text-sm tracking-widest text-[#22A9A2] font-semibold"
        >
          {percent}%
        </span>
      </div>
    </div>
  );
}
