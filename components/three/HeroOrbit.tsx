'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { View, PerspectiveCamera } from '@react-three/drei';
import { HeroScene } from './HeroScene';
import { HeroOrbitFallback } from '../brand/HeroOrbitFallback';
import { heroSatellites, RING_CONFIGS, CONTINUOUS_TOUR } from './heroOrbitData';
import { canRender3D, setViewVisible } from './sceneVisibility';
import {
  Layers,
  Cloud,
  Sparkles,
  Workflow,
  Activity,
  Zap,
  BarChart3,
  ShoppingBag,
  Users,
  HeartHandshake,
  Boxes,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

interface HeroOrbitProps {
  progress?: number;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Cloud,
  Sparkles,
  Workflow,
  Activity,
  Zap,
  BarChart3,
  ShoppingBag,
  Users,
  HeartHandshake,
  Boxes,
  GraduationCap,
};

export default function HeroOrbit({ progress }: HeroOrbitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);

  // Rotating tour state driven directly by continuous orbital arrivals + manual click lock
  const [autoActiveSlug, setAutoActiveSlug] = useState<string>(CONTINUOUS_TOUR[0].slug);
  const [clickedSlug, setClickedSlug] = useState<string | null>(null);
  const [isHoveringCard, setIsHoveringCard] = useState<boolean>(false);
  const lockTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Callback from 3D continuous orbit when next satellite reaches showcase checkpoint (>= 3.0s per satellite)
  const handleActiveSatelliteChange = useCallback((slug: string) => {
    if (!clickedSlug && !isHoveringCard) {
      setAutoActiveSlug(slug);
    }
  }, [clickedSlug, isHoveringCard]);

  // Manual click handler: locks satellite to showcase spot for 4.5 seconds
  const handleClickSatellite = useCallback((slug: string) => {
    if (lockTimerRef.current) {
      clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
    setClickedSlug(slug);

    // Keep active for 4.5 seconds as requested
    lockTimerRef.current = setTimeout(() => {
      setClickedSlug(null);
      lockTimerRef.current = null;
    }, 4500);
  }, []);

  // Card hover pause so user can comfortably read without auto-advancing
  const handleCardMouseEnter = useCallback(() => {
    setIsHoveringCard(true);
    if (lockTimerRef.current) {
      clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
  }, []);

  const handleCardMouseLeave = useCallback(() => {
    setIsHoveringCard(false);
    if (clickedSlug) {
      lockTimerRef.current = setTimeout(() => {
        setClickedSlug(null);
        lockTimerRef.current = null;
      }, 2500);
    }
  }, [clickedSlug]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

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

  const activeSlug = clickedSlug || focusedSlug || autoActiveSlug;
  const activeSatellite =
    heroSatellites.find((s) => s.slug === activeSlug) || heroSatellites[0];
  const isManuallyLocked = !!clickedSlug;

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
              activeSlug={activeSlug}
              clickedSlug={clickedSlug}
              onClickSatellite={handleClickSatellite}
              onActiveSatelliteChange={handleActiveSatelliteChange}
              isMobile={isMobile}
              maxSatellites={isMobile ? 8 : 12}
              enableTrails={!isMobile}
              enableDust={!isMobile}
            />
          </View>
        ) : (
          <HeroOrbitFallback />
        )}

        {/* Uniform Satellite Info Box moved towards bottom right away from 3D animation */}
        {activeSatellite && (
          <div
            role="region"
            aria-label={`${activeSatellite.name} service preview`}
            onPointerEnter={handleCardMouseEnter}
            onPointerLeave={handleCardMouseLeave}
            className="absolute -bottom-8 sm:-bottom-12 lg:-bottom-16 -right-2 sm:-right-8 lg:-right-14 xl:-right-20 z-20 pointer-events-auto w-[280px] sm:w-[310px] max-w-[calc(100vw-2rem)] select-none transition-all duration-300 ease-out animate-in fade-in zoom-in-95"
          >
            <div
              className="relative overflow-hidden rounded-2xl bg-[#041411]/92 sm:bg-[#061816]/90 backdrop-blur-md border border-white/12 p-4 text-white shadow-2xl transition-all duration-200"
              style={{
                boxShadow: `0 16px 36px -8px ${activeSatellite.color}33, 0 4px 16px rgba(0, 0, 0, 0.45)`,
                borderColor: `${activeSatellite.color}40`,
              }}
            >
              {/* Subtle Top Glowing Ridge Line */}
              <div
                className="absolute top-0 inset-x-0 h-[2px] transition-colors duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${activeSatellite.color} 50%, transparent 100%)`,
                }}
              />

              {/* Header Row: Icon, Ring Badge, Lock / Sync Indicator */}
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300"
                    style={{
                      backgroundColor: `${activeSatellite.color}22`,
                      color: activeSatellite.color,
                    }}
                  >
                    {React.createElement(ICON_MAP[activeSatellite.icon] || Layers, {
                      className: 'w-4 h-4',
                    })}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-300 truncate">
                      Ring 0{activeSatellite.ring} · {activeSatellite.shortName}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium truncate">
                      {RING_CONFIGS[activeSatellite.ring].name}
                    </span>
                  </div>
                </div>

                {/* Status Indicator: LOCKED (manual click) vs AUTO-SYNC (idle rotation) */}
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium tracking-tight border shrink-0"
                  style={{
                    borderColor: `${activeSatellite.color}40`,
                    backgroundColor: `${activeSatellite.color}${isManuallyLocked ? '25' : '15'}`,
                    color: activeSatellite.color,
                  }}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isManuallyLocked ? 'animate-ping' : 'animate-pulse'}`}
                    style={{ backgroundColor: activeSatellite.color }}
                  />
                  {isManuallyLocked ? 'LOCKED' : 'AUTO-SYNC'}
                </span>
              </div>

              {/* Full Verified Service Title */}
              <h4 className="text-sm font-bold text-white tracking-tight leading-snug mt-2.5 line-clamp-1">
                {activeSatellite.name}
              </h4>

              {/* Real Description from Verified Data */}
              <p className="text-xs text-slate-300/85 leading-relaxed mt-1 line-clamp-2">
                {activeSatellite.description}
              </p>

              {/* CTA Action: Explore capability */}
              <Link
                href={`/services/${activeSatellite.slug}`}
                className="group/cta mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#22A9A2] hover:text-white transition-colors duration-150"
              >
                <span>Explore capability</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
