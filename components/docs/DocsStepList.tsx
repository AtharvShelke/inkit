'use client';

import React from 'react';

export interface StepItem {
  number: number | string;
  title: string;
  description: string;
  codeSnippet?: {
    code: string;
    language?: string;
  };
  note?: string;
}

interface DocsStepListProps {
  steps: StepItem[];
}

export function DocsStepList({ steps }: DocsStepListProps) {
  return (
    <div className="my-6 space-y-6">
      {steps.map((step) => (
        <div
          key={step.number}
          className="relative pl-10 sm:pl-12 group"
        >
          {/* Step Number Badge */}
          <div className="absolute left-0 top-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--docs-accent)] text-white flex items-center justify-center font-bold text-xs sm:text-sm font-mono shadow-sm">
            {step.number}
          </div>

          {/* Vertical Connecting Line */}
          <div className="absolute left-3.5 sm:left-4 top-8 sm:top-9 bottom-[-24px] w-0.5 bg-[var(--docs-border)] group-last:hidden" />

          {/* Step Body */}
          <div className="space-y-2">
            <h4 className="text-sm sm:text-base font-bold text-[var(--docs-text)] tracking-tight">
              {step.title}
            </h4>

            <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
              {step.description}
            </p>

            {step.codeSnippet && (
              <div className="mt-2 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-code-bg)] text-[var(--docs-code-text)] p-3 text-xs font-mono overflow-x-auto ink-docs-scrollbar">
                <code>{step.codeSnippet.code}</code>
              </div>
            )}

            {step.note && (
              <div className="mt-2 text-xs text-[var(--docs-text-tertiary)] italic bg-[var(--docs-bg-secondary)] p-2.5 rounded-lg border border-[var(--docs-border-subtle)]">
                💡 {step.note}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
