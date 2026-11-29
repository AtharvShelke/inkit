import React from 'react';
import { Eyebrow } from '@/components/brand/Eyebrow';

export function SectionHeader({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  action,
  className = '',
}: {
  eyebrow: string;
  eyebrowIcon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/[0.08] pb-4 ${className}`}
    >
      <div className="space-y-1.5 max-w-2xl">
        <Eyebrow variant="dark" icon={eyebrowIcon}>
          {eyebrow}
        </Eyebrow>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
