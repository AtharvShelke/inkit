'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  scrollDirector,
  CHAPTER_STARTS,
  CHAPTER_RAIL_NAMES,
} from './ScrollDirector';

const CHAPTER_COUNT = 8;

export function StoriesProgress() {
  const fillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeChapter, setActiveChapter] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  useEffect(() => {
    let lastCh = -1;

    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;
      const ch = state.activeChapter;
      if (lastCh !== ch) {
        lastCh = ch;
        setActiveChapter(ch);
      }

      for (let i = 0; i < CHAPTER_COUNT; i++) {
        const fillEl = fillRefs.current[i];
        if (!fillEl) continue;

        const start = CHAPTER_STARTS[i];
        const end = i < CHAPTER_COUNT - 1 ? CHAPTER_STARTS[i + 1] : 1.0;
        const fillFraction = Math.max(0, Math.min(1, (scroll - start) / (end - start)));
        fillEl.style.transform = `scaleY(${fillFraction.toFixed(3)})`;
      }
    });

    return () => unsubscribe();
  }, []);

  const handleDashClick = (index: number) => {
    scrollDirector.scrollToChapter(index);
  };

  const tooltipIdx = hoveredIdx !== null ? hoveredIdx : focusedIdx;

  return (
    <nav
      className="chapter-rail stories-progress pointer-events-auto flex flex-col items-center gap-3 fixed top-1/2 -translate-y-1/2 right-[calc(var(--safe-x,24px)/2)] z-30"
      aria-label="Story chapter navigation rail"
    >
      {Array.from({ length: CHAPTER_COUNT }).map((_, idx) => {
        const isActive = activeChapter === idx;
        const isHoveredOrFocused = tooltipIdx === idx;
        const chapterName = CHAPTER_RAIL_NAMES[idx] || `Chapter ${idx + 1}`;

        return (
          <div key={idx} className="relative flex items-center justify-end">
            {/* Tooltip on hover/focus (Inter 12px, §E1) */}
            {isHoveredOrFocused && (
              <div
                role="tooltip"
                className="absolute right-5 px-2.5 py-1 rounded-md text-[12px] font-sans font-medium text-white bg-[#050B17]/90 border border-white/15 backdrop-blur-md shadow-xl pointer-events-none whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 z-30"
              >
                {chapterName}
              </div>
            )}

            <button
              data-chapter-index={idx}
              onClick={() => handleDashClick(idx)}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setFocusedIdx(idx)}
              onBlur={() => setFocusedIdx(null)}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`Go to ${chapterName} (Chapter ${idx + 1} of 8)`}
              className={`stories-progress-dash relative h-[38px] rounded-[2px] cursor-pointer overflow-hidden p-0 border-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] ${
                isActive
                  ? 'w-[5px] bg-[#22A9A2]/40 shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                  : 'w-[2px] hover:w-[4px] bg-white/15'
              }`}
            >
              <div
                ref={(el) => {
                  fillRefs.current[idx] = el;
                }}
                className={`w-full h-full rounded-[2px] absolute top-0 left-0 origin-top will-change-transform ${
                  isActive ? 'bg-[#22A9A2]' : 'bg-[#21C9BE]'
                }`}
                style={{ transform: 'scaleY(0)' }}
              />
            </button>
          </div>
        );
      })}
    </nav>
  );
}
