'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { scrollDirector } from './ScrollDirector';
import { GridOverlay } from './GridOverlay';
import { CinematicContainer } from './CinematicContainer';
import { Cursor } from './Cursor';
import { ExperienceFallback } from './ExperienceFallback';
import { Noise3DDebug } from './space/Noise3DDebug';
import { ConstellationsDebugOverlay } from './space/Constellations';
import type { HomepagePayload } from '@/lib/cms-types';

// Lazy-load the WebGL canvas with ssr: false, but eagerly preload on client during intro
const ExperienceCanvas = dynamic(
  () => import('./ExperienceCanvas').then((mod) => mod.ExperienceCanvas),
  { ssr: false }
);

if (typeof window !== 'undefined') {
  import('./ExperienceCanvas');
}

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

export function ExperienceRoot({ initialData }: { initialData?: HomepagePayload }) {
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
    return <ExperienceFallback initialData={initialData} />;
  }

  return (
    <div className="relative w-full bg-black">
      {/* Fixed WebGL Canvas — Sits at fixed inset-0 z-1 throughout entire page */}
      {mounted && <ExperienceCanvas />}

      {/* Dual-Ring Custom Cursor */}
      <Cursor />

      {/* Constellations Debug HUD (?debug=constellations) */}
      <ConstellationsDebugOverlay />

      {/* Noise3D GPU Volume Debug Overlay (?debug=noise3d) */}
      {mounted && typeof window !== 'undefined' && window.location.search.includes('debug=noise3d') && (
        <Noise3DDebug />
      )}

      {/* 1240vh Spatial Stage ((11.4 + 1) * 100vh = 12.4 * 100vh) */}
      <div
        id="imprint-experience"
        className="relative w-full"
        style={{
          height: '1240vh',
          minHeight: '1240vh',
          backgroundColor: 'transparent',
          overflowX: 'hidden',
        }}
      >
        {/* z: 5 Grid Overlay (Hairlines, Drifting Dots, Stories Progress) */}
        <GridOverlay />

        {/* z: 10 Cinematic Overlay (Header + Chapter Slides) */}
        <CinematicContainer initialData={initialData} />
      </div>
    </div>
  );
}
