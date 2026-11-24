'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Bot, Database, ArrowRight, CornerDownLeft } from 'lucide-react';
import { DOCS_SEARCH_INDEX, SearchDocEntry } from '@/data/docsNavigation';

// Global trigger event dispatcher
export function openDocsSearch() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('inkit-open-docs-search'));
  }
}

export function DocsSearchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Listen for global event & keyboard shortcut (⌘K / Ctrl+K)
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setQuery('');
      setSelectedIndex(0);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery('');
        setSelectedIndex(0);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('inkit-open-docs-search', handleOpen);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('inkit-open-docs-search', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Filter items
  const filteredResults: SearchDocEntry[] = query.trim()
    ? DOCS_SEARCH_INDEX.filter((item) => {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q) ||
          item.keywords.some((k) => k.toLowerCase().includes(q))
        );
      })
    : DOCS_SEARCH_INDEX.slice(0, 6);

  // Keyboard navigation within list
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredResults.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % Math.max(1, filteredResults.length));
    } else if (e.key === 'Enter' && filteredResults[selectedIndex]) {
      e.preventDefault();
      const target = filteredResults[selectedIndex].href;
      setIsOpen(false);
      router.push(target);
    }
  };

  const handleSelect = (href: string) => {
    setIsOpen(false);
    router.push(href);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl rounded-2xl border border-[var(--docs-border)] bg-[var(--docs-surface)] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 text-[var(--docs-text)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--docs-border)] bg-[var(--docs-bg)]">
          <Search className="w-5 h-5 text-[var(--docs-accent)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search documentation, APIs, workflows..."
            className="w-full bg-transparent text-sm text-[var(--docs-text)] placeholder-[var(--docs-text-tertiary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[var(--docs-text-tertiary)] hover:text-[var(--docs-text)] p-1 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="text-[11px] font-mono px-1.5 py-0.5 rounded border border-[var(--docs-border)] text-[var(--docs-text-tertiary)]"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1 ink-docs-scrollbar">
          {filteredResults.length > 0 ? (
            filteredResults.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item.href)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-start gap-3 p-2.5 rounded-xl text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--docs-accent-subtle)] border border-[var(--docs-accent-border)] text-[var(--docs-text)]'
                      : 'hover:bg-[var(--docs-surface-hover)] text-[var(--docs-text-secondary)]'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {item.productId === 'chatink' ? (
                      <Bot className="w-4 h-4 text-[var(--docs-accent)]" />
                    ) : item.productId === 'sapblox' ? (
                      <Database className="w-4 h-4 text-[var(--docs-accent)]" />
                    ) : (
                      <Search className="w-4 h-4 text-[var(--docs-accent)]" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--docs-text)] truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-[var(--docs-text-tertiary)] font-mono">
                        {item.section}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--docs-text-secondary)] line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  </div>

                  {isSelected && (
                    <CornerDownLeft className="w-3.5 h-3.5 text-[var(--docs-accent)] shrink-0 mt-1" />
                  )}
                </div>
              );
            })
          ) : (
            <div className="py-8 text-center text-xs text-[var(--docs-text-tertiary)] space-y-1">
              <p>No documentation found matching &ldquo;{query}&rdquo;</p>
              <p className="text-[11px]">Try searching for &quot;BTP&quot;, &quot;API&quot;, &quot;SuccessFactors&quot;, or &quot;Ledger&quot;.</p>
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className="px-4 py-2 border-t border-[var(--docs-border)] bg-[var(--docs-bg-secondary)] flex items-center justify-between text-[11px] text-[var(--docs-text-tertiary)]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span>INKIT Official Documentation</span>
        </div>
      </div>
    </div>
  );
}
