'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import HeroCanvas3D from './HeroCanvas3D';
import { HeroOrbitFallback } from '../brand/HeroOrbitFallback';
import { heroSatellites } from './heroOrbitData';
import { getReducedMotion } from '@/lib/motion';

let cachedWebGLSupport: boolean | null = null;
function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement('canvas');
    cachedWebGLSupport = !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

function checkSaveData(): boolean {
  if (typeof navigator === 'undefined') return false;
  // @ts-expect-error saveData standard property
  return navigator.connection && navigator.connection.saveData === true;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  return getReducedMotion();
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

interface HeroOrbitProps {
  progress?: number;
}

export default function HeroOrbit({ progress = 0 }: HeroOrbitProps) {
  const isReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [dpr, setDpr] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 1024 ? 1.0 : 1.5
  );
  const [enableTrails, setEnableTrails] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [enableDust, setEnableDust] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);
  const [visualContainer, setVisualContainer] = useState<HTMLElement | null>(null);

  const hasWebGL = typeof window !== 'undefined' && checkWebGLSupport() && !checkSaveData();
  const shouldRender3D = hasWebGL && !isReduced && mounted;

  // Mount after LCP via requestIdleCallback with safety fallback
  useEffect(() => {
    let idleId: number | undefined;
    let timerId: NodeJS.Timeout | undefined;
    let safetyTimer: NodeJS.Timeout | undefined;

    if (typeof window !== 'undefined') {
      const scheduleMount = () => {
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(() => setMounted(true));
        } else {
          timerId = setTimeout(() => setMounted(true), 150);
        }
      };

      if (document.readyState === 'complete' || document.readyState === 'interactive') {
        scheduleMount();
      } else {
        window.addEventListener('load', scheduleMount, { once: true });
      }

      // Safety fallback: ensure mounted after 350ms even if idle callback stalls
      safetyTimer = setTimeout(() => {
        setMounted(true);
      }, 350);
    }

    return () => {
      if (idleId && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) clearTimeout(timerId);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, []);

  // Viewport resize tracking (< 1024px mobile threshold)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkSize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setDpr(mobile ? 1.25 : 1.5);
      if (mobile) {
        setEnableTrails(false);
        setEnableDust(false);
      }
      setVisualContainer(document.getElementById('hero-visual'));
    };

    checkSize();
    window.addEventListener('resize', checkSize, { passive: true });
    return () => window.removeEventListener('resize', checkSize);
  }, [mounted]);

  // Pause rendering when hero is out of view or tab is hidden
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsVisible(false);
      } else {
        const rect = heroEl.getBoundingClientRect();
        setIsVisible(rect.bottom > 0 && rect.top < window.innerHeight);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Performance decline handler: drop DPR to 1, disable trails & dust
  const handlePerformanceDecline = useCallback(() => {
    setDpr(1.0);
    setEnableTrails(false);
    setEnableDust(false);
  }, []);

  const isPortaled = (isMobile || !shouldRender3D) && visualContainer !== null;

  // 3D Canvas or SVG Fallback
  const canvasContent = (
    <div
      ref={containerRef}
      className={
        isPortaled
          ? 'w-full h-full max-h-[380px] lg:max-h-[520px] relative pointer-events-auto flex items-center justify-center'
          : 'absolute inset-0 pointer-events-none z-0 overflow-hidden'
      }
      style={
        isPortaled
          ? {}
          : {
              // Legibility guard: nothing renders under headline, subcopy, and CTAs (cols 1-7)
              maskImage:
                'linear-gradient(to right, transparent 0%, transparent 38%, #000 58%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, transparent 38%, #000 58%)',
            }
      }
    >
      {shouldRender3D ? (
        <HeroCanvas3D
          dpr={dpr}
          isVisible={isVisible}
          onDecline={handlePerformanceDecline}
          progress={progress}
          focusedSlug={focusedSlug}
          isMobile={isMobile}
          maxSatellites={isMobile ? 8 : 12}
          enableTrails={enableTrails}
          enableDust={enableDust}
        />
      ) : (
        <HeroOrbitFallback />
      )}
    </div>
  );

  return (
    <>
      {/* Accessible Navigation Links for Keyboard / Screen Readers (Natural Tab Order) */}
      <nav id="hero-accessible-satellites" aria-label="Core Services Satellites Navigation" className="sr-only absolute top-0 left-0 w-[1px] h-[1px] overflow-hidden max-w-[1px] max-h-[1px]">
        <ul className="overflow-hidden max-w-[1px]">
          {heroSatellites.map((sat) => (
            <li key={sat.slug} className="overflow-hidden max-w-[1px]">
              <Link
                href={`/services/${sat.slug}`}
                onFocus={() => setFocusedSlug(sat.slug)}
                onBlur={() => setFocusedSlug(null)}
                className="whitespace-normal block max-w-[1px] overflow-hidden"
              >
                {sat.name} ({sat.shortName}) - Ring {sat.ring}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Render via Portal on mobile or when fallback, otherwise render in-place */}
      {(!shouldRender3D || isMobile) && visualContainer
        ? createPortal(canvasContent, visualContainer)
        : canvasContent}
    </>
  );
}
