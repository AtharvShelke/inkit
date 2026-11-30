'use client';

import React, { useState, useEffect, useRef } from 'react';
import { scrollDirector } from './ScrollDirector';

export function GridOverlay() {
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [gridDrawn, setGridDrawn] = useState(false);
  const [isHeroSlide, setIsHeroSlide] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleReady = () => {
      setGridDrawn(true);
    };

    const isBypass =
      document.documentElement.getAttribute('data-chrome') === 'ready' ||
      window.location.search.includes('intro=0') ||
      (window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
      window.location.search.includes('screenshot=1') ||
      document.documentElement.classList.contains('ink-intro-bypassed') ||
      (window as unknown as { __inkit_spa_active?: boolean }).__inkit_spa_active === true;

    let rafId: number | undefined;
    if (isBypass) {
      rafId = requestAnimationFrame(() => setGridDrawn(true));
    }

    window.addEventListener('inkit-intro-exit-start', handleReady);
    window.addEventListener('inkit-chrome-ready', handleReady);
    window.addEventListener('inkit-intro-done', handleReady);
    return () => {
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      window.removeEventListener('inkit-intro-exit-start', handleReady);
      window.removeEventListener('inkit-chrome-ready', handleReady);
      window.removeEventListener('inkit-intro-done', handleReady);
    };
  }, []);

  useEffect(() => {
    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;
      setIsHeroSlide(scroll < 0.12);

      // Dots drift formula from §4.3:
      // startY = (i * 17) % 80 + 10;
      // speed = 90 + (i * 55) % 180;
      // if (i % 2 === 0) speed = -speed;
      // y = ((startY + scroll * speed) % 100 + 100) % 100;
      // dot.style.top = y + '%';
      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        const startY = (i * 17) % 80 + 10;
        let speed = 90 + (i * 55) % 180;
        if (i % 2 === 0) speed = -speed;
        const y = (((startY + scroll * speed) % 100) + 100) % 100;
        dot.style.transform = `translate3d(-50%, ${y.toFixed(2)}vh, 0)`;
      });
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="pointer-events-none select-none z-[5] fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Horizontal Line at top: 70px */}
      <div
        className="grid-horizontal-line fixed top-[70px] left-0 right-0 h-[1px] bg-white/[0.08] z-[5]"
        style={{
          transform: gridDrawn ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0ms',
        }}
      />

      {/* 5 Vertical Hairlines */}
      <div
        className="grid-lines fixed top-0 left-[20px] sm:left-[40px] right-[20px] sm:right-[40px] w-[calc(100%-40px)] sm:w-[calc(100%-80px)] h-screen flex justify-between z-[5] pointer-events-none"
      >
        {/* Line 1 (Outer Left) */}
        <div
          className="relative w-[1px] h-full bg-white/[0.08]"
          style={{
            transform: gridDrawn ? 'scaleY(1)' : 'scaleY(0)',
            transformOrigin: 'top',
            transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0ms',
          }}
        >
          <div
            ref={(el) => {
              dotRefs.current[0] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full will-change-transform"
            style={{
              backgroundColor: 'rgba(34, 169, 162, 0.60)', // 1 in 4 tinted #22A9A2
              boxShadow: '0 0 6px rgba(34, 169, 162, 0.40)',
            }}
          />
          <div
            ref={(el) => {
              dotRefs.current[1] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-transform"
          />
        </div>

        {/* Line 2 (Mid-Left, hidden below 768px; masked on Slide 1 so it never cuts across the 3D fingerprint core) */}
        <div
          className="hidden md:block relative w-[1px] h-full bg-white/[0.08]"
          style={{
            transform: gridDrawn ? 'scaleY(1)' : 'scaleY(0)',
            transformOrigin: 'top',
            transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 60ms',
            maskImage: isHeroSlide
              ? 'linear-gradient(to bottom, black 0%, black 22%, transparent 30%, transparent 78%, black 86%, black 100%)'
              : undefined,
            WebkitMaskImage: isHeroSlide
              ? 'linear-gradient(to bottom, black 0%, black 22%, transparent 30%, transparent 78%, black 86%, black 100%)'
              : undefined,
          }}
        >
          <div
            ref={(el) => {
              dotRefs.current[2] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-transform"
          />
          <div
            ref={(el) => {
              dotRefs.current[3] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-transform"
          />
        </div>

        {/* Line 3 (Center, starts below header rule: top: 70px, hidden below 768px) */}
        <div
          className="hidden md:block relative w-[1px] mt-[70px] h-[calc(100vh-70px)] bg-white/[0.08]"
          style={{
            transform: gridDrawn ? 'scaleY(1)' : 'scaleY(0)',
            transformOrigin: 'top',
            transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 120ms',
          }}
        >
          <div
            ref={(el) => {
              dotRefs.current[4] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full will-change-transform"
            style={{
              backgroundColor: 'rgba(34, 169, 162, 0.60)', // 1 in 4 tinted #22A9A2
              boxShadow: '0 0 6px rgba(34, 169, 162, 0.40)',
            }}
          />
          <div
            ref={(el) => {
              dotRefs.current[5] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-transform"
          />
        </div>

        {/* Line 4 (Mid-Right, hidden below 768px) */}
        <div
          className="hidden md:block relative w-[1px] h-full bg-white/[0.08]"
          style={{
            transform: gridDrawn ? 'scaleY(1)' : 'scaleY(0)',
            transformOrigin: 'top',
            transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 180ms',
          }}
        >
          <div
            ref={(el) => {
              dotRefs.current[6] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-transform"
          />
          <div
            ref={(el) => {
              dotRefs.current[7] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-transform"
          />
        </div>

        {/* Line 5 (Outer Right) */}
        <div
          className="relative w-[1px] h-full bg-white/[0.08]"
          style={{
            transform: gridDrawn ? 'scaleY(1)' : 'scaleY(0)',
            transformOrigin: 'top',
            transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 240ms',
          }}
        />
      </div>
    </div>
  );
}
