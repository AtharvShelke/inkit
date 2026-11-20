'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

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
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function getFinePointerServerSnapshot(): boolean {
  return false;
}

export function CustomCursor() {
  const pathname = usePathname() || '/';
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const magneticElRef = useRef<HTMLElement | null>(null);

  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );

  const isSubpage = pathname !== '/';

  // Ensure data-chrome is 'ready' on subpages so layout chrome is immediately revealed
  useEffect(() => {
    if (isSubpage && typeof document !== 'undefined') {
      if (document.documentElement.getAttribute('data-chrome') !== 'ready') {
        document.documentElement.setAttribute('data-chrome', 'ready');
      }
    }
  }, [isSubpage, pathname]);

  useEffect(() => {
    if (!isFinePointer || typeof window === 'undefined') return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Center pivot
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    // GSAP quickTo setters for 60fps tracking
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.04, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.04, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.16, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.16, ease: 'power3.out' });

    let isRevealed = false;
    let isOverInput = false;

    const onMouseMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      if (!isRevealed && !isOverInput) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.18, overwrite: 'auto' });
        isRevealed = true;
      }

      // Magnetic pull for elements with .magnetic-cta
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.magnetic-cta');
      if (target) {
        magneticElRef.current = target;
        const rect = target.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = Math.max(-6, Math.min(6, (e.clientX - centerX) * 0.25));
        const pullY = Math.max(-6, Math.min(6, (e.clientY - centerY) * 0.3));
        target.style.transform = `translate3d(${pullX.toFixed(2)}px, ${pullY.toFixed(2)}px, 0) scale(1.03)`;
      } else if (magneticElRef.current) {
        magneticElRef.current.style.transform = '';
        magneticElRef.current = null;
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1. Text input detection -> Hide custom cursor so native I-beam cursor takes over
      const textInput = target.closest(
        'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]'
      );
      if (textInput) {
        isOverInput = true;
        setIsHovered(false);
        setCursorLabel(null);
        gsap.to([dot, ring], { opacity: 0, duration: 0.12, overwrite: 'auto' });
        return;
      }

      // Restore custom cursor if leaving text input
      if (isOverInput) {
        isOverInput = false;
        gsap.to([dot, ring], { opacity: 1, duration: 0.15, overwrite: 'auto' });
      }

      // 2. Interactive target detection -> Expand ring to 64px with brand accent
      const interactive = target.closest<HTMLElement>(
        'a, button, [role="button"], input[type="submit"], input[type="button"], .cursor-pointer, .card-hover, .case-editorial-card, [data-cursor]'
      );

      if (interactive) {
        setIsHovered(true);

        const explicitLabel = interactive.getAttribute('data-cursor') || interactive.dataset.cursor;
        if (explicitLabel) {
          setCursorLabel(explicitLabel.toUpperCase());
        } else {
          const href = interactive.getAttribute('href') || '';
          const className = interactive.className || '';
          const text = (interactive.textContent || '').toLowerCase();

          if (href.includes('/case-study') || className.includes('case-') || text.includes('dossier')) {
            setCursorLabel('VIEW');
          } else if (href.includes('/blog') || text.includes('read') || text.includes('article')) {
            setCursorLabel('READ');
          } else if (className.includes('slider') || className.includes('rail') || interactive.getAttribute('type') === 'range' || text.includes('drag')) {
            setCursorLabel('DRAG');
          } else if (href.includes('/services') || text.includes('service')) {
            setCursorLabel('EXPLORE');
          } else if (text.includes('open') || text.includes('filter') || text.includes('search') || interactive.getAttribute('aria-haspopup') === 'dialog') {
            setCursorLabel('OPEN');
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
      gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: 'auto' });
      isRevealed = false;
    };

    const onMouseEnter = () => {
      if (!isOverInput) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: 'auto' });
        isRevealed = true;
      }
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
      if (magneticElRef.current) {
        magneticElRef.current.style.transform = '';
      }
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <div
      ref={containerRef}
      id="custom-cursor-container"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
      style={{ display: isSubpage ? 'block' : 'none' }}
      aria-hidden="true"
    >
      {/* Inner Dot: 6px white circle with #22A9A2 glow matching design.md §6.4 */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-white shadow-[0_0_8px_#22A9A2] pointer-events-none z-[9999] will-change-transform transition-opacity duration-150 ${
          isHovered ? 'opacity-30' : 'opacity-100'
        }`}
      />

      {/* Outer Ring: 40px lerp ring, expanding to 64px on interactive hover */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border pointer-events-none z-[9998] flex items-center justify-center will-change-transform transition-[width,height,background-color,border-color,box-shadow] duration-200 ease-out ${
          isHovered
            ? 'w-[64px] h-[64px] border-[#22A9A2]/80 bg-[#22A9A2]/12 shadow-[0_0_20px_rgba(34,169,162,0.25)]'
            : 'w-[40px] h-[40px] border-white/70 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#65DCD0] select-none pointer-events-none">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
