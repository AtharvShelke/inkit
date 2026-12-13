'use client';

import React from 'react';

export interface AtmosphericBackgroundProps {
  variant?: 'default' | 'dense' | 'minimal' | 'subtle' | 'glow-left' | 'glow-right' | 'glow-center';
  grid?: boolean;
  intensity?: 'subtle' | 'medium' | 'deep';
  theme?: 'light' | 'dark';
  className?: string;
  children?: React.ReactNode;
}

export function AtmosphericBackground({
  variant = 'default',
  grid = true,
  intensity = 'subtle',
  theme = 'light',
  className = '',
  children,
}: AtmosphericBackgroundProps) {
  if (theme === 'light') {
    const lightGlow = {
      default:
        'radial-gradient(120% 90% at 25% 15%, rgba(34, 169, 162, 0.08) 0%, transparent 65%), radial-gradient(100% 80% at 85% 10%, rgba(56, 189, 248, 0.06) 0%, transparent 60%)',
      dense:
        'radial-gradient(100% 80% at 50% 15%, rgba(34, 169, 162, 0.10) 0%, transparent 70%), radial-gradient(90% 70% at 15% 85%, rgba(34, 169, 162, 0.07) 0%, transparent 60%)',
      minimal:
        'radial-gradient(110% 70% at 50% 15%, rgba(34, 169, 162, 0.06) 0%, transparent 70%)',
      subtle:
        'radial-gradient(110% 70% at 50% 15%, rgba(34, 169, 162, 0.07) 0%, transparent 70%)',
      'glow-left':
        'radial-gradient(100% 80% at 20% 25%, rgba(34, 169, 162, 0.09) 0%, transparent 70%)',
      'glow-right':
        'radial-gradient(100% 80% at 80% 25%, rgba(34, 169, 162, 0.08) 0%, rgba(56, 189, 248, 0.05) 45%, transparent 70%)',
      'glow-center':
        'radial-gradient(90% 80% at 50% 20%, rgba(34, 169, 162, 0.09) 0%, transparent 75%)',
    }[variant];

    return (
      <div
        className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
        aria-hidden="true"
      >
        {/* Warm off-white canvas */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: '#fcfbf9',
            backgroundImage:
              'radial-gradient(140% 100% at 50% 0%, #ffffff 0%, #fcfbf9 55%, #f7f6f2 100%)',
          }}
        />
        <div className="absolute inset-0" style={{ background: lightGlow }} />
        {grid && (
          <div className="absolute inset-0 opacity-[0.35] bg-architectural-grid" />
        )}
        {children}
      </div>
    );
  }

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

      {/* Distant, low-opacity nebula formations (peripheral, never obscuring text or logo) */}
      <div
        className="absolute inset-0 opacity-[0.16] motion-safe:animate-[cosmicDrift_48s_ease-in-out_infinite_alternate]"
        style={{
          backgroundImage: [
            'radial-gradient(48% 36% at 86% 24%, rgba(34, 169, 162, 0.22) 0%, rgba(10, 42, 34, 0.08) 48%, transparent 78%)',
            'radial-gradient(52% 40% at 14% 78%, rgba(28, 90, 73, 0.18) 0%, rgba(5, 11, 23, 0.06) 52%, transparent 80%)',
            'radial-gradient(38% 30% at 64% 68%, rgba(56, 189, 248, 0.10) 0%, transparent 72%)',
          ].join(', '),
        }}
      />

      {/* Fine distant stardust particles (2 depth planes, ultra-subtle parallax drift) */}
      <svg className="absolute inset-0 w-full h-full opacity-55 motion-safe:animate-[stardustDrift_60s_linear_infinite]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="distant-stardust-far" width="240" height="240" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="42" r="0.6" fill="rgba(220, 232, 240, 0.28)" />
            <circle cx="96" cy="18" r="0.5" fill="rgba(220, 232, 240, 0.20)" />
            <circle cx="174" cy="68" r="0.7" fill="rgba(101, 220, 208, 0.24)" />
            <circle cx="218" cy="132" r="0.5" fill="rgba(220, 232, 240, 0.22)" />
            <circle cx="62" cy="148" r="0.65" fill="rgba(220, 232, 240, 0.25)" />
            <circle cx="142" cy="196" r="0.55" fill="rgba(220, 232, 240, 0.18)" />
            <circle cx="204" cy="214" r="0.7" fill="rgba(101, 220, 208, 0.22)" />
          </pattern>
          <pattern id="distant-stardust-mid" width="380" height="380" patternUnits="userSpaceOnUse">
            <circle cx="48" cy="92" r="0.95" fill="rgba(220, 232, 240, 0.34)" />
            <circle cx="188" cy="44" r="0.85" fill="rgba(101, 220, 208, 0.28)" />
            <circle cx="312" cy="128" r="1.0" fill="rgba(220, 232, 240, 0.30)" />
            <circle cx="116" cy="256" r="0.9" fill="rgba(220, 232, 240, 0.26)" />
            <circle cx="274" cy="318" r="0.95" fill="rgba(101, 220, 208, 0.24)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#distant-stardust-far)" />
        <rect width="100%" height="100%" fill="url(#distant-stardust-mid)" />
      </svg>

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
