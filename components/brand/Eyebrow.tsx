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
 * Quiet contextual metadata label (sentence case, no decorative dot or icon noise).
 * Use only when the label adds factual context not already stated by the heading.
 */
export function Eyebrow({
  children,
  className = '',
  textColor,
  variant = 'dark',
  as: Component = 'div',
}: EyebrowProps) {
  const resolvedTextColor =
    textColor || (variant === 'light' ? 'text-[#08766E]' : 'text-[#65DCD0]');

  return (
    <Component
      className={`inline-block text-[13px] font-sans font-medium tracking-normal ${resolvedTextColor} ${className}`}
    >
      {children}
    </Component>
  );
}
