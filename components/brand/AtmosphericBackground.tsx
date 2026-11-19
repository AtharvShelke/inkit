'use client';

import React from 'react';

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
  const glowOpacity = intensity === 'deep' ? 'opacity-40' : intensity === 'medium' ? 'opacity-30' : 'opacity-20';

  const glowStyles = {
    default: 'radial-gradient(120% 90% at 30% 50%, rgba(6, 60, 67, 0.22) 0%, rgba(9, 20, 38, 0.10) 45%, transparent 75%), radial-gradient(100% 80% at 85% 18%, rgba(40, 32, 75, 0.14) 0%, transparent 70%)',
    dense: 'radial-gradient(100% 80% at 50% 30%, rgba(18, 184, 173, 0.18) 0%, rgba(8, 20, 38, 0.12) 50%, transparent 80%), radial-gradient(90% 70% at 15% 85%, rgba(6, 60, 67, 0.20) 0%, transparent 65%)',
    minimal: 'radial-gradient(110% 70% at 50% 50%, rgba(6, 60, 67, 0.14) 0%, transparent 75%)',
    subtle: 'radial-gradient(110% 70% at 50% 50%, rgba(6, 60, 67, 0.14) 0%, transparent 75%)',
    'glow-left': 'radial-gradient(100% 80% at 20% 40%, rgba(34, 169, 162, 0.22) 0%, rgba(8, 20, 38, 0.10) 50%, transparent 75%)',
    'glow-right': 'radial-gradient(100% 80% at 80% 45%, rgba(34, 169, 162, 0.20) 0%, rgba(40, 32, 75, 0.12) 45%, transparent 75%)',
    'glow-center': 'radial-gradient(90% 80% at 50% 50%, rgba(34, 169, 162, 0.22) 0%, rgba(8, 20, 38, 0.14) 45%, transparent 80%)',
  }[variant];

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* Base spatial ambient gradient floor */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#050B17',
          backgroundImage:
            'radial-gradient(140% 100% at 50% 0%, #091426 0%, #071A28 40%, #050B17 80%, #030710 100%)',
        }}
      />

      {/* Volumetric illumination layer */}
      <div
        className={`absolute inset-0 ${glowOpacity} will-change-transform`}
        style={{ background: glowStyles }}
      />

      {/* Precision Datum Grid */}
      {grid && (
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="spatial-datum-grid" width="160" height="160" patternUnits="userSpaceOnUse">
                <path d="M 160 0 L 0 0 0 160" fill="none" stroke="rgba(255, 255, 255, 0.035)" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="0.8" fill="rgba(34, 169, 162, 0.25)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#spatial-datum-grid)" />
          </svg>
        </div>
      )}

      {/* Delicate film dither to eliminate color banding */}
      <div
        className="absolute inset-0 opacity-15 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      {children}
    </div>
  );
}
