'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';
import { TransitionStage } from './TransitionContext';

interface TransitionOverlayProps {
  stage: TransitionStage;
  onPeakCoverage: () => void;
  onTransitionSettled: () => void;
}

export function TransitionOverlay({
  stage,
  onPeakCoverage,
  onTransitionSettled,
}: TransitionOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const orbitalRingsRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const [progressNum, setProgressNum] = useState(0);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
    };
  }, []);

  // Handle stage transitions: identical aesthetic to the Cinematic Intro (§Phase 4)
  useEffect(() => {
    const overlay = overlayRef.current;
    const curtain = curtainRef.current;
    if (!overlay || !curtain) return;

    if (stage === 'covering') {
      activeTimelineRef.current?.kill();

      // Ensure overlay is visible & resets
      gsap.set(overlay, { display: 'block' });
      gsap.set(curtain, {
        opacity: 0,
        clipPath: 'circle(150% at 50% 50%)',
        force3D: true,
      });

      if (glowRef.current) gsap.set(glowRef.current, { opacity: 0, scale: 0.8 });
      if (markRef.current) gsap.set(markRef.current, { opacity: 0, scale: 0.9, y: 8 });
      if (orbitalRingsRef.current) gsap.set(orbitalRingsRef.current, { opacity: 0, scale: 0.9 });
      if (brandRef.current) gsap.set(brandRef.current, { opacity: 0, y: 10, filter: 'blur(6px)' });

      const ridges = overlay.querySelectorAll<SVGPathElement>('.intro-transition-ridge');
      gsap.set(ridges, { fill: '#22A9A2', opacity: 0.4 });

      const tl = gsap.timeline({
        defaults: { force3D: true },
      });
      activeTimelineRef.current = tl;

      // 1. Deep black curtain fade-in
      tl.to(curtain, {
        opacity: 1,
        duration: 0.22,
        ease: 'power2.out',
      }, 0);

      // 2. Volumetric radial glow bloom
      if (glowRef.current) {
        tl.to(glowRef.current, {
          opacity: 0.75,
          scale: 1.15,
          duration: 0.26,
          ease: 'power2.out',
        }, 0.04);
      }

      // 3. 16-Ridge fingerprint mark emergence
      if (markRef.current) {
        tl.to(markRef.current, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.24,
          ease: 'power2.out',
        }, 0.05);
      }

      // 4. Staggered ridge ignition along the 16 biometric ridges
      if (ridges.length > 0) {
        tl.to(ridges, {
          fill: '#65DCD0',
          opacity: 1,
          duration: 0.16,
          stagger: {
            each: 0.008,
            from: 'center',
          },
          ease: 'power1.out',
        }, 0.08);

        tl.to(ridges, {
          fill: '#22A9A2',
          duration: 0.14,
          stagger: {
            each: 0.006,
            from: 'center',
          },
          ease: 'power1.inOut',
        }, 0.18);
      }

      // 5. Orbital splines appear & rotate
      if (orbitalRingsRef.current) {
        tl.to(orbitalRingsRef.current, {
          opacity: 0.6,
          scale: 1,
          duration: 0.26,
          ease: 'power2.out',
        }, 0.06);
      }

      // 6. Brand logo & tagline blur-up
      if (brandRef.current) {
        tl.to(brandRef.current, {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.22,
          ease: 'power2.out',
        }, 0.12);
      }

      // Progress counter numeric tween
      const counterProxy = { val: 0 };
      tl.to(counterProxy, {
        val: 100,
        duration: 0.28,
        ease: 'power1.inOut',
        onUpdate: () => {
          setProgressNum(Math.floor(counterProxy.val));
        },
        onComplete: () => {
          onPeakCoverage();
        },
      }, 0);

    } else if (stage === 'revealing') {
      activeTimelineRef.current?.kill();

      const tl = gsap.timeline({
        defaults: { force3D: true },
      });
      activeTimelineRef.current = tl;

      // Mark and brand dissolve with subtle outward scale and upward momentum
      if (markRef.current) {
        tl.to(markRef.current, {
          scale: 1.08,
          y: -10,
          opacity: 0,
          filter: 'blur(8px)',
          duration: 0.26,
          ease: 'power2.in',
        }, 0);
      }

      if (brandRef.current) {
        tl.to(brandRef.current, {
          opacity: 0,
          y: -6,
          filter: 'blur(6px)',
          duration: 0.22,
          ease: 'power2.in',
        }, 0);
      }

      if (orbitalRingsRef.current) {
        tl.to(orbitalRingsRef.current, {
          opacity: 0,
          scale: 1.06,
          duration: 0.22,
          ease: 'power2.in',
        }, 0);
      }

      if (glowRef.current) {
        tl.to(glowRef.current, {
          opacity: 0,
          scale: 0.85,
          duration: 0.24,
          ease: 'power2.in',
        }, 0);
      }

      // Phase 4 Iris Exit: Circular clip-path reveal matching the IntroController
      const clipProxy = { radius: 150 };
      tl.to(clipProxy, {
        radius: 0,
        duration: 0.38,
        ease: 'power3.inOut',
        onUpdate: () => {
          if (curtain) {
            curtain.style.clipPath = `circle(${clipProxy.radius.toFixed(1)}% at 50% 50%)`;
          }
        },
        onComplete: () => {
          gsap.set(overlay, { display: 'none' });
          gsap.set(curtain, { opacity: 0, clipPath: 'circle(150% at 50% 50%)' });
          onTransitionSettled();
        },
      }, 0.05);

    } else if (stage === 'idle' || stage === 'settled') {
      activeTimelineRef.current?.kill();
      gsap.set(overlay, { display: 'none' });
      gsap.set(curtain, { opacity: 0, clipPath: 'circle(150% at 50% 50%)' });
    }
  }, [stage, onPeakCoverage, onTransitionSettled]);

  return (
    <div
      ref={overlayRef}
      id="global-transition-overlay"
      aria-hidden="true"
      className="fixed inset-0 z-[99990] pointer-events-none hidden select-none overflow-hidden"
    >
      {/* Deep Spatial Black Curtain with Circular Iris Transition */}
      <div
        ref={curtainRef}
        className="w-full h-full relative flex flex-col items-center justify-center bg-[#050B17] will-change-[clip-path,opacity]"
        style={{
          backgroundColor: '#050B17',
          clipPath: 'circle(150% at 50% 50%)',
        }}
      >
        {/* Volumetric Radial Glow Backdrop (Matching Intro) */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="absolute w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full pointer-events-none will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(34, 169, 162, 0.32) 0%, rgba(20, 45, 56, 0.18) 45%, transparent 70%)',
            filter: 'blur(32px)',
          }}
        />

        {/* Orbital Ring Geometry (Matching Intro) */}
        <div
          ref={orbitalRingsRef}
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none will-change-transform"
        >
          <svg
            viewBox="0 0 600 600"
            className="w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] opacity-75"
          >
            <ellipse
              cx="300"
              cy="300"
              rx="210"
              ry="75"
              fill="none"
              stroke="rgba(34, 169, 162, 0.45)"
              strokeWidth="1.2"
              strokeDasharray="6 4"
              transform="rotate(-25 300 300)"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="260"
              ry="95"
              fill="none"
              stroke="rgba(56, 189, 248, 0.35)"
              strokeWidth="1"
              strokeDasharray="4 6"
              transform="rotate(35 300 300)"
            />
          </svg>
        </div>

        {/* Biometric Mark & 16 Ridges (Matching Intro) */}
        <div
          ref={markRef}
          className="relative z-10 flex flex-col items-center justify-center will-change-transform"
        >
          <svg
            viewBox="2 0 42 43"
            className="w-20 h-20 sm:w-28 sm:h-28 block relative z-10 drop-shadow-[0_0_24px_rgba(34,169,162,0.55)]"
            shapeRendering="geometricPrecision"
          >
            {FINGERPRINT_RIDGES.map((ridge) => (
              <path
                key={ridge.id}
                d={ridge.d}
                className="intro-transition-ridge transition-colors duration-200"
                fill="#22A9A2"
                shapeRendering="geometricPrecision"
              />
            ))}
          </svg>
        </div>

        {/* Brand Lockup Identification (Matching Intro) */}
        <div
          ref={brandRef}
          className="relative z-10 mt-6 flex flex-col items-center gap-2 pointer-events-none will-change-transform"
        >
          <Image
            src="/brand/logo-white.svg"
            alt="Ink IT Solutions"
            width={160}
            height={34}
            priority
            unoptimized
            className="h-6 sm:h-7 w-auto object-contain brightness-125"
          />
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans tracking-[0.22em] text-[#65DCD0] uppercase font-medium">
            <span>Enterprise Cloud Precision</span>
            <span className="w-1 h-1 rounded-full bg-[#22A9A2]" />
            <span>Imprint Your Future</span>
          </div>
        </div>

        {/* Geist Mono Telemetry Counter (data-numeric) */}
        <div className="mt-4 flex flex-col items-center min-h-[20px] relative z-10">
          <span
            ref={counterRef}
            data-numeric
            className="font-mono text-xs tracking-widest text-[#22A9A2] font-semibold"
          >
            {progressNum}%
          </span>
        </div>
      </div>
    </div>
  );
}
