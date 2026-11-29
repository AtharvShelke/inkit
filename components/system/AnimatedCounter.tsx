'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getReducedMotion } from '@/lib/motion';

export interface AnimatedCounterProps {
  value: string;
  className?: string;
  active?: boolean;
}

/**
 * Animates numeric values (e.g. "300+", "50+", "99.98%", "2") smoothly once
 * when entering the viewport (or when `active` becomes true inside chapter slides).
 * Respects prefers-reduced-motion and never restarts on subsequent scroll passes.
 */
export function AnimatedCounter({
  value,
  className = '',
  active,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match?.[1] ?? '';
  const targetNum = match ? parseFloat(match[2]) : null;
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;
  const suffix = match?.[3] ?? '';

  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (targetNum === null || hasAnimatedRef.current) return;
    if (getReducedMotion()) {
      hasAnimatedRef.current = true;
      return;
    }

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const durationMs = 950;
      const start = performance.now();

      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth cubic out easing
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = targetNum * eased;
        const formatted =
          decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
        setDisplay(`${prefix}${formatted}${suffix}`);

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      requestAnimationFrame(tick);
    };

    if (typeof active === 'boolean') {
      if (active) runAnimation();
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active, decimals, prefix, suffix, targetNum, value]);

  return (
    <span ref={ref} data-numeric="true" className={className}>
      {display}
    </span>
  );
}
