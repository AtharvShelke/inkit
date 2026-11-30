'use client';

import React from 'react';
import { handleSpotlightMove } from '@/lib/spotlight';

export interface PremiumCardProps {
  as?: 'div' | 'article' | 'section';
  className?: string;
  glow?: boolean;
  interactive?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function PremiumCard({
  as: Component = 'div',
  className = '',
  glow = false,
  interactive = true,
  children,
  style,
  onClick,
}: PremiumCardProps) {
  return (
    <Component
      onClick={onClick}
      onPointerMove={interactive ? handleSpotlightMove : undefined}
      style={style}
      className={`linear-spotlight relative rounded-2xl lg:rounded-3xl bg-[#081322]/68 backdrop-blur-2xl backdrop-saturate-150 border border-white/[0.10] text-white p-6 sm:p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_16px_40px_-12px_rgba(0,0,0,0.55)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
        interactive
          ? 'hover:bg-[#0B192B]/78 hover:border-[#22A9A2]/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_20px_48px_-12px_rgba(0,0,0,0.65),0_0_24px_rgba(34,169,162,0.14)] hover:-translate-y-0.5'
          : ''
      } ${className}`}
    >
      {/* Top rim highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
      />

      {/* Optional ambient corner glow */}
      {glow && (
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-16 w-36 h-36 rounded-full bg-[#22A9A2]/15 blur-2xl pointer-events-none"
        />
      )}

      {children}
    </Component>
  );
}
