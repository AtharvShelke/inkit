'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import './docs.css';

type DocsTheme = 'light' | 'dark';

interface DocsThemeContextType {
  theme: DocsTheme;
  setTheme: (theme: DocsTheme) => void;
  toggleTheme: () => void;
}

const DocsThemeContext = createContext<DocsThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'inkit_docs_theme';

export function DocsThemeProvider({ children }: { children: React.ReactNode }) {
  // Default to light mode as requested
  const [theme, setThemeState] = useState<DocsTheme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as DocsTheme | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setThemeState(savedTheme);
      } else {
        // If no preference stored, default to light
        setThemeState('light');
      }
    } catch {
      // Storage unavailable, stay on default
    }
    setMounted(true);
  }, []);

  const setTheme = (newTheme: DocsTheme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch {
      // Storage unavailable
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <DocsThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      <div
        className={`ink-docs-container ${theme === 'light' ? 'ink-docs-light' : 'ink-docs-dark'} font-sans`}
        data-docs-theme={theme}
      >
        {children}
      </div>
    </DocsThemeContext.Provider>
  );
}

export function useDocsTheme() {
  const context = useContext(DocsThemeContext);
  if (!context) {
    throw new Error('useDocsTheme must be used within a DocsThemeProvider');
  }
  return context;
}

export function DocsThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useDocsTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--docs-accent)] ${
        theme === 'light'
          ? 'bg-[var(--docs-surface)] text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] border-[var(--docs-border)] hover:bg-[var(--docs-surface-hover)]'
          : 'bg-[var(--docs-surface)] text-[var(--docs-text-secondary)] hover:text-[var(--docs-text)] border-[var(--docs-border)] hover:bg-[var(--docs-surface-hover)]'
      } ${className}`}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <Moon className="w-4 h-4 transition-transform hover:-rotate-12" />
      ) : (
        <Sun className="w-4 h-4 transition-transform hover:rotate-45" />
      )}
    </button>
  );
}
