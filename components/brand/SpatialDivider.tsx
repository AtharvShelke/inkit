'use client';

import React from 'react';

export interface SpatialDividerProps {
  glow?: boolean;
  className?: string;
  variant?: 'line' | 'gradient' | 'beam';
}

export function SpatialDivider({
  glow = true,
  className = '',
  variant = 'line',
}: SpatialDividerProps) {
  if (variant === 'gradient') {
    return (
      <div
        className={`w-full h-24 sm:h-32 pointer-events-none select-none relative overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#081426]/40 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-px pointer-events-none select-none overflow-hidden my-4 sm:my-6 ${className}`}
      aria-hidden="true"
    >
      {/* 1px Razor Hairline Divider with Hero Horizon Gradients */}
      <div
        className="w-full h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(40, 198, 192, 0.08) 15%, rgba(66, 217, 204, 0.35) 45%, #ffffff 50%, rgba(66, 217, 204, 0.35) 55%, rgba(40, 198, 192, 0.08) 85%, transparent 100%)',
        }}
      />
      {/* Soft optical bloom */}
      {glow && (
        <div
          className="absolute inset-x-0 -top-2 h-5 opacity-40 blur-xs"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(34, 169, 162, 0.15) 30%, rgba(34, 169, 162, 0.35) 50%, rgba(34, 169, 162, 0.15) 70%, transparent 100%)',
          }}
        />
      )}
    </div>
  );
}
