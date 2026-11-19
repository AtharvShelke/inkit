'use client';

import React from 'react';
import { Eyebrow } from './Eyebrow';
import { MaskLines } from '@/components/motion';

export interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  title: string;
  highlight?: string;
  description?: string;
  action?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  highlight,
  description,
  action,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col ${
        isCentered ? 'items-center text-center max-w-3xl mx-auto' : 'md:flex-row md:items-end justify-between'
      } gap-6 mb-10 sm:mb-14 ${className}`}
    >
      <div className={`space-y-3 ${isCentered ? 'text-center' : 'max-w-3xl'}`}>
        {eyebrow && (
          <div className={isCentered ? 'flex justify-center' : ''}>
            <Eyebrow variant="dark" icon={eyebrowIcon}>
              {eyebrow}
            </Eyebrow>
          </div>
        )}

        <MaskLines as="h2" className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#F4F7FA] tracking-tight leading-tight text-balance">
          {title}{' '}
          {highlight && <span className="text-[#22A9A2] font-extrabold">{highlight}</span>}
        </MaskLines>

        {description && (
          <p className="text-sm sm:text-base text-slate-300/80 font-sans leading-relaxed max-w-[62ch]">
            {description}
          </p>
        )}
      </div>

      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
