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
      className={`relative rounded-xl bg-[#0B1928] border border-white/10 text-white p-6 sm:p-8 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] transition-colors duration-200 overflow-hidden ${
        interactive
          ? 'hover:border-[#22A9A2]/50'
          : ''
      } ${className}`}
    >
      {glow && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-[#22A9A2]/40 pointer-events-none"
        />
      )}

      {children}
    </Component>
  );
}
