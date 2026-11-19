'use client';

import React, { useEffect, useRef } from 'react';
import { scrollDirector } from './ScrollDirector';
import { StoriesProgress } from './StoriesProgress';

export function GridOverlay() {
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;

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
        dot.style.top = `${y.toFixed(2)}%`;
      });
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="pointer-events-none select-none z-[5] fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Horizontal Line at top: 70px */}
      <div
        className="grid-horizontal-line fixed top-[70px] left-0 right-0 h-[1px] bg-white/[0.12] z-[5]"
      />

      {/* 5 Vertical Hairlines */}
      <div
        className="grid-lines fixed top-0 left-[20px] sm:left-[40px] right-[20px] sm:right-[40px] w-[calc(100%-40px)] sm:w-[calc(100%-80px)] h-screen flex justify-between z-[5] pointer-events-none"
      >
        {/* Line 1 (Outer Left) */}
        <div className="relative w-[1px] h-full bg-white/[0.12]">
          <div
            ref={(el) => {
              dotRefs.current[0] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full will-change-[top]"
            style={{
              backgroundColor: 'rgba(34, 169, 162, 0.60)', // 1 in 4 tinted #22A9A2
              boxShadow: '0 0 6px rgba(34, 169, 162, 0.40)',
            }}
          />
          <div
            ref={(el) => {
              dotRefs.current[1] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-[top]"
          />
        </div>

        {/* Line 2 (Mid-Left, hidden below 768px) */}
        <div className="hidden md:block relative w-[1px] h-full bg-white/[0.12]">
          <div
            ref={(el) => {
              dotRefs.current[2] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-[top]"
          />
          <div
            ref={(el) => {
              dotRefs.current[3] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-[top]"
          />
        </div>

        {/* Line 3 (Center, starts below header rule: top: 70px, hidden below 768px) */}
        <div className="hidden md:block relative w-[1px] mt-[70px] h-[calc(100vh-70px)] bg-white/[0.12]">
          <div
            ref={(el) => {
              dotRefs.current[4] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full will-change-[top]"
            style={{
              backgroundColor: 'rgba(34, 169, 162, 0.60)', // 1 in 4 tinted #22A9A2
              boxShadow: '0 0 6px rgba(34, 169, 162, 0.40)',
            }}
          />
          <div
            ref={(el) => {
              dotRefs.current[5] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-[top]"
          />
        </div>

        {/* Line 4 (Mid-Right, hidden below 768px) */}
        <div className="hidden md:block relative w-[1px] h-full bg-white/[0.12]">
          <div
            ref={(el) => {
              dotRefs.current[6] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-[top]"
          />
          <div
            ref={(el) => {
              dotRefs.current[7] = el;
            }}
            className="grid-dot absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white/[0.35] shadow-[0_0_4px_rgba(255,255,255,0.15)] will-change-[top]"
          />
        </div>

        {/* Line 5 (Outer Right): Holds the 7 Stories Progress dashes */}
        <div className="relative w-[1px] h-full bg-white/[0.12]">
          <StoriesProgress />
        </div>
      </div>
    </div>
  );
}
