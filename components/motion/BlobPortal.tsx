'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { getReducedMotion, registerGsapPlugins } from '@/lib/motion';

registerGsapPlugins();

export interface BlobPortalProps {
  id?: string;
  origin?: string; // e.g. "75% 50%" (relative coordinates of origin CTA / visual)
  className?: string;
  blobColor?: string; // e.g. "coral" or "amber"
  children: React.ReactNode;
}

export function BlobPortal({
  id = 'blob-portal',
  origin = '75% 50%',
  className = '',
  blobColor = '#22A9A2',
  children,
}: BlobPortalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const blobAuraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = containerRef.current;
    const portalEl = portalRef.current;
    const auraEl = blobAuraRef.current;
    if (!trigger || !portalEl) return;

    const ctx = gsap.context(() => {
      const isReduced = getReducedMotion();

      if (isReduced) {
        // Reduced motion: no pinning, immediate visibility with 150ms opacity fade
        gsap.set(portalEl, {
          clipPath: 'circle(150% at 50% 50%)',
          WebkitClipPath: 'circle(150% at 50% 50%)',
          opacity: 1,
        });
        if (auraEl) {
          gsap.set(auraEl, { display: 'none' });
        }
        return;
      }

      // T2: Scrubbed over scroll entrance
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger,
          start: 'top 85%',
          end: 'top 15%',
          scrub: 1,
        },
      });

      // Initial state: circle(0% at origin)
      gsap.set(portalEl, {
        clipPath: `circle(0% at ${origin})`,
        WebkitClipPath: `circle(0% at ${origin})`,
      });

      // 1. Initial burst: coral/amber blob aura scales up rapidly from origin
      if (auraEl) {
        tl.fromTo(
          auraEl,
          {
            scale: 0,
            opacity: 0.9,
          },
          {
            scale: 2.2,
            opacity: 0.7,
            duration: 0.35,
            ease: 'power2.out',
          },
          0
        );
      }

      // 2. Portal expands: circle(0%) -> circle(150%) smoothly covering viewport
      tl.to(
        portalEl,
        {
          clipPath: `circle(150% at ${origin})`,
          WebkitClipPath: `circle(150% at ${origin})`,
          duration: 1.0,
          ease: 'power2.inOut',
        },
        0.15
      );

      // 3. Fade out aura as the full scene settles
      if (auraEl) {
        tl.to(
          auraEl,
          {
            opacity: 0,
            scale: 3.5,
            duration: 0.4,
            ease: 'power2.out',
          },
          0.6
        );
      }
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [origin]);

  return (
    <div
      ref={containerRef}
      id={id}
      data-transition="T2-BlobPortal"
      className={`relative w-full overflow-hidden ${className}`}
    >
      {/* Decorative Blob Aura expanding ahead of clip-path */}
      <div
        ref={blobAuraRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-20 rounded-full blur-2xl will-change-transform"
        style={{
          width: 'min(380px, 60vw)',
          height: 'min(380px, 60vw)',
          left: origin.split(' ')[0] || '75%',
          top: origin.split(' ')[1] || '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, ${blobColor} 0%, rgba(34,169,162,0.3) 40%, rgba(0,0,0,0) 70%)`,
        }}
      />

      {/* Portal Container revealed via circle clip-path */}
      <div
        ref={portalRef}
        className="relative w-full min-h-screen will-change-[clip-path]"
      >
        {children}
      </div>
    </div>
  );
}