'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const MIN_DISPLAY_MS = 1000;
const FALLBACK_TIMEOUT_MS = 8000;

export function ExecutiveLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    let readyFlag = false;
    let finished = false;
    let rafId = 0;
    let exitTimer = 0;
    let current = 0;

    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    let hasWebgl = false;
    if (isDesktop) {
      try {
        const probe = document.createElement('canvas');
        const ctx = probe.getContext('webgl2');
        hasWebgl = Boolean(ctx);
        ctx?.getExtension('WEBGL_lose_context')?.loseContext();
      } catch {
        hasWebgl = false;
      }
    }

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      setExiting(true);
      document.body.style.overflow = prevOverflow;
      exitTimer = window.setTimeout(() => {
        setVisible(false);
        window.dispatchEvent(new CustomEvent('inkit-loader-done'));
      }, 600);
    };

    const onPlanetReady = () => {
      readyFlag = true;
    };

    window.addEventListener('inkit-planet-ready', onPlanetReady);

    if (!hasWebgl) {
      readyFlag = true;
    }

    const fallbackTimer = window.setTimeout(() => {
      readyFlag = true;
    }, FALLBACK_TIMEOUT_MS);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const canComplete = readyFlag && elapsed >= MIN_DISPLAY_MS;
      const target = canComplete
        ? 100
        : Math.min(88, (1 - Math.exp(-elapsed / 700)) * 92);

      current += (target - current) * (canComplete ? 0.14 : 0.06);
      if (canComplete && current >= 99.2) {
        current = 100;
        setProgress(100);
        exitTimer = window.setTimeout(finish, 180);
        return;
      }

      setProgress(current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(exitTimer);
      window.removeEventListener('inkit-planet-ready', onPlanetReady);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`exec-loader${exiting ? ' exec-loader--exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading INK IT Solutions"
    >
      <div className="exec-loader__apple">
        <Image
          src="/brand/logo-white.svg"
          alt="INK IT Solutions"
          width={156}
          height={36}
          priority
          unoptimized
          className="exec-loader__apple-logo"
        />

        <div className="exec-loader__apple-track" aria-hidden="true">
          <div
            className="exec-loader__apple-fill"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
