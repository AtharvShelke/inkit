'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  Search, 
  Menu, 
  X, 
  ExternalLink, 
  ChevronDown, 
  Bot, 
  Database,
  Layers,
  Sparkles
} from 'lucide-react';
import { DocsThemeToggle, useDocsTheme } from './DocsThemeProvider';
import { openDocsSearch } from './DocsSearchModal';
import { CHATINK_NAV, SAPBLOX_NAV } from '@/data/docsNavigation';

export function DocsHeader({ onToggleSidebar }: { onToggleSidebar?: () => void }) {
  const pathname = usePathname() || '/docs';
  const { theme } = useDocsTheme();
  const isChatInk = pathname.startsWith('/docs/chatink');
  const isSapBlox = pathname.startsWith('/docs/sapblox');
  const [productMenuOpen, setProductMenuOpen] = useState(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClose = () => setProductMenuOpen(false);
    if (productMenuOpen) {
      window.addEventListener('click', handleClose);
      return () => window.removeEventListener('click', handleClose);
    }
  }, [productMenuOpen]);

  // Determine current product label and version
  let currentProductName = 'All Products';
  let currentProductBadge = 'Documentation Hub';
  let currentVersion = 'v2026';

  if (isChatInk) {
    currentProductName = CHATINK_NAV.productName;
    currentProductBadge = CHATINK_NAV.productBadge;
    currentVersion = CHATINK_NAV.version;
  } else if (isSapBlox) {
    currentProductName = SAPBLOX_NAV.productName;
    currentProductBadge = SAPBLOX_NAV.productBadge;
    currentVersion = SAPBLOX_NAV.version;
  }

  return (
    <header className="sticky top-0 z-40 w-full h-14 border-b border-[var(--docs-border)] bg-[var(--docs-header-bg)] backdrop-blur-md transition-colors">
      <div className="max-w-[90rem] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Left: Brand Identity & Product Switcher */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Mobile Sidebar Toggle Button */}
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--docs-border)] text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] bg-[var(--docs-surface)]"
            aria-label="Toggle Navigation Sidebar"
          >
            <Menu className="w-4 h-4" />
          </button>

          {/* INKIT Brand Lockup */}
          <Link
            href="/docs"
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Ink IT Solutions Documentation"
          >
            <Image
              src={theme === 'dark' ? '/brand/logo-white.svg' : '/brand/logo.svg'}
              alt="Ink IT Solutions"
              width={116}
              height={28}
              priority
              unoptimized
              className="h-6 sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.01]"
            />
            <span className="text-xs font-semibold text-[var(--docs-accent)] bg-[var(--docs-accent-subtle)] px-1.5 py-0.5 rounded border border-[var(--docs-accent-border)]">
              Docs
            </span>
          </Link>

          <span className="hidden sm:inline-block w-px h-4 bg-[var(--docs-border)]" />

          {/* Product Switcher Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setProductMenuOpen(!productMenuOpen);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-surface)] hover:bg-[var(--docs-surface-hover)] text-xs font-medium text-[var(--docs-text)] transition-colors cursor-pointer"
              aria-expanded={productMenuOpen}
            >
              {isChatInk ? (
                <Bot className="w-3.5 h-3.5 text-[var(--docs-accent)]" />
              ) : isSapBlox ? (
                <Database className="w-3.5 h-3.5 text-[var(--docs-accent)]" />
              ) : (
                <Layers className="w-3.5 h-3.5 text-[var(--docs-accent)]" />
              )}
              <span className="font-semibold">{currentProductName}</span>
              <span className="hidden md:inline-block text-[10px] text-[var(--docs-text-tertiary)] font-mono">
                {currentVersion}
              </span>
              <ChevronDown className="w-3 h-3 text-[var(--docs-text-tertiary)]" />
            </button>

            {productMenuOpen && (
              <div className="absolute top-full left-0 mt-1.5 w-64 p-1.5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] shadow-lg z-50 animate-in fade-in zoom-in-95">
                <div className="px-2 py-1 text-[11px] font-semibold text-[var(--docs-text-tertiary)] uppercase tracking-wider">
                  Select Product Documentation
                </div>

                <Link
                  href="/docs/chatink"
                  onClick={() => setProductMenuOpen(false)}
                  className={`flex items-start gap-2.5 p-2 rounded-lg text-xs transition-colors ${
                    isChatInk
                      ? 'bg-[var(--docs-accent-subtle)] text-[var(--docs-accent)] font-semibold'
                      : 'text-[var(--docs-text)] hover:bg-[var(--docs-surface-hover)]'
                  }`}
                >
                  <Bot className="w-4 h-4 text-[var(--docs-accent)] shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold">ChatInk</span>
                      <span className="text-[10px] px-1 rounded bg-teal-500/10 text-teal-600 dark:text-teal-400 font-mono">
                        v2.4
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--docs-text-secondary)] font-normal line-clamp-1">
                      Two-Way Conversational AI for SuccessFactors
                    </div>
                  </div>
                </Link>

                <Link
                  href="/docs/sapblox"
                  onClick={() => setProductMenuOpen(false)}
                  className={`flex items-start gap-2.5 p-2 rounded-lg text-xs transition-colors ${
                    isSapBlox
                      ? 'bg-[var(--docs-accent-subtle)] text-[var(--docs-accent)] font-semibold'
                      : 'text-[var(--docs-text)] hover:bg-[var(--docs-surface-hover)]'
                  }`}
                >
                  <Database className="w-4 h-4 text-[var(--docs-accent)] shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold">SAPBlox</span>
                      <span className="text-[10px] px-1 rounded bg-teal-500/10 text-teal-600 dark:text-teal-400 font-mono">
                        v1.8
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--docs-text-secondary)] font-normal line-clamp-1">
                      Blockchain Master Data Ledger for S/4HANA
                    </div>
                  </div>
                </Link>

                <div className="my-1 border-t border-[var(--docs-border-subtle)]" />

                <Link
                  href="/docs"
                  onClick={() => setProductMenuOpen(false)}
                  className="flex items-center gap-2 p-2 rounded-lg text-xs text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] hover:bg-[var(--docs-surface-hover)]"
                >
                  <Layers className="w-3.5 h-3.5 text-[var(--docs-text-tertiary)]" />
                  <span>Documentation Portal Overview</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Center/Right: Quick Search, Theme Toggle, Main Site Link */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Global Quick Search Launcher */}
          <button
            type="button"
            onClick={openDocsSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-bg-secondary)] hover:bg-[var(--docs-surface-hover)] text-xs text-[var(--docs-text-secondary)] transition-colors cursor-pointer"
            aria-label="Search documentation (⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-[var(--docs-text-tertiary)]" />
            <span className="hidden sm:inline">Search docs...</span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-[var(--docs-border)] bg-[var(--docs-surface)] text-[10px] font-mono font-medium text-[var(--docs-text-tertiary)]">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle Button */}
          <DocsThemeToggle />

          {/* Return to Main Corporate Site */}
          <Link
            href="/"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] transition-colors ml-1"
          >
            <span>inkitsolutions.com.au</span>
            <ExternalLink className="w-3 h-3 text-[var(--docs-text-tertiary)]" />
          </Link>
        </div>

      </div>
    </header>
  );
}
