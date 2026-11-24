'use client';

import React, { useState } from 'react';
import { DocsThemeProvider } from '@/components/docs/DocsThemeProvider';
import { DocsHeader } from '@/components/docs/DocsHeader';
import { DocsSidebar } from '@/components/docs/DocsSidebar';
import { DocsTableOfContents } from '@/components/docs/DocsTableOfContents';
import { DocsSearchModal } from '@/components/docs/DocsSearchModal';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <DocsThemeProvider>
      <div className="min-h-screen flex flex-col bg-[var(--docs-bg)] text-[var(--docs-text)] transition-colors">
        {/* Global Documentation Header */}
        <DocsHeader onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)} />

        {/* Global Search Modal Trigger */}
        <DocsSearchModal />

        {/* 3-Column Documentation Frame: Left Sidebar + Center Content + Right TOC */}
        <div className="flex-1 w-full max-w-[90rem] mx-auto flex items-start">
          
          {/* Left Navigation Sidebar */}
          <DocsSidebar
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          {/* Central Main Documentation Content */}
          <main
            id="docs-content"
            className="flex-1 min-w-0 max-w-4xl px-4 sm:px-8 lg:px-12 py-8 sm:py-10"
          >
            {children}
          </main>

          {/* Right Table of Contents (Desktop XL+) */}
          <DocsTableOfContents />

        </div>
      </div>
    </DocsThemeProvider>
  );
}
