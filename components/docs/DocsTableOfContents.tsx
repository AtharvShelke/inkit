'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AlignLeft, ArrowUp, Copy, Check, HelpCircle } from 'lucide-react';
import Link from 'next/link';

interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export function DocsTableOfContents() {
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const pathname = usePathname();

  // Scan headings from the main content (read-only, never mutate DOM nodes)
  useEffect(() => {
    const scanHeadings = () => {
      const contentEl = document.getElementById('docs-content');
      if (!contentEl) return;

      const elements = contentEl.querySelectorAll('h2, h3');
      const items: TocHeading[] = [];
      const usedIds = new Set<string>();

      elements.forEach((el, index) => {
        const text = el.textContent?.trim() || '';
        if (!text) return;

        // Use existing ID if present, otherwise compute a slug for state tracking without mutating the DOM
        const baseId =
          el.id ||
          text
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') ||
          `heading-${index}`;

        let id = baseId;
        let suffix = 1;
        while (usedIds.has(id)) {
          id = `${baseId}-${suffix}`;
          suffix += 1;
        }
        usedIds.add(id);

        items.push({
          id,
          text,
          level: el.tagName === 'H2' ? 2 : 3,
        });
      });

      setHeadings(items);
      if (items.length > 0) {
        setActiveId(items[0].id);
      }
    };

    scanHeadings();
    const timer = setTimeout(scanHeadings, 150);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Track active heading on scroll via IntersectionObserver
  useEffect(() => {
    if (headings.length === 0) return;

    const contentEl = document.getElementById('docs-content');
    if (!contentEl) return;

    const elements = Array.from(contentEl.querySelectorAll('h2, h3'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetEl = entry.target as HTMLElement;
            const targetText = targetEl.textContent?.trim() || '';
            const matched = headings.find(
              (h) => (targetEl.id && h.id === targetEl.id) || h.text === targetText
            );
            if (matched) {
              setActiveId(matched.id);
            }
          }
        });
      },
      { rootMargin: '-80px 0% -60% 0%', threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [headings]);

  const scrollToHeading = (id: string, text: string) => {
    // 1. Try finding by ID
    let el = document.getElementById(id);

    // 2. Fallback: find by matching text inside docs-content without mutating DOM
    if (!el) {
      const contentEl = document.getElementById('docs-content');
      if (contentEl) {
        const allHeadings = Array.from(contentEl.querySelectorAll('h2, h3'));
        el = (allHeadings.find((h) => h.textContent?.trim() === text) as HTMLElement) || null;
      }
    }

    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
      setActiveId(id);
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', `#${id}`);
      }
    }
  };

  const copyPageUrl = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (headings.length === 0) return null;

  return (
    <aside
      suppressHydrationWarning
      className="hidden xl:block w-64 shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto ink-docs-scrollbar py-6 px-4"
    >
      <div className="space-y-6">
        {/* TOC Header */}
        <div className="flex items-center gap-2 text-xs font-bold text-[var(--docs-text)] uppercase tracking-wider">
          <AlignLeft className="w-3.5 h-3.5 text-[var(--docs-accent)]" />
          <span>On This Page</span>
        </div>

        {/* Headings List */}
        <nav className="space-y-1 text-xs">
          {headings.map((h) => {
            const isActive = activeId === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => scrollToHeading(h.id, h.text)}
                className={`w-full text-left transition-colors block py-1 border-l-2 ${
                  h.level === 3 ? 'pl-4 text-[11px]' : 'pl-2.5 font-medium'
                } ${
                  isActive
                    ? 'border-[var(--docs-accent)] text-[var(--docs-accent)] font-semibold'
                    : 'border-transparent text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] hover:border-[var(--docs-border)]'
                }`}
              >
                <span className="truncate block">{h.text}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick Utility Links */}
        <div className="pt-4 border-t border-[var(--docs-border-subtle)] space-y-2 text-xs">
          <button
            type="button"
            onClick={copyPageUrl}
            className="flex items-center gap-2 text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] transition-colors cursor-pointer w-full text-left"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-teal-500" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[var(--docs-text-tertiary)]" />
            )}
            <span>{copied ? 'Link Copied!' : 'Copy Topic URL'}</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] transition-colors cursor-pointer w-full text-left"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[var(--docs-text-tertiary)]" />
            <span>Scroll to Top</span>
          </button>

          <Link
            href="/contact-us"
            className="flex items-center gap-2 text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[var(--docs-text-tertiary)]" />
            <span>Talk to an Architect</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
