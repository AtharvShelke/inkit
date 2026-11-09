'use client';

import React, { useEffect, useState, useRef, useCallback, useSyncExternalStore } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { PersistentWorldScene } from './SceneObjects';
import { webGLState, setMousePosition, setActiveSection, SectionId } from './WebGLStore';

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function checkSaveData(): boolean {
  if (typeof navigator === 'undefined') return false;
  // @ts-expect-error saveData is an experimental standard
  return navigator.connection && navigator.connection.saveData === true;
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

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export default function GlobalCanvas() {
  const isReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [dpr, setDpr] = useState<number>(1.25);
  const lastMouseRef = useRef({ x: 0, y: 0, time: 0 });

  const hasWebGL = typeof window !== 'undefined' && checkWebGLSupport() && !checkSaveData();
  const canRenderWebGL = hasWebGL && !isReduced;

  useEffect(() => {
    webGLState.reducedMotion = isReduced;
    webGLState.supported = hasWebGL;
    webGLState.isMobile = window.innerWidth < 640;

    // Pointer movement tracking
    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - lastMouseRef.current.time);
      const ndcX = (e.clientX / window.innerWidth) * 2 - 1;
      const ndcY = -(e.clientY / window.innerHeight) * 2 + 1;

      const vx = (e.clientX - lastMouseRef.current.x) / dt;
      const vy = (e.clientY - lastMouseRef.current.y) / dt;

      lastMouseRef.current = { x: e.clientX, y: e.clientY, time: now };
      webGLState.mouse.x = ndcX;
      webGLState.mouse.y = ndcY;
      setMousePosition(ndcX, ndcY, vx, vy);
    };

    // Scroll tracking
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      webGLState.scroll.scrollY = window.scrollY;
      webGLState.scroll.progress = progress;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Section detection via IntersectionObserver
    const sectionIds: { id: string; key: SectionId }[] = [
      { id: 'hero', key: 'hero' },
      { id: 'about', key: 'about' },
      { id: 'architecture', key: 'architecture' },
      { id: 'capabilities', key: 'services' },
      { id: 'how-we-work', key: 'process' },
      { id: 'industries', key: 'industries' },
      { id: 'proof', key: 'cases' },
      { id: 'global-network', key: 'global' },
      { id: 'consultation', key: 'consultation' },
      { id: 'footer-wordmark', key: 'footer' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            const matched = sectionIds.find((s) => s.id === entry.target.id);
            if (matched) {
              setActiveSection(matched.key, entry.intersectionRatio);
            }
          }
        });
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    sectionIds.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [hasWebGL, isReduced]);

  const handlePerformanceIncline = useCallback(() => {
    setDpr((prev) => Math.min(prev + 0.2, 1.5));
    webGLState.performance.tier = 'high';
  }, []);

  const handlePerformanceDecline = useCallback(() => {
    setDpr((prev) => Math.max(prev - 0.25, 0.9));
    webGLState.performance.tier = 'low';
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {canRenderWebGL ? (
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{
            powerPreference: 'high-performance',
            antialias: false,
            stencil: false,
            alpha: true,
            depth: true,
          }}
          className="w-full h-full block"
        >
          <PerformanceMonitor
            onIncline={handlePerformanceIncline}
            onDecline={handlePerformanceDecline}
          />
          <PersistentWorldScene />
        </Canvas>
      ) : (
        /* Static Architectural Blueprint Fallback for Reduced Motion, Save-Data, or Low-End */
        <div className="w-full h-full bg-gradient-to-br from-[#fcfbf9] via-[#f7f6f2] to-[#eef7f6] relative">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="arch-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(24,24,27,0.12)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#arch-grid)" />
            {/* Architectural left rail */}
            <line x1="48" y1="0" x2="48" y2="100%" stroke="rgba(0,163,151,0.25)" strokeWidth="1.5" />
          </svg>
        </div>
      )}
    </div>
  );
}
