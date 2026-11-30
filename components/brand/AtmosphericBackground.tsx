'use client';

import React, { useEffect, useRef } from 'react';

export interface AtmosphericBackgroundProps {
  variant?: 'default' | 'dense' | 'minimal' | 'subtle' | 'glow-left' | 'glow-right' | 'glow-center';
  grid?: boolean;
  intensity?: 'subtle' | 'medium' | 'deep';
  className?: string;
  children?: React.ReactNode;
}

export function AtmosphericBackground({
  variant = 'default',
  grid = true,
  intensity = 'subtle',
  className = '',
  children,
}: AtmosphericBackgroundProps) {
  const auraRef = useRef<HTMLDivElement>(null);

  // Stripe/Linear-inspired cursor-reactive ambient aura (GPU translate3d only, zero React rerenders)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (isReduced || !isFine) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let curX = targetX;
    let curY = targetY;
    let rafId: number;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${(curX - 340).toFixed(1)}px, ${(curY - 340).toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const glowOpacity = intensity === 'deep' ? 'opacity-40' : intensity === 'medium' ? 'opacity-30' : 'opacity-25';

  const glowStyles = {
    default:
      'radial-gradient(120% 90% at 30% 20%, rgba(34, 169, 162, 0.18) 0%, rgba(5, 11, 23, 0.08) 45%, transparent 75%), radial-gradient(100% 80% at 85% 15%, rgba(56, 189, 248, 0.10) 0%, transparent 70%)',
    dense:
      'radial-gradient(100% 80% at 50% 20%, rgba(34, 169, 162, 0.22) 0%, rgba(5, 11, 23, 0.12) 50%, transparent 80%), radial-gradient(90% 70% at 15% 85%, rgba(34, 169, 162, 0.16) 0%, transparent 65%)',
    minimal:
      'radial-gradient(110% 70% at 50% 20%, rgba(34, 169, 162, 0.12) 0%, transparent 75%)',
    subtle:
      'radial-gradient(110% 70% at 50% 20%, rgba(34, 169, 162, 0.14) 0%, transparent 75%)',
    'glow-left':
      'radial-gradient(100% 80% at 20% 30%, rgba(34, 169, 162, 0.20) 0%, rgba(5, 11, 23, 0.10) 50%, transparent 75%)',
    'glow-right':
      'radial-gradient(100% 80% at 80% 30%, rgba(34, 169, 162, 0.18) 0%, rgba(56, 189, 248, 0.10) 45%, transparent 75%)',
    'glow-center':
      'radial-gradient(90% 80% at 50% 25%, rgba(34, 169, 162, 0.20) 0%, rgba(5, 11, 23, 0.12) 45%, transparent 80%)',
  }[variant];

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* Base pure deep black void floor */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#000000',
          backgroundImage:
            'radial-gradient(140% 100% at 50% 0%, #050B17 0%, #020408 50%, #000000 100%)',
        }}
      />

      {/* Volumetric illumination layer */}
      <div
        className={`absolute inset-0 ${glowOpacity} will-change-transform`}
        style={{ background: glowStyles }}
      />

      {/* Stripe/Linear Soft Diagonal Light Beam */}
      <div
        className="absolute -top-1/4 left-1/4 w-[900px] h-[520px] -rotate-12 opacity-[0.07] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(101, 220, 208, 0.35) 50%, transparent 100%)',
          filter: 'blur(72px)',
        }}
      />

      {/* Cursor-Reactive Ambient Spotlight Aura */}
      <div
        ref={auraRef}
        className="fixed top-0 left-0 w-[680px] h-[680px] rounded-full pointer-events-none opacity-[0.11] will-change-transform hidden md:block"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 169, 162, 0.45) 0%, rgba(56, 189, 248, 0.14) 40%, transparent 70%)',
          filter: 'blur(64px)',
          transform: 'translate3d(20vw, 10vh, 0)',
        }}
      />

      {/* Precision Datum Grid & 5 Hairlines matching Landing Page GridOverlay */}
      {grid && (
        <>
          <div className="absolute inset-0 opacity-15">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="spatial-datum-grid" width="160" height="160" patternUnits="userSpaceOnUse">
                  <path d="M 160 0 L 0 0 0 160" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.5" />
                  <circle cx="0" cy="0" r="0.8" fill="rgba(34, 169, 162, 0.35)" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#spatial-datum-grid)" />
            </svg>
          </div>

          {/* 5 Vertical Architectural Hairlines */}
          <div className="fixed top-0 left-[20px] sm:left-[40px] right-[20px] sm:right-[40px] w-[calc(100%-40px)] sm:w-[calc(100%-80px)] h-screen flex justify-between pointer-events-none z-0 opacity-40">
            <div className="w-[1px] h-full bg-white/[0.05]" />
            <div className="w-[1px] h-full bg-white/[0.04] hidden md:block" />
            <div className="w-[1px] h-full bg-white/[0.05]" />
            <div className="w-[1px] h-full bg-white/[0.04] hidden md:block" />
            <div className="w-[1px] h-full bg-white/[0.05]" />
          </div>
        </>
      )}

      {/* Delicate film dither to eliminate color banding */}
      <div
        className="absolute inset-0 opacity-10 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      {children}
    </div>
  );
}
