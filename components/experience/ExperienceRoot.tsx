'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { scrollDirector } from './ScrollDirector';
import { GridOverlay } from './GridOverlay';
import { CinematicContainer } from './CinematicContainer';
import { Cursor } from './Cursor';
import { ExperienceFallback } from './ExperienceFallback';

// Lazy-load the WebGL canvas after LCP with ssr: false
const ExperienceCanvas = dynamic(
  () => import('./ExperienceCanvas').then((mod) => mod.ExperienceCanvas),
  { ssr: false }
);

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

export function ExperienceRoot() {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const webglSupported = useSyncExternalStore(
    () => () => {},
    checkWebGLSupport,
    () => true
  );

  useEffect(() => {
    if (!reducedMotion && webglSupported) {
      scrollDirector.init();
    }
    return () => {
      scrollDirector.destroy();
    };
  }, [reducedMotion, webglSupported]);

  if (mounted && (reducedMotion || !webglSupported)) {
    return <ExperienceFallback />;
  }

  return (
    <div className="relative w-full bg-black">
      {/* Fixed WebGL Canvas — Sits at fixed inset-0 z-1 throughout entire page */}
      {mounted && <ExperienceCanvas />}

      {/* Dual-Ring Custom Cursor */}
      <Cursor />

      {/* 1320vh Spatial Stage (§4.1: (sum + 1) * 100vh = 13.2 * 100vh) */}
      <div
        id="imprint-experience"
        className="relative w-full"
        style={{
          height: '1320vh',
          minHeight: '1320vh',
          backgroundColor: 'transparent',
          overflowX: 'hidden',
        }}
      >
        {/* z: 5 Grid Overlay (Hairlines, Drifting Dots, Stories Progress) */}
        <GridOverlay />

        {/* z: 10 Cinematic Overlay (Header + 9 Chapter Slides) */}
        <CinematicContainer />
      </div>
    </div>
  );
}
