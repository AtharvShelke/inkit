'use client';

import React from 'react';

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
      style={style}
      className={`relative rounded-2xl lg:rounded-3xl bg-[#0B1928]/80 backdrop-blur-xl border border-white/[0.08] text-white p-6 sm:p-8 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 overflow-hidden ${
        interactive
          ? 'hover:border-[#22A9A2]/40 hover:shadow-[0_16px_44px_-10px_rgba(0,0,0,0.6),0_0_24px_rgba(34,169,162,0.12)] hover:-translate-y-1'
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
