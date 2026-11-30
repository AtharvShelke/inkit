'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOTION } from '@/lib/motion';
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
            {/* Apple-grade Frosted Tooltip on hover/focus */}
            <AnimatePresence>
              {isHoveredOrFocused && (
                <motion.div
                  role="tooltip"
                  initial={{ opacity: 0, x: 6, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 4, scale: 0.96 }}
                  transition={MOTION.springs.snappy}
                  className="absolute right-8 px-3 py-1 rounded-full text-xs font-sans font-medium text-white bg-[#081322]/90 border border-white/[0.14] backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_12px_28px_rgba(0,0,0,0.5)] pointer-events-none whitespace-nowrap z-30 flex items-center gap-1.5"
                >
                  <span className="font-mono text-[#65DCD0] tabular-nums" data-numeric="true">
                    0{idx + 1}
                  </span>
                  <span className="text-white/30">·</span>
                  <span>{chapterName}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              data-chapter-index={idx}
              onClick={() => handleDashClick(idx)}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setFocusedIdx(idx)}
              onBlur={() => setFocusedIdx(null)}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`Go to ${chapterName} (Chapter ${idx + 1} of 8)`}
              className="group relative px-2.5 py-0.5 -mx-2.5 cursor-pointer bg-transparent border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-full"
            >
              <span
                className={`stories-progress-dash relative block h-[38px] rounded-full overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'w-[4.5px] bg-[#22A9A2]/35 shadow-[0_0_10px_rgba(34,169,162,0.55)]'
                    : 'w-[2px] group-hover:w-[3.5px] bg-white/15 group-hover:bg-white/30'
                }`}
              >
                <div
                  ref={(el) => {
                    fillRefs.current[idx] = el;
                  }}
                  className={`w-full h-full rounded-full absolute top-0 left-0 origin-top will-change-transform ${
                    isActive ? 'bg-[#54F0E4]' : 'bg-[#22A9A2]'
                  }`}
                  style={{ transform: 'scaleY(0)' }}
                />
              </span>
            </button>
          </div>
        );
      })}
    </nav>
  );
}
