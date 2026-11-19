'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import Image from 'next/image';

interface LogoItem {
  id: string;
  name: string;
  src: string;
  ringColor: string;
}

const ROW_1_LOGOS: LogoItem[] = [
  { id: 'deakin', name: 'Deakin University', src: '/brand/logos/deakin-university.png', ringColor: '#22A9A2' },
  { id: 'fujitsu', name: 'Fujitsu', src: '/brand/logos/fujitsu.png', ringColor: '#FF6B6B' },
  { id: 'nttdata', name: 'NTT DATA', src: '/brand/logos/nttdata.png', ringColor: '#38BDF8' },
  { id: 'mccormick', name: 'McCormick', src: '/brand/logos/mc-cormick.png', ringColor: '#F59E0B' },
  { id: 'electrolux', name: 'Electrolux', src: '/brand/logos/electroluxgroup.png', ringColor: '#8B5CF6' },
  { id: 'titan', name: 'Titan ICT', src: '/brand/logos/titan-ict.png', ringColor: '#22A9A2' },
  { id: 'vps', name: 'VPS Healthcare', src: '/brand/logos/vps-healthcare.png', ringColor: '#004D40' },
  { id: 'pathtech', name: 'Pathtech', src: '/brand/logos/pathtech.png', ringColor: '#38BDF8' },
  { id: 'dulux', name: 'Dulux', src: '/brand/logos/dulux.png', ringColor: '#FF6B6B' },
  { id: 'deloitte', name: 'Deloitte', src: '/brand/logos/deloitte.png', ringColor: '#F59E0B' },
];

const ROW_2_LOGOS: LogoItem[] = [
  { id: 'essity', name: 'Essity', src: '/brand/logos/essity.png', ringColor: '#8B5CF6' },
  { id: 'freighter', name: 'Freighter', src: '/brand/logos/freighter.png', ringColor: '#22A9A2' },
  { id: 'hitachi', name: 'Hitachi', src: '/brand/logos/hitachi.png', ringColor: '#FF6B6B' },
  { id: 'sunpharma', name: 'Sun Pharma', src: '/brand/logos/sun-pharma.png', ringColor: '#38BDF8' },
  { id: 'timberlink', name: 'Timberlink', src: '/brand/logos/timber-link.png', ringColor: '#004D40' },
  { id: 'winslow', name: 'Winslow', src: '/brand/logos/winslow.png', ringColor: '#F59E0B' },
  { id: 'spotlight', name: 'Spotlight', src: '/brand/logos/spotlight.png', ringColor: '#22A9A2' },
  { id: 'ninjavan', name: 'Ninja Van', src: '/brand/logos/ninjavan.png', ringColor: '#FF6B6B' },
  { id: 'smartdubai', name: 'Smart Dubai', src: '/brand/logos/smart-dubai.png', ringColor: '#38BDF8' },
  { id: 'hirslanden', name: 'Hirslanden', src: '/brand/logos/hirslanden.png', ringColor: '#8B5CF6' },
  { id: 'adelaidecc', name: 'Adelaide City Council', src: '/brand/logos/adelaidecc.png', ringColor: '#004D40' },
  { id: 'ausgov', name: 'Australian Government', src: '/brand/logos/austerlia-government.png', ringColor: '#22A9A2' },
];

