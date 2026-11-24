'use client';

import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export interface CodeTab {
  label: string;
  code: string;
  language?: string;
}

interface DocsCodeBlockProps {
  title?: string;
  tabs?: CodeTab[];
  code?: string;
  language?: string;
  showLineNumbers?: boolean;
}

export function DocsCodeBlock({
  title,
  tabs,
  code = '',
  language = 'bash',
  showLineNumbers = false,
}: DocsCodeBlockProps) {
  const activeTabs: CodeTab[] = tabs || [{ label: language, code, language }];
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentCode = activeTabs[activeTabIdx]?.code || '';
  const currentLang = activeTabs[activeTabIdx]?.language || 'text';

  const handleCopy = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const lines = currentCode.trim().split('\n');

  return (
    <div className="my-5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-code-bg)] text-[var(--docs-code-text)] overflow-hidden shadow-sm">
      {/* Header bar */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-white/[0.03]">
        <div className="flex items-center gap-2">
          {/* macOS window dots */}
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>

          {title && (
            <span className="text-xs font-mono text-slate-300 font-medium">
              {title}
            </span>
          )}

          {/* Tab Selector if multiple tabs */}
          {activeTabs.length > 1 && (
            <div className="flex items-center gap-1">
              {activeTabs.map((tab, idx) => (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActiveTabIdx(idx)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                    activeTabIdx === idx
                      ? 'bg-white/15 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Language tag & Copy button */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase text-slate-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
            {currentLang}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
            aria-label="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-teal-400" />
                <span className="text-[11px] text-teal-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="text-[11px]">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-4 overflow-x-auto ink-docs-scrollbar text-xs sm:text-[13px] font-mono leading-relaxed">
        <pre className="flex">
          {showLineNumbers && (
            <div className="select-none text-slate-500 pr-4 text-right border-r border-white/10 mr-4 font-mono">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
          )}
          <code className="text-slate-200 flex-1">{currentCode}</code>
        </pre>
      </div>
    </div>
  );
}
