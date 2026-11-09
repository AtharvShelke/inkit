'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef<boolean>(true);
  const [displayedChildren, setDisplayedChildren] = useState<React.ReactNode>(children);
  const nextChildrenRef = useRef<React.ReactNode>(children);

  useEffect(() => {
    nextChildrenRef.current = children;
  }, [children]);

  useEffect(() => {
    // Skip animation on initial page load
    if (isFirstMount.current) {
      isFirstMount.current = false;
      setDisplayedChildren(children);
      return;
    }

    // Kill existing ScrollTrigger instances on route change (keeps active instances < 40)
    if (typeof window !== 'undefined') {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    }

    const overlay = overlayRef.current;
    const isReduced = getReducedMotion();

    if (isReduced || !overlay) {
      setDisplayedChildren(children);
      return;
    }

    // 400ms Ink-Wipe Overlay Animation (Forest Green Wave)
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
    });

    // Reset overlay position to bottom
    gsap.set(overlay, { display: 'block', yPercent: 100 });

    // 1. Wipe In (0.0s -> 0.2s): Forest wave sweeps up to cover viewport
    tl.to(overlay, {
      yPercent: 0,
      duration: 0.2,
      onComplete: () => {
        // Swap route children at peak coverage (no flash)
        setDisplayedChildren(nextChildrenRef.current);
      },
    });

    // 2. Wipe Out (0.2s -> 0.4s): Forest wave continues upward offscreen
    tl.to(overlay, {
      yPercent: -100,
      duration: 0.2,
      onComplete: () => {
        gsap.set(overlay, { display: 'none', yPercent: 100 });
      },
    });

    return () => {
      tl.kill();
    };
  }, [pathname, children]);

  return (
    <>
      {/* 400ms Forest Green Wave Ink-Wipe Overlay */}
      <div
        ref={overlayRef}
        id="route-ink-wipe-overlay"
        aria-hidden="true"
        className="fixed inset-0 z-[9999] pointer-events-none hidden bg-[#021814] flex flex-col justify-between"
      >
        {/* Leading Top Wave */}
        <div className="w-full h-16 sm:h-24 -mt-16 sm:-mt-24 pointer-events-none fill-[#021814]">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path d="M0,60 C320,110 420,10 720,70 C1020,130 1120,20 1440,80 L1440,120 L0,120 Z" />
          </svg>
        </div>

        {/* Center Ink Fill & Watermark */}
        <div className="flex-1 w-full flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border border-teal-400/40 animate-pulse flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-[#00a397]" />
          </div>
        </div>

        {/* Trailing Bottom Wave */}
        <div className="w-full h-16 sm:h-24 -mb-16 sm:-mb-24 pointer-events-none fill-[#021814] rotate-180">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path d="M0,60 C320,110 420,10 720,70 C1020,130 1120,20 1440,80 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </div>

      {/* Page Content */}
      <div className="w-full">{displayedChildren}</div>
    </>
  );
}
