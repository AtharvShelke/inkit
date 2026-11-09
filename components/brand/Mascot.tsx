'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';

export type MascotState = 'idle' | 'wave' | 'juggle' | 'think' | 'celebrate' | 'present';

export interface MascotProps {
  state?: MascotState;
  size?: number;
  lookAtPointer?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Mascot({
  state = 'idle',
  size = 180,
  lookAtPointer = true,
  className = '',
  style = {},
}: MascotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mascotBodyRef = useRef<SVGGElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const eyelidsRef = useRef<SVGGElement>(null);
  const rightArmRef = useRef<SVGGElement>(null);
  const leftArmRef = useRef<SVGGElement>(null);
  const juggleOrbsRef = useRef<SVGGElement>(null);

  // 1. Pointer Tracking (<= 8px) with gsap.quickTo
  useGSAP(
    () => {
      if (!lookAtPointer || getReducedMotion() || !pupilsRef.current || !containerRef.current) return;

      // Disable on touch devices
      const isTouch = window.matchMedia('(hover: none)').matches || 'ontouchstart' in window;
      if (isTouch) return;

      const xTo = gsap.quickTo(pupilsRef.current, 'x', { duration: 0.25, ease: 'power2.out' });
      const yTo = gsap.quickTo(pupilsRef.current, 'y', { duration: 0.25, ease: 'power2.out' });

      const handlePointerMove = (e: PointerEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height * 0.4;

        const deltaX = (e.clientX - centerX) / (window.innerWidth * 0.4);
        const deltaY = (e.clientY - centerY) / (window.innerHeight * 0.4);

        // Clamped strictly to <= 8px
        const clampX = Math.max(-8, Math.min(8, deltaX * 8));
        const clampY = Math.max(-8, Math.min(8, dy(deltaY) * 8));

        xTo(clampX);
        yTo(clampY);
      };

      function dy(val: number) {
        return Math.max(-1, Math.min(1, val));
      }

      window.addEventListener('pointermove', handlePointerMove);
      return () => window.removeEventListener('pointermove', handlePointerMove);
    },
    { scope: containerRef, dependencies: [lookAtPointer] }
  );

  // 2. GSAP-Driven State Machine (idle, wave, celebrate, think, present, juggle)
  useGSAP(
    () => {
      if (getReducedMotion() || !containerRef.current) return;

      // Clean kill previous tweens on these elements
      gsap.killTweensOf([
        mascotBodyRef.current,
        rightArmRef.current,
        leftArmRef.current,
        eyelidsRef.current,
        juggleOrbsRef.current,
      ]);

      // Base idle bobbing (2 looping animations max constraint)
      const bodyTween = gsap.to(mascotBodyRef.current, {
        y: -4,
        duration: 2.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Eyelid blink cycle every ~3.6s
      const blinkTl = gsap.timeline({ repeat: -1, repeatDelay: 3.4 });
      blinkTl
        .to(eyelidsRef.current, { scaleY: 0.1, duration: 0.1, transformOrigin: 'center center' })
        .to(eyelidsRef.current, { scaleY: 1, duration: 0.12, transformOrigin: 'center center' });

      // State-specific arm and gesture choreography
      if (state === 'wave') {
        if (rightArmRef.current) {
          gsap.fromTo(
            rightArmRef.current,
            { rotation: -12, transformOrigin: '150px 105px' },
            {
              rotation: 18,
              duration: 0.65,
              ease: 'power1.inOut',
              yoyo: true,
              repeat: -1,
            }
          );
        }
      } else if (state === 'celebrate') {
        if (rightArmRef.current && leftArmRef.current) {
          gsap.to(rightArmRef.current, { rotation: 35, transformOrigin: '150px 105px', duration: 0.4 });
          gsap.to(leftArmRef.current, { rotation: -35, transformOrigin: '50px 105px', duration: 0.4 });
        }
        gsap.to(mascotBodyRef.current, {
          y: -14,
          duration: 0.5,
          ease: 'power2.out',
          yoyo: true,
          repeat: -1,
        });
      } else if (state === 'think') {
        if (rightArmRef.current) {
          gsap.to(rightArmRef.current, { rotation: -30, transformOrigin: '150px 105px', duration: 0.5 });
        }
        if (pupilsRef.current) {
          gsap.to(pupilsRef.current, { y: -5, duration: 0.4 });
        }
      } else if (state === 'present') {
        if (rightArmRef.current) {
          gsap.to(rightArmRef.current, { 
            rotation: 28, 
            transformOrigin: '150px 105px', 
            duration: 0.8,
            ease: 'back.out(1.5)' 
          });
        }
        if (leftArmRef.current) {
          gsap.to(leftArmRef.current, { 
            rotation: -10, 
            transformOrigin: '50px 105px', 
            duration: 0.8 
          });
        }
      } else if (state === 'juggle') {
        if (rightArmRef.current && leftArmRef.current) {
          gsap.to(rightArmRef.current, {
            rotation: 24,
            duration: 0.45,
            yoyo: true,
            repeat: -1,
            transformOrigin: '150px 105px',
            ease: 'sine.inOut'
          });
          gsap.to(leftArmRef.current, {
            rotation: -24,
            duration: 0.45,
            delay: 0.22,
            yoyo: true,
            repeat: -1,
            transformOrigin: '50px 105px',
            ease: 'sine.inOut'
          });
        }
        if (juggleOrbsRef.current) {
          const orbs = juggleOrbsRef.current.children;
          Array.from(orbs).forEach((orb, i) => {
            gsap.to(orb, {
              y: -18,
              x: (i - 1) * 6,
              duration: 0.6,
              delay: i * 0.18,
              yoyo: true,
              repeat: -1,
              ease: 'power1.inOut'
            });
          });
        }
      }

      return () => {
        bodyTween.kill();
        blinkTl.kill();
      };
    },
    { scope: containerRef, dependencies: [state] }
  );

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center select-none will-change-transform ${className}`}
      style={{
        width: size,
        height: size,
        ...style,
      }}
      aria-label={`Inky Brand Mascot (${state})`}
      role="img"
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        <defs>
          {/* Inky Fingerprint Shield Gradients */}
          <linearGradient id="inkyBodyGrad" x1="100" y1="20" x2="100" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="45%" stopColor="#00a397" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>

          <linearGradient id="inkyRibbonGrad" x1="50" y1="50" x2="150" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <linearGradient id="inkyBellyGrad" x1="100" y1="90" x2="100" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f0fdf4" stopOpacity="0.75" />
          </linearGradient>

          {/* Soft contact shadow */}
          <radialGradient id="mascotContactShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#0f172a" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Contact shadow on platform */}
        <ellipse cx="100" cy="186" rx="46" ry="8" fill="url(#mascotContactShadow)" />

        {/* Juggling Orbs (Active only during juggle state) */}
        {state === 'juggle' && (
          <g ref={juggleOrbsRef} className="will-change-transform">
            <circle cx="68" cy="46" r="7.5" fill="#ff6f59" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="100" cy="32" r="8" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="132" cy="46" r="7.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
          </g>
        )}

        {/* Body Group (subtle idle bob) */}
        <g ref={mascotBodyRef} className="will-change-transform">
          {/* Left Arm / Hand */}
          <g ref={leftArmRef} className="will-change-transform">
            <path
              d="M54 105 C42 110, 36 122, 42 132 C46 138, 54 136, 58 126 Z"
              fill="#0f766e"
            />
          </g>

          {/* Main Shield / Torso Body */}
          <path
            d="M100 32 C134 32, 160 56, 156 98 C152 142, 126 176, 100 182 C74 176, 48 142, 44 98 C40 56, 66 32, 100 32 Z"
            fill="url(#inkyBodyGrad)"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeOpacity="0.8"
          />

          {/* Fingerprint decorative ribbon curve (signature Inky motif) */}
          <path
            d="M100 48 C120 48, 140 64, 138 98 C136 128, 118 156, 100 162"
            stroke="url(#inkyRibbonGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />

          {/* Soft Belly Light */}
          <ellipse cx="100" cy="132" rx="32" ry="34" fill="url(#inkyBellyGrad)" />

          {/* Facial Area */}
          {/* Left Eye Sclera */}
          <ellipse cx="82" cy="85" rx="14" ry="16" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />
          {/* Right Eye Sclera */}
          <ellipse cx="118" cy="85" rx="14" ry="16" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />

          {/* Eye Pupils Layer (moves <= 8px with cursor pointer) */}
          <g ref={pupilsRef} className="will-change-transform">
            {/* Left Pupil */}
            <circle cx="84" cy="85" r="7.5" fill="#18181b" />
            <circle cx="86" cy="82.5" r="2.8" fill="#ffffff" />
            {/* Right Pupil */}
            <circle cx="120" cy="85" r="7.5" fill="#18181b" />
            <circle cx="122" cy="82.5" r="2.8" fill="#ffffff" />
          </g>

          {/* Blinking Eyelids Layer */}
          <g ref={eyelidsRef} className="will-change-transform">
            <ellipse cx="82" cy="74" rx="14" ry="6" fill="#0f766e" />
            <ellipse cx="118" cy="74" rx="14" ry="6" fill="#0f766e" />
          </g>

          {/* Friendly Rosy Cheeks */}
          <ellipse cx="68" cy="98" rx="6" ry="4" fill="#ff6f59" fillOpacity="0.45" />
          <ellipse cx="132" cy="98" rx="6" ry="4" fill="#ff6f59" fillOpacity="0.45" />

          {/* Cheerful Mouth */}
          <path
            d="M92 102 Q100 112 108 102"
            stroke="#18181b"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Cute Nose Dot */}
          <circle cx="100" cy="94" r="2.2" fill="#0f766e" />

          {/* Right Arm / Hand */}
          <g ref={rightArmRef} className="will-change-transform">
            <path
              d="M146 102 C158 96, 172 82, 170 70 C168 62, 156 64, 150 74 C144 84, 142 94, 146 102 Z"
              fill="#0f766e"
            />
            {/* Hand Palm details */}
            <circle cx="168" cy="68" r="8" fill="#2dd4bf" stroke="#0f766e" strokeWidth="1.5" />
            <circle cx="164" cy="62" r="3" fill="#2dd4bf" />
            <circle cx="170" cy="60" r="3" fill="#2dd4bf" />
            <circle cx="176" cy="64" r="3" fill="#2dd4bf" />
          </g>
        </g>
      </svg>
    </div>
  );
}

