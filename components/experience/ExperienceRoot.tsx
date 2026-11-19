'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { scrollDirector } from './ScrollDirector';
import { GridOverlay } from './GridOverlay';
import { CinematicContainer } from './CinematicContainer';
import { Cursor } from './Cursor';
import { ExperienceFallback } from './ExperienceFallback';
import { CinematicIntro } from './CinematicIntro';
import { ClientLogoShowcase } from '@/components/brand/ClientLogoShowcase';
import { PartnershipShowcase } from '@/components/brand/PartnershipShowcase';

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
    <div className="relative w-full bg-black selection:bg-[#22A9A2] selection:text-white">
      {/* Cinematic Intro & State Machine Orchestrator (§4) */}
      {mounted && <CinematicIntro />}

      {/* 900vh Spatial Stage (§2, §3, §4, §5) */}
      <div
        id="imprint-experience"
        className="relative w-full bg-black"
        style={{
          height: '900vh',
          minHeight: '900vh',
          backgroundColor: '#000000',
          overflowX: 'hidden',
        }}
      >
        {/* Fixed Layer Stack per §3 */}
        {/* z: 1 WebGL Fixed Canvas */}
        {mounted && <ExperienceCanvas />}

        {/* z: 5 Grid Overlay (Hairlines, Drifting Dots, Stories Progress) */}
        <GridOverlay />

        {/* z: 10 Cinematic Overlay (Header + 7 Chapter Slides) */}
        <CinematicContainer />

        {/* z: 9998/9999 Dual-Ring Custom Cursor */}
        <Cursor />
      </div>

      {/* Enterprise Showcases in Normal Document Flow (§8, §9) */}
      <div className="relative z-20 bg-[#050B17]">
        <ClientLogoShowcase />
        <PartnershipShowcase />
      </div>
    </div>
  );
}
