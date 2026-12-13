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
  variant = 'dark',
  icon,
  as: Component = 'div',
}: EyebrowProps) {
  const resolvedTextColor = textColor || (
    variant === 'light' 
      ? 'text-[#00857b]' 
      : 'text-teal-300'
  );

  const resolvedDotColor = dotColor || (
    variant === 'light'
      ? 'bg-[#22A9A2]'
      : 'bg-[#22A9A2]'
  );

  return (
    <Component
      className={`inline-flex items-center gap-2 text-[13px] font-sans font-semibold tracking-wide ${resolvedTextColor} ${className}`}
    >
      <span className={`w-2 h-2 rounded-full shrink-0 ${variant === 'light' ? '' : 'shadow-[0_0_8px_rgba(34,169,162,0.8)]'} ${resolvedDotColor}`} aria-hidden="true" />
      {icon && (
        <span className={`shrink-0 flex items-center ${variant === 'light' ? 'text-[#00857b]' : 'text-teal-300'}`} aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </Component>
  );
}
