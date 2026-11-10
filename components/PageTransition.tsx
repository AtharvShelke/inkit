'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Authentic 16-ridge Ink IT fingerprint mark geometry extracted directly from
// /public/brand/ink-fingerprint-mark.svg (viewBox="2 0 42 43", fill="#22A9A2").
const FINGERPRINT_RIDGES = [
  { id: 'ridge-00', d: 'M23.87,0.25c0.47,0.17,0.94,0.32,1.38,0.57c0.66,0.38,1.17,0.89,1.53,1.56c0.04,0.08,0.07,0.16,0.12,0.27 c-2.36-0.4-4.68-0.35-7.03,0.15c0.17-0.49,0.43-0.87,0.77-1.2c0.74-0.72,1.65-1.1,2.65-1.31c0.07-0.01,0.14-0.03,0.21-0.05 C23.61,0.25,23.74,0.25,23.87,0.25z' },
  { id: 'ridge-01', d: 'M8.15,28.47c-0.51-1.02-1.02-2.03-1.52-3.04c-0.22-0.44-0.23-0.44,0.1-0.78c1.15-1.2,2.22-2.47,3.17-3.83 c0.7-1,1.27-2.07,1.86-3.13c0.58-1.04,1.26-2,2.06-2.87c1.67-1.82,3.7-3.07,6-3.92c1.01-0.37,2.04-0.65,3.12-0.71 c0.43-0.02,0.84,0.04,1.23,0.23c0.44,0.22,0.71,0.8,0.63,1.36c-0.12,0.85-0.59,1.21-1.46,1.1c-0.92-0.11-1.83-0.22-2.75,0.02 c-1.49,0.4-2.77,1.13-3.78,2.31c-0.03,0.04-0.06,0.07-0.09,0.11c-0.05,0.07-0.1,0.15-0.03,0.24c0.06,0.09,0.15,0.1,0.26,0.07 c0.57-0.15,1.13-0.34,1.68-0.53c1.61-0.55,3.25-0.98,4.96-1.09c2.08-0.13,4.04,0.32,5.91,1.2c1.68,0.79,3.17,1.87,4.55,3.1 c1.94,1.74,3.59,3.73,5.13,5.82c0.13,0.17,0.15,0.33,0.06,0.53c-0.5,1.11-0.99,2.21-1.49,3.32c-0.02,0.06-0.04,0.13-0.14,0.15 c-0.17-0.43-0.32-0.87-0.51-1.29c-0.86-1.95-1.97-3.73-3.42-5.3c-2.41-2.61-5.36-4.13-8.91-4.5c-1.96-0.2-3.88-0.03-5.76,0.58 c-1.52,0.49-2.84,1.33-4.06,2.35c-1.95,1.64-3.66,3.5-5.08,5.62c-0.55,0.83-1.07,1.67-1.52,2.56C8.31,28.26,8.28,28.38,8.15,28.47z' },
  { id: 'ridge-02', d: 'M4.57,20.18c-0.23-0.87-0.46-1.72-0.69-2.56c-0.04-0.14,0-0.21,0.14-0.27c1.69-0.78,3.19-1.84,4.49-3.17 c0.41-0.42,0.77-0.88,1.12-1.36c0.88-1.23,2.04-2.14,3.31-2.94c2.51-1.57,5.2-2.67,8.1-3.3c1.39-0.3,2.8-0.51,4.23-0.45 c1.75,0.07,3.44,0.45,5.08,1.08c2.57,0.99,4.86,2.44,6.98,4.19c1.07,0.88,2.09,1.82,3.05,2.81c0.55,0.57,1.08,1.16,1.59,1.77 c0.14,0.17,0.18,0.33,0.11,0.55c-0.27,0.91-0.53,1.83-0.79,2.74c-0.02,0.06,0,0.17-0.09,0.17c-0.08,0-0.09-0.09-0.13-0.15 c-1.06-1.87-2.36-3.56-3.93-5.03c-2.26-2.11-4.88-3.58-7.8-4.53c-1.29-0.42-2.61-0.67-3.97-0.78c-2.68-0.21-5.25,0.27-7.75,1.22 c-0.99,0.38-1.98,0.75-2.88,1.32c-0.72,0.45-1.35,1.02-1.8,1.75c-0.8,1.3-1.88,2.27-3.28,2.88c-0.78,0.34-1.42,0.87-2.08,1.38 c-0.95,0.73-1.85,1.5-2.68,2.36C4.8,19.93,4.7,20.05,4.57,20.18z' },
  { id: 'ridge-03', d: 'M34.73,33.23c-0.14-1.33-0.35-2.58-0.75-3.8c-0.52-1.59-1.29-3.04-2.41-4.29c-1.88-2.09-4.22-3.27-7-3.59 c-2.92-0.33-5.48,0.5-7.73,2.36c-1.62,1.34-3.03,2.87-4.15,4.66c-0.78,1.24-1.36,2.56-1.82,3.94c-0.02,0.06-0.05,0.13-0.09,0.24 c-0.22-0.46-0.41-0.87-0.61-1.28c-0.22-0.47-0.43-0.95-0.67-1.42c-0.14-0.28-0.15-0.51,0.01-0.8c0.7-1.29,1.51-2.5,2.46-3.62 c1.32-1.55,2.84-2.88,4.5-4.06c1.37-0.97,2.84-1.75,4.46-2.21c2.78-0.8,5.46-0.51,8,0.87c2.68,1.46,4.64,3.65,6.11,6.28 c0.59,1.05,1.07,2.14,1.45,3.28c0.06,0.18,0.06,0.32-0.04,0.49c-0.54,0.92-1.07,1.84-1.6,2.76C34.82,33.11,34.79,33.15,34.73,33.23 z' },
  { id: 'ridge-04', d: 'M42.34,14.68c-0.26-0.34-0.49-0.64-0.73-0.94c-2.04-2.58-4.49-4.66-7.4-6.2c-2.23-1.18-4.58-2-7.07-2.39 C23.69,4.61,20.34,5,17.11,6.33c-2.31,0.95-4.38,2.28-6.23,3.94c-0.53,0.48-1.03,0.99-1.53,1.51c-0.16,0.16-0.34,0.25-0.56,0.29 c-0.36,0.06-0.72,0.11-1.09,0.1c-0.44-0.01-0.56-0.18-0.39-0.59c0.16-0.39,0.43-0.7,0.7-1.01c1.63-1.79,3.6-3.14,5.68-4.33 c2.44-1.39,5.04-2.38,7.81-2.85c0.77-0.13,1.54-0.2,2.32-0.23c2.58-0.11,5.08,0.32,7.51,1.17c2.19,0.77,4.21,1.85,6.13,3.14 c1.81,1.22,3.44,2.64,4.97,4.18c0.34,0.34,0.48,0.67,0.33,1.16C42.59,13.38,42.49,14,42.34,14.68z' },
  { id: 'ridge-05', d: 'M30.28,37.09c-0.03-1.1-0.05-2.19-0.08-3.29c-0.03-0.96-0.06-1.92-0.09-2.88c-0.06-1.9-0.71-3.55-2.13-4.86 c-1.15-1.07-2.51-1.65-4.1-1.54c-1.5,0.11-2.88,0.62-4.15,1.42c-1.22,0.77-2.18,1.8-2.95,3.03c-0.83,1.34-1.78,2.59-2.7,3.87 c-0.42,0.58-0.84,1.16-1.26,1.73c-0.23,0.31-0.25,0.3-0.45-0.01c-0.22-0.34-0.44-0.68-0.67-1.01c-0.09-0.13-0.1-0.26-0.03-0.4 c1.23-2.37,2.58-4.65,4.36-6.66c1.33-1.51,2.91-2.64,4.86-3.21c0.79-0.23,1.59-0.35,2.41-0.4c1.36-0.07,2.66,0.13,3.91,0.65 c1.44,0.59,2.54,1.61,3.44,2.86c1.28,1.78,2,3.77,2.29,5.93c0.11,0.85,0.14,1.71,0.14,2.57c0,0.21-0.07,0.38-0.21,0.54 c-0.81,0.88-1.61,1.78-2.41,2.67c-0.04,0.04-0.05,0.1-0.13,0.07c-0.07-0.03-0.07-0.08-0.07-0.13 C30.27,37.73,30.27,37.41,30.28,37.09C30.27,37.09,30.28,37.09,30.28,37.09z' },
  { id: 'ridge-06', d: 'M26.78,40.8c-0.12-0.55-0.18-1.08-0.24-1.61c-0.13-1.12-0.16-2.25-0.14-3.38c0.01-0.45,0.04-0.9,0.07-1.35 c0.15-2.3-1.92-3.18-3.36-2.66c-0.5,0.18-0.81,0.57-1.1,0.99c-0.52,0.77-0.9,1.62-1.3,2.46c-0.77,1.63-1.46,3.29-2.07,4.99 c-0.09,0.25-0.14,0.26-0.35,0.09c-0.53-0.42-1.05-0.85-1.58-1.26c-0.12-0.09-0.16-0.19-0.13-0.35c0.56-2.39,1.51-4.59,3.14-6.46 c0.83-0.96,1.75-1.82,2.9-2.4c1.28-0.64,2.55-0.57,3.78,0.13c1.19,0.68,2.09,1.62,2.58,2.92c0.21,0.57,0.32,1.16,0.36,1.76 c0.09,1.38-0.02,2.74-0.3,4.09c-0.05,0.25-0.16,0.43-0.37,0.59C28.05,39.83,27.43,40.3,26.78,40.8z' },
  { id: 'ridge-07', d: 'M23.04,42.83c-1.76,0.01-3.27-1.45-3.2-3.12c0.06-1.24,0.66-2.24,1.65-2.95c0.91-0.65,1.31-1.51,1.37-2.59 c0.02-0.38,0.03-0.76,0.08-1.14c0.05-0.39,0.27-0.58,0.68-0.6c0.64-0.05,1.16,0.2,1.57,0.69c0.23,0.29,0.24,0.61,0.07,0.94 c-0.1,0.19-0.21,0.37-0.32,0.56c-0.34,0.57-0.36,1.15-0.06,1.74c0.4,0.8,0.78,1.6,1.05,2.45c0.58,1.81-0.63,3.75-2.5,4.02 C23.29,42.85,23.16,42.83,23.04,42.83z' },
  { id: 'ridge-08', d: 'M26.49,10.59c0.81,0.01,1.42,0.27,2.02,0.54c1.66,0.75,3.17,1.75,4.68,2.75c1.71,1.15,3.33,2.41,4.86,3.79 c0.79,0.71,1.56,1.43,2.28,2.2c0.01,0.01,0.02,0.03,0.03,0.03c0.54,0.33,0.49,0.75,0.26,1.28c-0.3,0.69-0.54,1.41-0.79,2.11 c-0.02,0.04-0.03,0.09-0.05,0.13c-0.02,0.04-0.03,0.1-0.09,0.1c-0.06,0.01-0.07-0.06-0.09-0.09c-0.14-0.26-0.28-0.52-0.42-0.77 c-0.76-1.4-1.74-2.63-2.81-3.8c-1.28-1.4-2.7-2.65-4.24-3.75c-1.38-0.99-2.91-1.56-4.62-1.68c-0.6-0.04-1.16-0.22-1.56-0.71 c-0.37-0.45-0.46-0.97-0.3-1.52C25.79,10.77,26.08,10.59,26.49,10.59z' },
  { id: 'ridge-09', d: 'M21.11,26.51c0.76,0,1.56,0.84,1.53,1.52c-0.01,0.32-0.21,0.52-0.47,0.67c-0.31,0.18-0.66,0.28-0.98,0.43 c-1.12,0.51-1.9,1.34-2.36,2.47c-0.56,1.36-1.37,2.56-2.26,3.71c-0.49,0.63-1.01,1.22-1.52,1.83c-0.13,0.16-0.25,0.14-0.35,0.02 c-0.37-0.4-0.76-0.79-1.16-1.16c-0.11-0.1-0.11-0.21-0.03-0.34c1.53-2.57,3.09-5.13,5.07-7.39c0.55-0.63,1.15-1.21,1.92-1.58 C20.7,26.58,20.94,26.52,21.11,26.51z' },
  { id: 'ridge-10', d: 'M11.33,6.2c-0.86,0.69-1.74,1.35-2.58,2.07C7.99,8.94,7.21,9.6,6.54,10.36c-0.49,0.55-0.6,1.21-0.48,1.91 c0.06,0.31,0.13,0.62,0.19,0.93c0.19,1.03-0.14,1.8-1.03,2.35c-0.46,0.29-0.96,0.44-1.49,0.56c-0.15,0.04-0.19-0.04-0.23-0.16 c-0.25-0.87-0.19-1.74,0.03-2.61C3.98,11.57,4.77,9.96,6,8.58c0.66-0.74,1.41-1.37,2.24-1.91c0.25-0.17,0.55-0.2,0.84-0.23 c0.73-0.1,1.46-0.19,2.19-0.29C11.3,6.17,11.31,6.19,11.33,6.2z' },
  { id: 'ridge-11', d: 'M6.06,24.09c-0.26-0.8-0.52-1.58-0.77-2.36c-0.08-0.24,0.01-0.46,0.18-0.63c0.97-1.03,1.89-2.1,2.9-3.09 c0.24-0.24,0.48-0.48,0.77-0.67c0.43-0.28,0.75-0.19,0.93,0.3c0.29,0.83,0.09,1.79-0.9,2.33c-1.57,0.87-2.5,2.2-2.99,3.89 C6.16,23.93,6.15,24.01,6.06,24.09z' },
  { id: 'ridge-12', d: 'M24.87,25.64c1.02,0,1.83,0.26,2.52,0.83c0.66,0.55,0.75,1.56,0.2,2.23c-0.18,0.23-0.48,0.26-0.77,0.08 c-0.39-0.25-0.79-0.48-1.24-0.59c-0.37-0.09-0.75-0.12-1.13-0.07c-0.24,0.03-0.49,0.02-0.74-0.03c-0.41-0.09-0.64-0.39-0.65-0.95 c-0.01-0.74,0.28-1.19,1.01-1.39C24.36,25.66,24.67,25.63,24.87,25.64z' },
  { id: 'ridge-13', d: 'M43.13,10.92c-0.15-0.21-0.29-0.43-0.44-0.64c-0.82-1.18-1.89-2.06-3.12-2.78c-0.27-0.16-0.53-0.31-0.8-0.47 c-0.08-0.05-0.19-0.09-0.14-0.21c0.05-0.12,0.15-0.08,0.25-0.07c1.1,0.17,2.19,0.38,3.3,0.45c0.35,0.02,0.7,0.03,1.05,0.04 c0.19,0,0.28,0.08,0.31,0.28c0.17,1.09,0.1,2.16-0.28,3.21C43.24,10.8,43.21,10.87,43.13,10.92z' },
  { id: 'ridge-14', d: 'M6.37,6.99c-1.75,1.21-2.89,2.8-3.66,4.76c-0.07-0.38-0.13-0.69-0.19-1c-0.06-0.32-0.12-0.64-0.16-0.96 C2.28,9.13,2.2,8.47,2.12,7.81C2.1,7.67,2.17,7.58,2.29,7.53C3.06,7.18,3.85,6.97,4.7,6.91C5.24,6.87,5.77,6.91,6.37,6.99z' },
  { id: 'ridge-15', d: 'M11.28,6.15c0.04-0.04,0.1-0.05,0.12-0.02c0.02,0.03-0.04,0.05-0.07,0.07C11.31,6.19,11.3,6.17,11.28,6.15z' },
];

