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
  showOverlayCard?: boolean;
  activeSlug?: string | null;
  onClickSatellite?: (slug: string) => void;
}

export default function HeroOrbit({ progress, activeSlug = null, onClickSatellite }: HeroOrbitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted] = useState<boolean>(() => canRender3D());
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);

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
    setViewVisible('hero', true);
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isNearTop = typeof window !== 'undefined' && window.scrollY < window.innerHeight * 1.5;
        setViewVisible('hero', entry.isIntersecting || isNearTop);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      setViewVisible('hero', false);
    };
  }, []);

  const shouldRender3D = mounted && canRender3D();

  return (
    <>
      {/* Accessible Navigation Links for Keyboard / Screen Readers */}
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
                onFocus={() => {
                  setFocusedSlug(sat.slug);
                  onClickSatellite?.(sat.slug);
                }}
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
            <PerspectiveCamera makeDefault position={[0, 0, 16.5]} fov={46} />
            <HeroScene
              progress={progress}
              focusedSlug={focusedSlug}
              activeSlug={activeSlug}
              onClickSatellite={onClickSatellite}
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
