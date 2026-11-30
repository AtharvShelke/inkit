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
  const magneticElRef = useRef<HTMLElement | null>(null);

  const enabled = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    () => false
  );

  useEffect(() => {
    if (!enabled) return;

    if (typeof document !== 'undefined') {
      document.body.classList.add('landing-cursor-active');
    }

    // Handle magnetic CTA pull (§E5)
    const handleMouseMoveMagnetic = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('.magnetic-cta') as HTMLElement | null;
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

    // Global hover listener for cursor states (§E5)
    const handleMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;

      // 1. Hide custom cursor over native inputs
      if (el.closest('input, textarea, select, [contenteditable="true"]')) {
        scrollDirector.setCursor('', false);
        if (innerRef.current) innerRef.current.style.opacity = '0';
        if (outerRef.current) outerRef.current.style.opacity = '0';
        return;
      }

      if (innerRef.current) innerRef.current.style.opacity = '1';
      if (outerRef.current) outerRef.current.style.opacity = '1';

      // 2. Interactive hover targets
      const cursorTarget = el.closest('[data-cursor], a, button, canvas, [data-surface="true"]');
      if (cursorTarget) {
        const attrLabel = cursorTarget.getAttribute('data-cursor') || '';
        const label = attrLabel === 'DRAG' ? 'DRAG' : '';
        scrollDirector.setCursor(label, true);
        return;
      }

      scrollDirector.setCursor('', false);
    };

    const handleMouseOut = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;
      if (el.closest('input, textarea, select, [contenteditable="true"]')) {
        if (innerRef.current) innerRef.current.style.opacity = '1';
        if (outerRef.current) outerRef.current.style.opacity = '1';
      }
    };

    window.addEventListener('mousemove', handleMouseMoveMagnetic, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mouseout', handleMouseOut, { passive: true });

    const unsubscribe = scrollDirector.subscribe((state) => {
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${state.pointerClientX - 3}px, ${state.pointerClientY - 3}px, 0)`;
      }

      if (outerRef.current) {
        const isHovered = state.cursorHovered;
        const hasLabel = !!state.cursorLabel;
        const size = hasLabel ? 72 : isHovered ? 64 : 40;
        const halfSize = size / 2;
        outerRef.current.style.transform = `translate3d(${state.outerCursorX - halfSize}px, ${state.outerCursorY - halfSize}px, 0)`;
        outerRef.current.style.width = `${size}px`;
        outerRef.current.style.height = `${size}px`;
        outerRef.current.style.backgroundColor = isHovered || hasLabel ? 'rgba(34, 169, 162, 0.14)' : 'transparent';
        outerRef.current.style.borderColor = isHovered || hasLabel ? 'rgba(34, 169, 162, 0.85)' : 'rgba(255, 255, 255, 0.7)';
        if (labelRef.current) {
          labelRef.current.textContent = state.cursorLabel || '';
        }
      }
    });

    return () => {
      if (typeof document !== 'undefined') {
        document.body.classList.remove('landing-cursor-active');
      }
      window.removeEventListener('mousemove', handleMouseMoveMagnetic);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      if (magneticElRef.current) {
        magneticElRef.current.style.transform = '';
      }
      unsubscribe();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Inner Dot snaps to pointer */}
      <div
        ref={innerRef}
        className="custom-cursor cursor-inner fixed top-0 left-0 w-[6px] h-[6px] rounded-full border-2 border-white pointer-events-none z-[9999] will-change-transform"
        aria-hidden="true"
      />

      {/* Outer Ring lerps at 0.15/frame and expands on hover (§E5) */}
      <div
        ref={outerRef}
        className="custom-cursor cursor-outer fixed top-0 left-0 w-[40px] h-[40px] rounded-full border-[1.5px] border-white/70 pointer-events-none z-[9998] transition-[width,height,background-color,border-color,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform flex items-center justify-center overflow-hidden backdrop-blur-[1px]"
        aria-hidden="true"
      >
        <span
          ref={labelRef}
          className="font-sans text-xs font-semibold uppercase tracking-wider text-[#65DCD0] select-none pointer-events-none"
        />
      </div>
    </>
  );
}
