'use client';

import React from 'react';

export interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  dotColor?: string;
  textColor?: string;
  variant?: 'light' | 'dark' | 'forest';
  icon?: React.ReactNode;
  as?: 'div' | 'span';
}

/**
 * Eyebrow component adhering to design.md §3.2:
 * Geist Sans 600 (font-semibold), 13px (text-[13px]), sentence case, with a small teal dot.
 * Mono is never used for eyebrows.
 */
export function Eyebrow({
  children,
  className = '',
  dotColor,
  textColor,
  variant = 'light',
  icon,
  as: Component = 'div',
}: EyebrowProps) {
  const resolvedTextColor = textColor || (
    variant === 'dark' || variant === 'forest' 
      ? 'text-teal-300' 
      : 'text-teal-800'
  );

  const resolvedDotColor = dotColor || (
    variant === 'dark' || variant === 'forest'
      ? 'bg-teal-400'
      : 'bg-[#00a397]'
  );

  return (
    <Component
      className={`inline-flex items-center gap-2 text-[13px] font-sans font-semibold tracking-wide ${resolvedTextColor} ${className}`}
    >
      <span className={`w-2 h-2 rounded-full shrink-0 ${resolvedDotColor}`} aria-hidden="true" />
      {icon && (
        <span className="shrink-0 flex items-center" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </Component>
  );
}
