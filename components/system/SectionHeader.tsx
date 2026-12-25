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
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4 ${className}`}
    >
      <div className="space-y-1.5 max-w-2xl">
        {eyebrow && (
          <Eyebrow variant="light" icon={eyebrowIcon}>
            {eyebrow}
          </Eyebrow>
        )}
        <h2 className="font-display text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-base text-slate-600 leading-relaxed">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
