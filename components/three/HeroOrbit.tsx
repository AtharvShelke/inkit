'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { View, PerspectiveCamera } from '@react-three/drei';
import { HeroScene } from './HeroScene';
import { HeroOrbitFallback } from '../brand/HeroOrbitFallback';
import { heroSatellites } from './heroOrbitData';
import { canRender3D, setViewVisible } from './sceneVisibility';

interface HeroOrbitProps {
  progress?: number;
}

export default function HeroOrbit({ progress }: HeroOrbitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);

  // Mount after LCP via requestIdleCallback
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

  // Track viewport resize (< 1024px mobile threshold)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkSize();
    window.addEventListener('resize', checkSize, { passive: true });
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  // IntersectionObserver to signal when hero view is visible
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setViewVisible('hero', entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      setViewVisible('hero', false);
    };
  }, [mounted]);

  const shouldRender3D = mounted && canRender3D();

  return (
    <>
      {/* Accessible Navigation Links for Keyboard / Screen Readers (Natural Tab Order) */}
      <nav
        id="hero-accessible-satellites"
        aria-label="Core Services Satellites Navigation"
        className="sr-only absolute top-0 left-0 w-[1px] h-[1px] overflow-hidden max-w-[1px] max-h-[1px]"
      >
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

      {/* 3D View container bound to #hero-visual */}
      <div
        ref={containerRef}
        className="w-full h-full relative flex items-center justify-center pointer-events-auto"
      >
        {shouldRender3D ? (
          <View
            track={containerRef as unknown as React.RefObject<HTMLElement>}
            className="w-full h-full relative pointer-events-auto"
          >
            <PerspectiveCamera makeDefault position={[0, 0, 12.2]} fov={45} />
            <HeroScene
              progress={progress}
              focusedSlug={focusedSlug}
              isMobile={isMobile}
              maxSatellites={isMobile ? 8 : 12}
              enableTrails={!isMobile}
              enableDust={!isMobile}
            />
          </View>
        ) : (
          <HeroOrbitFallback />
        )}
      </div>
    </>
  );
}
