'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface NavTarget {
  title: string;
  href: string;
  description?: string;
}

interface DocsPrevNextProps {
  prev?: NavTarget;
  next?: NavTarget;
}

export function DocsPrevNext({ prev, next }: DocsPrevNextProps) {
  if (!prev && !next) return null;

  return (
    <div className="my-10 pt-6 border-t border-[var(--docs-border)] grid grid-cols-1 sm:grid-cols-2 gap-4">
      {prev ? (
        <Link
          href={prev.href}
          className="group p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] hover:bg-[var(--docs-surface-hover)] hover:border-[var(--docs-accent)] transition-all flex flex-col justify-between"
        >
          <div className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] mb-1">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Previous</span>
          </div>
          <div className="font-semibold text-sm text-[var(--docs-text)] group-hover:text-[var(--docs-accent)] transition-colors">
            {prev.title}
          </div>
          {prev.description && (
            <p className="text-xs text-[var(--docs-text-secondary)] line-clamp-1 mt-1 font-normal">
              {prev.description}
            </p>
          )}
        </Link>
      ) : <div />}

      {next && (
        <Link
          href={next.href}
          className="group p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] hover:bg-[var(--docs-surface-hover)] hover:border-[var(--docs-accent)] transition-all flex flex-col justify-between sm:text-right"
        >
          <div className="flex items-center sm:justify-end gap-1.5 text-xs text-[var(--docs-text-tertiary)] mb-1">
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="font-semibold text-sm text-[var(--docs-text)] group-hover:text-[var(--docs-accent)] transition-colors">
            {next.title}
          </div>
          {next.description && (
            <p className="text-xs text-[var(--docs-text-secondary)] line-clamp-1 mt-1 font-normal">
              {next.description}
            </p>
          )}
        </Link>
      )}
    </div>
  );
}
