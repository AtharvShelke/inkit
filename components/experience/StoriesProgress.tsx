'use client';

import React, { useEffect, useRef } from 'react';
import { scrollDirector } from './ScrollDirector';

const CHAPTER_COUNT = 8;

export function StoriesProgress() {
  const fillRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;

      for (let i = 1; i <= CHAPTER_COUNT; i++) {
        const fillEl = fillRefs.current[i - 1];
        if (!fillEl) continue;

        const start = (i - 1) / CHAPTER_COUNT;
        const end = i / CHAPTER_COUNT;
        const fillFraction = Math.max(0, Math.min(1, (scroll - start) / (end - start)));
        fillEl.style.height = `${(fillFraction * 100).toFixed(1)}%`;
      }
    });

    return () => unsubscribe();
  }, []);

  const handleDashClick = (index: number) => {
    scrollDirector.scrollToChapter(index);
  };

  return (
    <div
      className="stories-progress pointer-events-auto flex flex-col items-center gap-3 absolute top-1/2 -translate-y-1/2 right-0 -translate-x-1/2 z-10"
      aria-label="Story chapter progress"
      role="progressbar"
    >
      {Array.from({ length: CHAPTER_COUNT }).map((_, idx) => (
        <button
          key={idx}
          onClick={() => handleDashClick(idx)}
          className="relative w-[2px] h-[40px] rounded-[2px] bg-white/15 cursor-pointer overflow-hidden p-0 border-none transition-transform hover:scale-x-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#21C9BE]"
          aria-label={`Jump to Chapter ${idx + 1}`}
        >
          <div
            ref={(el) => {
              fillRefs.current[idx] = el;
            }}
            className="w-full bg-[#21C9BE] rounded-[2px] absolute top-0 left-0 transition-[height] duration-75 ease-linear will-change-[height]"
            style={{ height: '0%' }}
          />
        </button>
      ))}
    </div>
  );
}
