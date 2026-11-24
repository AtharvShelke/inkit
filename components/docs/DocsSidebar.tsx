'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Bot, 
  Database, 
  ChevronRight, 
  ShieldCheck, 
  Sparkles,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { CHATINK_NAV, SAPBLOX_NAV, ProductDocNav } from '@/data/docsNavigation';

interface DocsSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function DocsSidebar({ mobileOpen = false, onCloseMobile }: DocsSidebarProps) {
  const pathname = usePathname() || '/docs';
  const isChatInk = pathname.startsWith('/docs/chatink');
  const isSapBlox = pathname.startsWith('/docs/sapblox');

  // Select active navigation
  let currentNav: ProductDocNav = CHATINK_NAV;
  if (isSapBlox) {
    currentNav = SAPBLOX_NAV;
  }

  const sidebarContent = (
    <div className="flex flex-col h-full py-4 px-3 sm:px-4">
      
      {/* Product Switcher Segmented Control */}
      <div className="mb-5 p-1 rounded-xl bg-[var(--docs-bg-secondary)] border border-[var(--docs-border)] grid grid-cols-2 gap-1 text-xs">
        <Link
          href="/docs/chatink"
          onClick={onCloseMobile}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg font-semibold transition-all ${
            isChatInk
              ? 'bg-[var(--docs-surface)] text-[var(--docs-text)] shadow-sm border border-[var(--docs-border)]'
              : 'text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)]'
          }`}
        >
          <Bot className="w-3.5 h-3.5 text-[var(--docs-accent)]" />
          <span>ChatInk</span>
        </Link>

        <Link
          href="/docs/sapblox"
          onClick={onCloseMobile}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg font-semibold transition-all ${
            isSapBlox
              ? 'bg-[var(--docs-surface)] text-[var(--docs-text)] shadow-sm border border-[var(--docs-border)]'
              : 'text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)]'
          }`}
        >
          <Database className="w-3.5 h-3.5 text-[var(--docs-accent)]" />
          <span>SAPBlox</span>
        </Link>
      </div>

      {/* Product Meta Header */}
      <div className="px-2 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--docs-text-tertiary)]">
            {currentNav.productName} Documentation
          </span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--docs-accent-subtle)] text-[var(--docs-accent)] border border-[var(--docs-accent-border)] font-semibold">
            {currentNav.version}
          </span>
        </div>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 space-y-6 overflow-y-auto ink-docs-scrollbar pr-1">
        {currentNav.groups.map((group) => (
          <div key={group.title} className="space-y-1">
            <h3 className="px-2.5 text-[11px] font-bold text-[var(--docs-text-tertiary)] uppercase tracking-wider">
              {group.title}
            </h3>

            <div className="space-y-0.5 pt-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onCloseMobile}
                    className={`group flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                      isActive
                        ? 'bg-[var(--docs-accent-subtle)] text-[var(--docs-accent)] font-semibold border-l-2 border-[var(--docs-accent)] pl-2'
                        : 'text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] hover:bg-[var(--docs-surface-hover)] font-medium'
                    }`}
                  >
                    <span className="truncate">{item.title}</span>
                    {item.badge && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded font-mono bg-[var(--docs-bg-tertiary)] text-[var(--docs-text-secondary)] border border-[var(--docs-border)]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Global Hub Reference Link */}
        <div className="pt-4 border-t border-[var(--docs-border-subtle)]">
          <Link
            href="/docs"
            onClick={onCloseMobile}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              pathname === '/docs'
                ? 'bg-[var(--docs-accent-subtle)] text-[var(--docs-accent)] font-semibold'
                : 'text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] hover:bg-[var(--docs-surface-hover)]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--docs-text-tertiary)]" />
            <span>Portal Overview</span>
          </Link>
        </div>
      </nav>

      {/* Bottom Compliance & Trust Footer */}
      <div className="pt-4 mt-auto border-t border-[var(--docs-border-subtle)] px-2">
        <div className="p-2.5 rounded-xl bg-[var(--docs-bg-secondary)] border border-[var(--docs-border)] space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--docs-text)]">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--docs-accent)]" />
            <span>Enterprise Compliance</span>
          </div>
          <p className="text-[10px] text-[var(--docs-text-tertiary)] leading-tight">
            ISO/IEC 27001:2022 ISMS Certified · SAP BTP Clean Core Compliant
          </p>
        </div>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sticky Left Sidebar */}
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0 border-r border-[var(--docs-border)] bg-[var(--docs-sidebar-bg)] sticky top-14 h-[calc(100vh-3.5rem)] overflow-hidden transition-colors">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[85vw] h-full bg-[var(--docs-sidebar-bg)] border-r border-[var(--docs-border)] shadow-2xl z-10 animate-in slide-in-from-left">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
