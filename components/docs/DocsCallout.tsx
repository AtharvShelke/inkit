'use client';

import React from 'react';
import { Info, Sparkles, AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react';

export type CalloutType = 'note' | 'tip' | 'warning' | 'important';

interface DocsCalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function DocsCallout({
  type = 'note',
  title,
  children,
  className = '',
}: DocsCalloutProps) {
  const configs = {
    note: {
      icon: Info,
      defaultTitle: 'Note',
      borderClass: 'border-l-4 border-l-[#0071E3] dark:border-l-[#38BDF8]',
      bgClass: 'bg-[var(--docs-callout-note-bg)]',
      titleClass: 'text-[#004085] dark:text-[#BAE6FD]',
      textClass: 'text-[#1D1D1F] dark:text-[#E2E8F0]',
      iconColor: 'text-[#0071E3] dark:text-[#38BDF8]',
    },
    tip: {
      icon: Sparkles,
      defaultTitle: 'Tip & Best Practice',
      borderClass: 'border-l-4 border-l-[#16A34A] dark:border-l-[#4ADE80]',
      bgClass: 'bg-[var(--docs-callout-tip-bg)]',
      titleClass: 'text-[#166534] dark:text-[#BBF7D0]',
      textClass: 'text-[#1D1D1F] dark:text-[#E2E8F0]',
      iconColor: 'text-[#16A34A] dark:text-[#4ADE80]',
    },
    warning: {
      icon: AlertTriangle,
      defaultTitle: 'Warning',
      borderClass: 'border-l-4 border-l-[#F59E0B] dark:border-l-[#FBBF24]',
      bgClass: 'bg-[var(--docs-callout-warn-bg)]',
      titleClass: 'text-[#92400E] dark:text-[#FDE68A]',
      textClass: 'text-[#1D1D1F] dark:text-[#E2E8F0]',
      iconColor: 'text-[#F59E0B] dark:text-[#FBBF24]',
    },
    important: {
      icon: AlertCircle,
      defaultTitle: 'Important Security Requirement',
      borderClass: 'border-l-4 border-l-[#EF4444] dark:border-l-[#F87171]',
      bgClass: 'bg-[var(--docs-callout-danger-bg)]',
      titleClass: 'text-[#991B1B] dark:text-[#FECACA]',
      textClass: 'text-[#1D1D1F] dark:text-[#E2E8F0]',
      iconColor: 'text-[#EF4444] dark:text-[#F87171]',
    },
  };

  const config = configs[type];
  const IconComponent = config.icon;

  return (
    <aside
      className={`my-5 p-4 rounded-xl border border-[var(--docs-border)] ${config.borderClass} ${config.bgClass} transition-colors ${className}`}
      role="note"
    >
      <div className="flex items-start gap-3">
        <IconComponent className={`w-4 h-4 shrink-0 mt-0.5 ${config.iconColor}`} />
        <div className="space-y-1 flex-1 text-xs sm:text-sm">
          <div className={`font-semibold ${config.titleClass}`}>
            {title || config.defaultTitle}
          </div>
          <div className={`leading-relaxed text-xs sm:text-[13px] ${config.textClass}`}>
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
