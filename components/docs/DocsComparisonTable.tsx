'use client';

import React from 'react';
import { Check, X } from 'lucide-react';

export interface ComparisonRow {
  feature: string;
  traditional: string | boolean;
  inkit: string | boolean;
  highlight?: boolean;
}

interface DocsComparisonTableProps {
  title?: string;
  traditionalHeader?: string;
  inkitHeader?: string;
  rows: ComparisonRow[];
}

export function DocsComparisonTable({
  title,
  traditionalHeader = 'Traditional Manual Process',
  inkitHeader = 'INKIT Cloud Architecture',
  rows,
}: DocsComparisonTableProps) {
  const renderValue = (val: string | boolean, isPrimary: boolean) => {
    if (typeof val === 'boolean') {
      return val ? (
        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
          isPrimary 
            ? 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20' 
            : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
        }`}>
          <Check className="w-3.5 h-3.5" />
          <span>Supported</span>
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-red-500/10 text-red-600 dark:text-red-400">
          <X className="w-3.5 h-3.5" />
          <span>Unsupported</span>
        </span>
      );
    }
    return <span className="text-xs sm:text-[13px]">{val}</span>;
  };

  return (
    <div className="my-6 rounded-xl border border-[var(--docs-border)] overflow-hidden shadow-sm bg-[var(--docs-surface)]">
      {title && (
        <div className="px-4 py-3 border-b border-[var(--docs-border)] bg-[var(--docs-bg-secondary)] text-xs font-bold text-[var(--docs-text)] uppercase tracking-wider">
          {title}
        </div>
      )}

      <div className="overflow-x-auto ink-docs-scrollbar">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[var(--docs-border)] bg-[var(--docs-bg-secondary)] text-[var(--docs-text)]">
              <th className="py-3 px-4 font-bold text-xs uppercase tracking-wider w-2/5">
                Capability / Standard
              </th>
              <th className="py-3 px-4 font-semibold text-xs text-[var(--docs-text-secondary)] w-[30%]">
                {traditionalHeader}
              </th>
              <th className="py-3 px-4 font-bold text-xs text-[var(--docs-accent)] w-[30%] bg-[var(--docs-accent-subtle)]">
                {inkitHeader}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--docs-border)] text-[var(--docs-text-secondary)]">
            {rows.map((row, idx) => (
              <tr
                key={idx}
                className={`hover:bg-[var(--docs-surface-hover)] transition-colors ${
                  row.highlight ? 'bg-[var(--docs-accent-subtle)]/30 font-medium' : ''
                }`}
              >
                <td className="py-3 px-4 font-medium text-[var(--docs-text)]">
                  {row.feature}
                </td>
                <td className="py-3 px-4">
                  {renderValue(row.traditional, false)}
                </td>
                <td className="py-3 px-4 font-medium text-[var(--docs-text)] bg-[var(--docs-accent-subtle)]/40">
                  {renderValue(row.inkit, true)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
