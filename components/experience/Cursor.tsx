'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { scrollDirector } from './ScrollDirector';

function subscribePointerFine(callback: () => void) {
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

function getPointerFineSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function Cursor() {
  const innerRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const enabled = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    () => false
  );

  useEffect(() => {
    if (!enabled) return;

    // Global link & button hover listener for micro-labels
    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a, button, [data-cursor]');
      if (target) {
        const explicitLabel = target.getAttribute('data-cursor');
        const defaultLabel = target.getAttribute('href') ? 'VIEW' : 'EXPLORE';
        scrollDirector.setCursor(explicitLabel || defaultLabel, true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a, button, [data-cursor]');
      if (target) {
        scrollDirector.setCursor('', false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mouseout', handleMouseOut, { passive: true });

    const unsubscribe = scrollDirector.subscribe((state) => {
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${state.pointerClientX - 3}px, ${state.pointerClientY - 3}px, 0)`;
      }

      if (outerRef.current) {
        const isHovered = state.cursorHovered;
        const size = isHovered ? 64 : 40;
        const halfSize = size / 2;
        outerRef.current.style.transform = `translate3d(${state.outerCursorX - halfSize}px, ${state.outerCursorY - halfSize}px, 0)`;
        outerRef.current.style.width = `${size}px`;
        outerRef.current.style.height = `${size}px`;
        outerRef.current.style.backgroundColor = isHovered ? 'rgba(34, 169, 162, 0.12)' : 'transparent';
        outerRef.current.style.borderColor = isHovered ? 'rgba(34, 169, 162, 0.8)' : 'rgba(255, 255, 255, 0.7)';
      }

      if (labelRef.current) {
        labelRef.current.textContent = state.cursorHovered ? state.cursorLabel : '';
      }
    });

    return () => {
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      unsubscribe();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Inner Dot snaps to pointer */}
      <div
        ref={innerRef}
        className="cursor-inner fixed top-0 left-0 w-[6px] h-[6px] rounded-full border-2 border-white pointer-events-none z-[9999] will-change-transform"
        aria-hidden="true"
      />

      {/* Outer Ring lerps at 0.2/frame and expands with micro-label */}
      <div
        ref={outerRef}
        className="cursor-outer fixed top-0 left-0 w-[40px] h-[40px] rounded-full border-[1.5px] border-white/70 pointer-events-none z-[9998] flex items-center justify-center transition-[width,height,background-color,border-color] duration-300 ease-out will-change-transform"
        aria-hidden="true"
      >
        <span
          ref={labelRef}
          className="text-[12px] font-sans font-semibold tracking-wider text-white uppercase select-none pointer-events-none"
        />
      </div>
    </>
  );
}