function useReducedMotion(): boolean {
  const subscribe = useCallback((callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
  }, []);

  const getSnapshot = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function ClientLogoWall() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredLogoId, setHoveredLogoId] = useState<string | null>(null);
  const [isIntersecting, setIsIntersecting] = useState<boolean>(true);
  const isReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { rootMargin: '200px' }
    );

    if (el) observer.observe(el);

    const handleVisibility = () => {
      if (document.hidden) {
        setIsIntersecting(false);
      } else if (el) {
        const rect = el.getBoundingClientRect();
        setIsIntersecting(rect.bottom > -200 && rect.top < window.innerHeight + 200);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (el) observer.unobserve(el);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const renderBadge = (logo: LogoItem, uniqueKey: string, isDuplicate = false) => {
    const isHovered = hoveredLogoId === logo.id;
    const isAnyHovered = hoveredLogoId !== null;

    let opacity = 1;
    if (isAnyHovered) {
      opacity = isHovered ? 1 : 0.55;
    }

    return (
      <div
        key={uniqueKey}
        tabIndex={isDuplicate ? -1 : 0}
        role={isDuplicate ? undefined : 'img'}
        aria-label={isDuplicate ? undefined : logo.name}
        aria-hidden={isDuplicate ? true : undefined}
        onMouseEnter={() => setHoveredLogoId(logo.id)}
        onMouseLeave={() => setHoveredLogoId(null)}
        onFocus={() => {
          if (!isDuplicate) setHoveredLogoId(logo.id);
        }}
        onBlur={() => {
          if (!isDuplicate) setHoveredLogoId(null);
        }}
        style={{
          opacity,
          transform: isHovered ? 'scale(1.08)' : 'scale(1)',
          borderColor: isHovered ? '#22A9A2' : 'rgba(255, 255, 255, 0.12)',
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
        }}
        className={`shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/12 flex items-center justify-center p-3 relative cursor-pointer select-none outline-hidden ${
          isHovered ? 'ring-4 ring-[#22A9A2]/30 shadow-[0_0_24px_rgba(34,169,162,0.35)] bg-white/[0.12]' : 'shadow-[0_4px_16px_rgba(0,0,0,0.4)]'
        }`}
      >
        <Image
          src={logo.src}
          alt={logo.name}
          width={88}
          height={48}
          sizes="88px"
          className="object-contain max-h-11 sm:max-h-12 max-w-[80%] filter brightness-110 drop-shadow-2xs pointer-events-none"
          style={{ width: 'auto', height: 'auto' }}
        />
      </div>
    );
  };

  return (
    <div 
      ref={containerRef} 
      className="space-y-6 overflow-hidden py-4 select-none"
      aria-label="Client Partner Credentials"
    >
      {/* If reduced motion is requested, render static wrap grid */}
      {isReducedMotion ? (
        <div className="flex flex-wrap items-center justify-center gap-4 max-w-6xl mx-auto px-4">
          {[...ROW_1_LOGOS, ...ROW_2_LOGOS].map((logo) => renderBadge(logo, `static-${logo.id}`))}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Row 1: Leftward Marquee */}
          <div 
            className="group flex overflow-hidden w-full"
            style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
          >
            <div 
              className="flex gap-4 sm:gap-6 shrink-0 py-2 will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
              style={{
                animation: isIntersecting ? 'marquee-left 40s linear infinite' : 'none',
                transform: 'translate3d(0, 0, 0)',
              }}
            >
              {ROW_1_LOGOS.map((logo, i) => renderBadge(logo, `r1-a-${logo.id}-${i}`))}
              {ROW_1_LOGOS.map((logo, i) => renderBadge(logo, `r1-b-${logo.id}-${i}`))}
            </div>
            <div 
              aria-hidden="true"
              className="flex gap-4 sm:gap-6 shrink-0 py-2 will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
              style={{
                animation: isIntersecting ? 'marquee-left 40s linear infinite' : 'none',
                transform: 'translate3d(0, 0, 0)',
              }}
            >
              {ROW_1_LOGOS.map((logo, i) => renderBadge(logo, `r1-c-${logo.id}-${i}`, true))}
              {ROW_1_LOGOS.map((logo, i) => renderBadge(logo, `r1-d-${logo.id}-${i}`, true))}
            </div>
          </div>

          {/* Row 2: Rightward (Reverse) Marquee */}
          <div 
            className="group flex overflow-hidden w-full"
            style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
          >
            <div 
              className="flex gap-4 sm:gap-6 shrink-0 py-2 will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
              style={{
                animation: isIntersecting ? 'marquee-right 42s linear infinite' : 'none',
                transform: 'translate3d(0, 0, 0)',
              }}
            >
              {ROW_2_LOGOS.map((logo, i) => renderBadge(logo, `r2-a-${logo.id}-${i}`))}
              {ROW_2_LOGOS.map((logo, i) => renderBadge(logo, `r2-b-${logo.id}-${i}`))}
            </div>
            <div 
              aria-hidden="true"
              className="flex gap-4 sm:gap-6 shrink-0 py-2 will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
              style={{
                animation: isIntersecting ? 'marquee-right 42s linear infinite' : 'none',
                transform: 'translate3d(0, 0, 0)',
              }}
            >
              {ROW_2_LOGOS.map((logo, i) => renderBadge(logo, `r2-c-${logo.id}-${i}`, true))}
              {ROW_2_LOGOS.map((logo, i) => renderBadge(logo, `r2-d-${logo.id}-${i}`, true))}
            </div>
          </div>
        </div>
      )}

      {/* Global CSS for Marquee Keyframes using transform3d exclusively (0 layout/paint thrash) */}
      <style jsx global>{`
        @keyframes marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }
        @keyframes marquee-right {
          0% { transform: translate3d(-100%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
      `}</style>
    </div>
  );
}