// Fluid multi-layer wave definitions (viewBox: "0 0 3000 160", overscanned for seamless edge coverage).
// Leading waves (sweep upward to mask outgoing content):
const LEADING_WAVES = {
  back: 'M-150,45 C350,15 750,75 1200,35 C1650,-5 2050,65 2500,25 C2750,5 2950,45 3150,30 L3150,160 L-150,160 Z',
  mid: 'M-150,65 C400,95 850,35 1300,75 C1750,115 2200,45 2650,85 C2850,105 3000,70 3150,60 L3150,160 L-150,160 Z',
  front: 'M-150,90 C450,60 900,120 1400,75 C1900,30 2350,105 2800,65 C2950,50 3050,75 3150,80 L3150,160 L-150,160 Z',
};

// Trailing waves (lift upward to unveil incoming page):
const TRAILING_WAVES = {
  front: 'M-150,70 C450,105 900,45 1400,90 C1900,135 2350,60 2800,100 C2950,115 3050,90 3150,85 L3150,0 L-150,0 Z',
  mid: 'M-150,95 C400,65 850,125 1300,85 C1750,45 2200,115 2650,75 C2850,55 3000,90 3150,100 L3150,0 L-150,0 Z',
  back: 'M-150,115 C350,145 750,85 1200,125 C1650,165 2050,95 2500,135 C2750,155 2950,115 3150,130 L3150,0 L-150,0 Z',
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string>(pathname);

  // Root elements and visual layers
  const overlayRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const leadBackRef = useRef<SVGPathElement>(null);
  const leadMidRef = useRef<SVGPathElement>(null);
  const leadFrontRef = useRef<SVGPathElement>(null);
  const trailFrontRef = useRef<SVGPathElement>(null);
  const trailMidRef = useRef<SVGPathElement>(null);
  const trailBackRef = useRef<SVGPathElement>(null);
  const fluidAuraRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const fingerprintWrapRef = useRef<HTMLDivElement>(null);
  const fingerprintGlowRef = useRef<HTMLDivElement>(null);
  const fingerprintSvgRef = useRef<SVGSVGElement>(null);

  // Transition lifecycle state
  const isFirstMount = useRef<boolean>(true);
  const [displayedChildren, setDisplayedChildren] = useState<React.ReactNode>(children);
  const nextChildrenRef = useRef<React.ReactNode>(children);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const isTransitioningRef = useRef<boolean>(false);
  const isCoveredRef = useRef<boolean>(false);

  // Always keep next children current
  useEffect(() => {
    nextChildrenRef.current = children;
  }, [children]);

  // Clean up GSAP context on unmount
  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
      ctxRef.current?.revert();
    };
  }, []);

  useEffect(() => {
    // Stage 0: Initial page load renders immediately without artificial delay
    if (isFirstMount.current) {
      isFirstMount.current = false;
      prevPathnameRef.current = pathname;
      setDisplayedChildren(children);
      return;
    }

    // Only transition if the pathname actually changed
    if (pathname === prevPathnameRef.current) {
      if (!isTransitioningRef.current) {
        setDisplayedChildren(children);
      }
      return;
    }
    prevPathnameRef.current = pathname;

    const overlay = overlayRef.current;
    const curtain = curtainRef.current;
    const isReduced = getReducedMotion();

    // Respect reduced-motion preferences: immediate content swap, zero animation
    if (isReduced || !overlay || !curtain) {
      setDisplayedChildren(children);
      return;
    }

    // Handle rapid navigation gracefully:
    // If a transition is already in progress, update the target content so when peak coverage
    // is reached, the latest requested page mounts cleanly without animation resets or glitches.
    if (isTransitioningRef.current && activeTimelineRef.current?.isActive()) {
      if (isCoveredRef.current && activeTimelineRef.current.progress() < 0.65) {
        setDisplayedChildren(nextChildrenRef.current);
        return;
      } else if (!isCoveredRef.current) {
        // Still wiping in: it will swap to the newest nextChildrenRef.current at peak coverage
        return;
      }
      activeTimelineRef.current.kill();
      ctxRef.current?.revert();
    }

    isTransitioningRef.current = true;
    isCoveredRef.current = false;

    // 260px vertical offset buffer ensures the wave crests are 100% offscreen
    // at entry and exit, eliminating any visual straight cuts or viewport edge clipping.
    const WAVE_OFFSET = 260;

    // Clean up previous GSAP context before starting new transition
    ctxRef.current?.revert();

    const ctx = gsap.context(() => {
      // 1. Initial State: Reset wave positions & transforms
      gsap.set(overlay, {
        display: 'block',
      });

      gsap.set(curtain, {
        yPercent: 100,
        y: WAVE_OFFSET,
        force3D: true,
        autoRound: false,
      });

      // Leading wave initial offsets
      if (leadBackRef.current) gsap.set(leadBackRef.current, { x: -60, scaleY: 0.92 });
      if (leadMidRef.current) gsap.set(leadMidRef.current, { x: 50, scaleY: 1.1 });
      if (leadFrontRef.current) gsap.set(leadFrontRef.current, { x: 0, scaleY: 1.0 });

      // Trailing wave initial offsets
      if (trailFrontRef.current) gsap.set(trailFrontRef.current, { x: 0, scaleY: 1.0 });
      if (trailMidRef.current) gsap.set(trailMidRef.current, { x: -40, scaleY: 0.92 });
      if (trailBackRef.current) gsap.set(trailBackRef.current, { x: 50, scaleY: 1.12 });

      // Atmosphere & fingerprint initial state
      if (fluidAuraRef.current) gsap.set(fluidAuraRef.current, { opacity: 0, scale: 0.9 });
      if (watermarkRef.current) gsap.set(watermarkRef.current, { opacity: 0, scale: 0.95, rotation: -14 });
      if (fingerprintWrapRef.current) gsap.set(fingerprintWrapRef.current, { opacity: 0, scale: 0.92, y: 10 });
      if (fingerprintGlowRef.current) gsap.set(fingerprintGlowRef.current, { opacity: 0, scale: 0.7 });

      const ridges = overlay.querySelectorAll('.trans-fp-ridge');
      gsap.set(ridges, {
        opacity: 0.25,
        fill: '#4ef0e4', // luminous cyan initial pulse
      });

      const tl = gsap.timeline({
        defaults: {
          force3D: true,
          autoRound: false,
        },
      });
      activeTimelineRef.current = tl;

      // STAGE 1: Fluid Arrival & Coverage (~0.44s)
      // The deep forest fluid mass sweeps upward smoothly with organic liquid deceleration
      tl.to(curtain, {
        yPercent: 0,
        y: 0,
        duration: 0.44,
        ease: 'power2.inOut',
        onComplete: () => {
          isCoveredRef.current = true;
          // Peak coverage reached: swap page content behind solid fluid mass (zero flash)
          setDisplayedChildren(nextChildrenRef.current);

          if (typeof window !== 'undefined') {
            // Pause Lenis smooth scroll while masked to prevent wheel jitter
            const win = window as unknown as {
              lenis?: {
                stop: () => void;
                scrollTo: (target: number, opts: { immediate: boolean }) => void;
              };
            };
            win.lenis?.stop();
            win.lenis?.scrollTo(0, { immediate: true });
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

            // Safely kill orphaned route ScrollTriggers now that screen is fully covered
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
          }
        },
      }, 0);

      // Differential horizontal fluid drift & organic wave swelling during arrival
      if (leadBackRef.current) {
        tl.to(leadBackRef.current, { x: 60, scaleY: 1.12, duration: 0.44, ease: 'sine.inOut' }, 0);
      }
      if (leadMidRef.current) {
        tl.to(leadMidRef.current, { x: -50, scaleY: 0.92, duration: 0.44, ease: 'sine.inOut' }, 0);
      }
      if (leadFrontRef.current) {
        tl.to(leadFrontRef.current, { scaleY: 1.05, duration: 0.44, ease: 'power2.inOut' }, 0);
      }

      // Atmospheric ambient glow bloom as fluid fills screen
      if (fluidAuraRef.current) {
        tl.to(fluidAuraRef.current, { opacity: 0.65, scale: 1.05, duration: 0.28, ease: 'power2.out' }, 0.20);
      }

      // STAGE 2: Ink Fingerprint Loading Identity (~0.22s)
      // Unified fingerprint mark container emerges smoothly at peak coverage
      if (fingerprintWrapRef.current) {
        tl.to(fingerprintWrapRef.current, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.22,
          ease: 'power2.out',
        }, '-=0.06');
      }

      if (fingerprintGlowRef.current) {
        tl.to(fingerprintGlowRef.current, {
          opacity: 0.6,
          scale: 1.2,
          duration: 0.28,
          ease: 'power2.out',
        }, '<');
      }

      if (watermarkRef.current) {
        tl.to(watermarkRef.current, {
          opacity: 0.05,
          scale: 1.02,
          rotation: -10,
          duration: 0.32,
          ease: 'sine.out',
        }, '<');
      }

      // Progressive 16-ridge biometric cyan-to-teal scan pulse across unified mark
      if (ridges.length > 0) {
        tl.to(ridges, {
          opacity: 1,
          duration: 0.16,
          stagger: 0.008,
          ease: 'power1.out',
        }, '<0.02');

        tl.to(ridges, {
          fill: '#22A9A2',
          duration: 0.20,
          stagger: 0.008,
          ease: 'power1.out',
        }, '<0.04');
      }

      // Crisp identity recognition beat (~80ms)
      tl.to({}, { duration: 0.08 });

      // STAGE 3: Fluid Transformation & Exit (~0.46s)
      // Fingerprint mark dissolves with upward fluid momentum
      if (fingerprintWrapRef.current) {
        tl.to(fingerprintWrapRef.current, {
          opacity: 0,
          scale: 1.04,
          y: -10,
          duration: 0.20,
          ease: 'power2.in',
        });
      }
      if (fingerprintGlowRef.current) {
        tl.to(fingerprintGlowRef.current, {
          opacity: 0,
          scale: 0.85,
          duration: 0.18,
          ease: 'power2.in',
        }, '<');
      }
      if (watermarkRef.current) {
        tl.to(watermarkRef.current, {
          opacity: 0,
          duration: 0.18,
          ease: 'power2.in',
        }, '<');
      }
      if (fluidAuraRef.current) {
        tl.to(fluidAuraRef.current, {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in',
        }, '<');
      }

      // Exit wave: Fluid sweeps upward off the screen, unveiling incoming page
      tl.to(curtain, {
        yPercent: -100,
        y: -WAVE_OFFSET,
        duration: 0.46,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(overlay, {
            display: 'none',
          });
          gsap.set(curtain, {
            yPercent: 100,
            y: WAVE_OFFSET,
          });
          isCoveredRef.current = false;
          isTransitioningRef.current = false;

          // Resume Lenis smooth scroll and recalibrate ScrollTrigger
          if (typeof window !== 'undefined') {
            const win = window as unknown as {
              lenis?: { start: () => void };
            };
            win.lenis?.start();
            ScrollTrigger.refresh();
          }
        },
      }, '-=0.10');

      // Trailing waves differential liquid drift during exit
      if (trailFrontRef.current) {
        tl.to(trailFrontRef.current, { scaleY: 0.94, x: -30, duration: 0.46, ease: 'power2.inOut' }, '<');
      }
      if (trailMidRef.current) {
        tl.to(trailMidRef.current, { x: 40, scaleY: 1.1, duration: 0.46, ease: 'sine.inOut' }, '<');
      }
      if (trailBackRef.current) {
        tl.to(trailBackRef.current, { x: -50, scaleY: 0.9, duration: 0.46, ease: 'sine.inOut' }, '<');
      }
    }, overlayRef);

    ctxRef.current = ctx;
  }, [pathname, children]);

  return (
    <>
      {/* Ink Fluid Transition System Overlay */}
      <div
        ref={overlayRef}
        id="route-ink-wipe-overlay"
        aria-hidden="true"
        className="fixed inset-0 z-[9999] pointer-events-none hidden select-none overflow-visible"
      >
        {/* Full-bleed fluid curtain moving as a single unified vertical mass */}
        <div
          ref={curtainRef}
          className="w-full h-full relative flex items-center justify-center bg-[#021814] will-change-transform"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {/* Leading Fluid Surface (Multi-layer organic crests attached above solid body) */}
          <div className="absolute bottom-full left-0 right-0 w-full h-36 sm:h-48 md:h-56 pointer-events-none overflow-visible -mb-[2px]">
            <svg
              viewBox="0 0 3000 160"
              preserveAspectRatio="none"
              className="w-full h-full block absolute inset-0 overflow-visible"
              shapeRendering="geometricPrecision"
            >
              {/* Back Wave: Translucent Teal Accent */}
              <path
                ref={leadBackRef}
                d={LEADING_WAVES.back}
                fill="rgba(0, 163, 151, 0.45)"
                shapeRendering="geometricPrecision"
                style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              />
              {/* Mid Wave: Deep Forest Emerald */}
              <path
                ref={leadMidRef}
                d={LEADING_WAVES.mid}
                fill="#0e382e"
                shapeRendering="geometricPrecision"
                style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              />
              {/* Front Wave: Primary Deep Forest Ink */}
              <path
                ref={leadFrontRef}
                d={LEADING_WAVES.front}
                fill="#021814"
                shapeRendering="geometricPrecision"
                style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              />
            </svg>
          </div>

          {/* Center Fluid Body: Atmospheric Depth & Fingerprint Identity */}
          <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
            {/* Subtle Ambient Radial Ink Illumination */}
            <div
              ref={fluidAuraRef}
              className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(34,169,162,0.14),transparent_70%)] opacity-0"
            />

            {/* Deep Faint Watermark Ridge Texture */}
            <div
              ref={watermarkRef}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 pointer-events-none select-none opacity-0"
            >
              <svg
                viewBox="2 0 42 43"
                fill="#22A9A2"
                className="w-full h-full object-contain rotate-[-12deg]"
              >
                {FINGERPRINT_RIDGES.map((ridge) => (
                  <path key={`wm-${ridge.id}`} d={ridge.d} />
                ))}
              </svg>
            </div>

            {/* Ink Fingerprint Loading Identity */}
            <div
              ref={fingerprintWrapRef}
              className="relative z-10 flex flex-col items-center justify-center pointer-events-none select-none"
            >
              {/* Soft Central Glow */}
              <div
                ref={fingerprintGlowRef}
                className="absolute w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-[#22A9A2]/25 blur-2xl pointer-events-none"
              />

              {/* 16-Ridge Fingerprint Mark */}
              <svg
                ref={fingerprintSvgRef}
                viewBox="2 0 42 43"
                className="w-16 h-16 sm:w-20 sm:h-20 relative z-10 block"
              >
                {FINGERPRINT_RIDGES.map((ridge) => (
                  <path
                    key={ridge.id}
                    id={`trans-${ridge.id}`}
                    d={ridge.d}
                    className="trans-fp-ridge"
                    fill="#22A9A2"
                    shapeRendering="geometricPrecision"
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Trailing Fluid Surface (Multi-layer organic meniscus unveiling incoming page) */}
          <div className="absolute top-full left-0 right-0 w-full h-36 sm:h-48 md:h-56 pointer-events-none overflow-visible -mt-[2px]">
            <svg
              viewBox="0 0 3000 160"
              preserveAspectRatio="none"
              className="w-full h-full block absolute inset-0 overflow-visible"
              shapeRendering="geometricPrecision"
            >
              {/* Back Wave: Translucent Teal Highlight Trail */}
              <path
                ref={trailBackRef}
                d={TRAILING_WAVES.back}
                fill="rgba(0, 163, 151, 0.45)"
                shapeRendering="geometricPrecision"
                style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
              />
              {/* Mid Wave: Deep Forest Emerald */}
              <path
                ref={trailMidRef}
                d={TRAILING_WAVES.mid}
                fill="#0e382e"
                shapeRendering="geometricPrecision"
                style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
              />
              {/* Front Wave: Solid Deep Forest Ink lifting first */}
              <path
                ref={trailFrontRef}
                d={TRAILING_WAVES.front}
                fill="#021814"
                shapeRendering="geometricPrecision"
                style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="w-full">{displayedChildren}</div>
    </>
  );
}
