'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { getReducedMotion } from '@/lib/motion';
import { HERO_CONFIG } from '@/lib/heroConfig';

function subscribeFinePointer(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mqlFine = window.matchMedia('(pointer: fine)');
  const mqlMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  mqlFine.addEventListener('change', callback);
  mqlMotion.addEventListener('change', callback);
  return () => {
    mqlFine.removeEventListener('change', callback);
    mqlMotion.removeEventListener('change', callback);
  };
}

function getFinePointerSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  const fineMatch = window.matchMedia('(pointer: fine)').matches;
  const hasTouch = 'ontouchstart' in window || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
  const reducedMotion = getReducedMotion();
  return fineMatch && !hasTouch && !reducedMotion;
}

function getFinePointerServerSnapshot(): boolean {
  return false;
}

export function CustomCursor() {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isHidden, setIsHidden] = useState<boolean>(false);
  const [hasMoved, setHasMoved] = useState<boolean>(false);

  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );

  useEffect(() => {
    if (!isFinePointer || typeof window === 'undefined') return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Center pivot
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    // GSAP quickTo setters for 60fps tracking
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.2, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.2, ease: 'power3.out' });

    let hasRevealed = false;
    let isZoneBlocked = false;

    const onMouseMove = (e: MouseEvent) => {
      // In hero section, check layout zone:
      // Fade out to 0 opacity when x > layoutZones.maskFadeStart (0.52)
      const heroEl = document.getElementById('hero');
      let shouldHideInZone = false;

      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        const inHeroVertically = e.clientY >= heroRect.top && e.clientY <= heroRect.bottom;
        if (inHeroVertically) {
          const normX = e.clientX / window.innerWidth;
          if (normX > HERO_CONFIG.layoutZones.maskFadeStart) {
            shouldHideInZone = true;
          }
        }
      }

      if (shouldHideInZone) {
        if (!isZoneBlocked) {
          isZoneBlocked = true;
          gsap.to([dot, ring], { opacity: 0, duration: 0.15, overwrite: 'auto' });
        }
      } else {
        if (isZoneBlocked) {
          isZoneBlocked = false;
          gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: 'auto' });
        }
        if (!hasRevealed) {
          gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: 'auto' });
          hasRevealed = true;
          setHasMoved(true);
        }
      }

      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1. Text input detection -> Hide custom cursor
      const textInput = target.closest(
        'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]'
      );
      if (textInput) {
        setIsHidden(true);
        setIsHovered(false);
        setCursorLabel(null);
        return;
      }

      // 2. In hero editorial block or text/CTAs in content zone, hide custom cursor completely
      const heroContentBlock = target.closest(
        '#hero .xl\\:col-span-6:nth-child(2), #hero .hero-bottom-bar, #hero h1, #hero p, #hero a, #hero button'
      );
      if (heroContentBlock) {
        setIsHidden(true);
        setIsHovered(false);
        setCursorLabel(null);
        gsap.to([dot, ring], { opacity: 0, duration: 0.15, overwrite: 'auto' });
        return;
      }

      setIsHidden(false);

      // 3. Interactive link / button / card detection -> Expand ring to 56px
      const interactive = target.closest<HTMLElement>(
        'a, button, [role="button"], input[type="submit"], input[type="button"], .cursor-pointer, .card-hover, .case-editorial-card'
      );

      if (interactive) {
        setIsHovered(true);

        // Check explicit or contextual label
        const explicitLabel = interactive.getAttribute('data-cursor') || interactive.dataset.cursor;
        if (explicitLabel) {
          setCursorLabel(explicitLabel);
        } else {
          // Contextual resolution
          const href = interactive.getAttribute('href') || '';
          const className = interactive.className || '';
          const text = (interactive.textContent || '').toLowerCase();

          if (href.includes('/case-study') || href.includes('/blog') || className.includes('case-') || text.includes('view') || text.includes('dossier')) {
            setCursorLabel('View');
          } else if (className.includes('slider') || className.includes('rail') || interactive.getAttribute('type') === 'range' || text.includes('drag')) {
            setCursorLabel('Drag');
          } else if (text.includes('open') || text.includes('filter') || text.includes('search') || interactive.getAttribute('aria-haspopup') === 'dialog') {
            setCursorLabel('Open');
          } else {
            setCursorLabel(null);
          }
        }
      } else {
        setIsHovered(false);
        setCursorLabel(null);
      }
    };

    const onMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.25 });
      hasRevealed = false;
    };

    const onMouseEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
      hasRevealed = true;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isFinePointer]);

  if (pathname === '/' || !isFinePointer) return null;

  return (
    <div
      id="custom-cursor-container"
      className="pointer-events-none fixed inset-0 z-[3] overflow-hidden"
      aria-hidden="true"
    >
      {/* 10px Teal Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-[10px] h-[10px] rounded-full bg-[#00a397] pointer-events-none transition-opacity duration-200 ${
          !hasMoved || isHidden ? 'opacity-0' : isHovered ? 'opacity-30' : 'opacity-100'
        }`}
      />

      {/* 36px Ring (expands to 56px on interactive hover) */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border pointer-events-none flex items-center justify-center transition-all duration-200 ease-out ${
          !hasMoved || isHidden ? 'opacity-0 scale-50' : 'opacity-100'
        } ${
          isHovered
            ? 'w-[56px] h-[56px] border-[#00a397] bg-[#00a397]/15 backdrop-blur-[1px] shadow-sm'
            : 'w-[36px] h-[36px] border-[#00a397]/60 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span
            ref={labelRef}
            className="text-xs font-semibold tracking-wider uppercase text-[#00a397] select-none pointer-events-none"
          >
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
