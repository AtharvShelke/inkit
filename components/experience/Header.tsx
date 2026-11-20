'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ExternalLink, ArrowRight, Search } from 'lucide-react';
import { scrollDirector } from './ScrollDirector';
import { openCommandPalette } from '../CommandPalette';

export function Header() {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isCondensed, setIsCondensed] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const contactBtnRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const hamburgerBtnRef = useRef<HTMLButtonElement>(null);

  // Track scroll position to handle condensed state (>80px or past Ch1)
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      setIsCondensed(scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On homepage, track scrollDirector to condense after Ch1 and track active nav item
  useEffect(() => {
    if (pathname !== '/') return;

    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;
      const ch = state.activeChapter;
      setActiveChapter(ch);
      // Condense after Ch1 (~0.08 scroll)
      setIsCondensed(scroll > 0.08);
    });

    return () => unsubscribe();
  }, [pathname]);

  // Magnetic hover pull for Contact pill (max 6px radius)
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = contactBtnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const pullX = Math.max(-6, Math.min(6, x * 0.15));
    const pullY = Math.max(-6, Math.min(6, y * 0.2));
    el.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.04)`;
  };

  const handleMouseLeave = () => {
    const el = contactBtnRef.current;
    if (!el) return;
    el.style.transform = 'translate(0px, 0px) scale(1)';
  };

  // Drawer focus trap & ESC listener (WCAG 2.2 AA)
  useEffect(() => {
    if (!mobileOpen) return;

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        hamburgerBtnRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  // Active status determinations
  const isServicesActive = pathname.startsWith('/services');
  const isProductsActive = pathname.startsWith('/products');
  const isCaseStudiesActive = pathname.startsWith('/case-study');
  const isStoryActive =
    pathname.startsWith('/our-story') || pathname.startsWith('/about-us');
  const isMediaActive = pathname.startsWith('/blog');
  const isCoEActive = pathname.startsWith('/gcc');

  return (
    <>
      {/* Header Scrim: 120px gradient rgba(5,11,23,.88)->0 + masked backdrop blur */}
      <div
        className="header-scrim pointer-events-none fixed top-0 left-0 right-0 h-[120px] z-35"
        style={{
          background: 'linear-gradient(to bottom, rgba(5, 11, 23, 0.88), rgba(5, 11, 23, 0))',
          backdropFilter: isCondensed ? 'blur(16px)' : 'blur(10px)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))',
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))',
        }}
        aria-hidden="true"
      />

      <header
        className={`site-header main-header fixed top-0 left-0 right-0 z-40 w-full flex items-center justify-between px-5 sm:px-10 lg:px-[60px] pointer-events-auto transition-all duration-300 ${
          isCondensed
            ? 'h-[60px] bg-[#050B17]/92 border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
            : 'h-[72px] bg-transparent'
        }`}
      >
        {/* Left: Official Ink IT White Logo */}
        <Link
          href="/"
          className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-lg"
          aria-label="Ink IT Solutions Homepage"
        >
          <Image
            src="/brand/logo-white.svg"
            alt="Ink IT Solutions"
            width={150}
            height={32}
            priority
            unoptimized
            className={`w-auto object-contain transition-all duration-300 group-hover:opacity-90 ${
              isCondensed ? 'h-5 sm:h-6 scale-90' : 'h-6 sm:h-7 scale-100'
            }`}
          />
        </Link>

        {/* Centre Nav (Desktop >=1024px: Services · Products · Case Studies · Our story · Media · CoE) */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 px-4 xl:px-5 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/[0.08]"
        >
          <Link
            href="/services"
            className={`relative text-[12px] uppercase tracking-[0.14em] font-medium transition-colors duration-200 py-1 group [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] ${
              isServicesActive ? 'text-[#65DCD0]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Services</span>
            <span
              className={`absolute bottom-0 left-0 h-[2px] bg-[#22A9A2] transition-all duration-300 ${
                isServicesActive
                  ? 'w-full shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                  : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          <span className="w-[3px] h-[3px] rounded-full bg-white/20 shrink-0" aria-hidden="true" />

          <Link
            href="/products"
            className={`relative text-[12px] uppercase tracking-[0.14em] font-medium transition-colors duration-200 py-1 group [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] ${
              isProductsActive ? 'text-[#65DCD0]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Products</span>
            <span
              className={`absolute bottom-0 left-0 h-[2px] bg-[#22A9A2] transition-all duration-300 ${
                isProductsActive
                  ? 'w-full shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                  : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          <span className="w-[3px] h-[3px] rounded-full bg-white/20 shrink-0" aria-hidden="true" />

          <Link
            href="/case-study"
            className={`relative text-[12px] uppercase tracking-[0.14em] font-medium transition-colors duration-200 py-1 group [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] ${
              isCaseStudiesActive ? 'text-[#65DCD0]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Case Studies</span>
            <span
              className={`absolute bottom-0 left-0 h-[2px] bg-[#22A9A2] transition-all duration-300 ${
                isCaseStudiesActive
                  ? 'w-full shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                  : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          <span className="w-[3px] h-[3px] rounded-full bg-white/20 shrink-0" aria-hidden="true" />

          <Link
            href="/our-story"
            className={`relative text-[12px] uppercase tracking-[0.14em] font-medium transition-colors duration-200 py-1 group [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] ${
              isStoryActive ? 'text-[#65DCD0]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Our story</span>
            <span
              className={`absolute bottom-0 left-0 h-[2px] bg-[#22A9A2] transition-all duration-300 ${
                isStoryActive
                  ? 'w-full shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                  : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          <span className="w-[3px] h-[3px] rounded-full bg-white/20 shrink-0" aria-hidden="true" />

          <Link
            href="/blog"
            className={`relative text-[12px] uppercase tracking-[0.14em] font-medium transition-colors duration-200 py-1 group [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] ${
              isMediaActive ? 'text-[#65DCD0]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Media</span>
            <span
              className={`absolute bottom-0 left-0 h-[2px] bg-[#22A9A2] transition-all duration-300 ${
                isMediaActive
                  ? 'w-full shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                  : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          <span className="w-[3px] h-[3px] rounded-full bg-white/20 shrink-0" aria-hidden="true" />

          <Link
            href="/gcc"
            className={`relative text-[12px] uppercase tracking-[0.14em] font-medium transition-colors duration-200 py-1 group [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] ${
              isCoEActive ? 'text-[#65DCD0]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>CoE</span>
            <span
              className={`absolute bottom-0 left-0 h-[2px] bg-[#22A9A2] transition-all duration-300 ${
                isCoEActive
                  ? 'w-full shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                  : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>
        </nav>

        {/* Right Side: Badges + Careers + CommandPalette Search + Pill Contact Button */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* SAP Gold Partner badge */}
          <a
            href="https://partnerfinder.sap.com/profile/0001722919"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SAP Gold Partner Profile (opens in new tab)"
            className="hidden xl:flex items-center px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-all"
          >
            <Image
              src="/brand/sap-gold-logo.png"
              alt="SAP Gold Partner"
              width={64}
              height={26}
              className="h-5 w-auto object-contain brightness-110"
            />
          </a>

          {/* LinkedIn icon */}
          <a
            href="https://www.linkedin.com/company/ink-it-solutions/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ink IT Solutions LinkedIn Profile (opens in new tab)"
            className="hidden lg:flex items-center text-slate-300 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
          >
            <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.88a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
            </svg>
          </a>

          {/* Careers external link with fixed icon size */}
          <a
            href="https://careers.inkitsolutions.com.au/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Careers (opens in new tab)"
            className="group hidden sm:inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] font-medium text-slate-300 hover:text-white transition-colors"
          >
            <span>Careers</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" aria-hidden="true" />
          </a>

          {/* Search button (⌘K / Ctrl+K trigger) */}
          <button
            onClick={openCommandPalette}
            className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2]"
            aria-label="Open command palette (Ctrl+K)"
            title="Search (⌘K / Ctrl+K)"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Contact Pill Button */}
          <Link
            ref={contactBtnRef}
            href="/contact-us"
            data-cursor="EXPLORE"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="magnetic-cta hidden sm:inline-flex items-center gap-2.5 px-5 lg:px-6 py-2 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-[1px] shadow-sm hover:bg-[#f0f0f0] transition-colors duration-200 will-change-transform cursor-pointer"
          >
            <span>Contact</span>
            <span className="w-[5px] h-[5px] rounded-full bg-black inline-block" aria-hidden="true" />
          </Link>

          {/* Mobile Hamburger Button (<1024px) */}
          <button
            ref={hamburgerBtnRef}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-lg bg-white/5 border border-white/10"
            aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer (WCAG 2.2 AA Focus Trap, Modal Dialog, Portaled to document.body) */}
        {mounted && mobileOpen && typeof document !== 'undefined' &&
          createPortal(
            <div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu"
              className="fixed inset-0 z-[9999] bg-[#050B17] p-6 sm:p-8 flex flex-col justify-between lg:hidden text-[#F4F7FA] animate-in fade-in duration-200 pointer-events-auto"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <Image
                    src="/brand/logo-white.svg"
                    alt="Ink IT Solutions"
                    width={140}
                    height={30}
                    unoptimized
                    className="h-6 w-auto object-contain"
                  />
                </Link>
                <button
                  ref={closeBtnRef}
                  onClick={() => {
                    setMobileOpen(false);
                    hamburgerBtnRef.current?.focus();
                  }}
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white focus:outline-none focus:ring-2 focus:ring-[#22A9A2]"
                  aria-label="Close navigation"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-5 py-8">
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className={`text-xl uppercase tracking-[2px] font-semibold transition-colors ${
                    isServicesActive ? 'text-[#65DCD0]' : 'text-white hover:text-[#22A9A2]'
                  }`}
                >
                  Services
                </Link>
                <Link
                  href="/products"
                  onClick={() => setMobileOpen(false)}
                  className={`text-xl uppercase tracking-[2px] font-semibold transition-colors ${
                    isProductsActive ? 'text-[#65DCD0]' : 'text-white hover:text-[#22A9A2]'
                  }`}
                >
                  Products
                </Link>
                <Link
                  href="/case-study"
                  onClick={() => setMobileOpen(false)}
                  className={`text-xl uppercase tracking-[2px] font-semibold transition-colors ${
                    isCaseStudiesActive ? 'text-[#65DCD0]' : 'text-white hover:text-[#22A9A2]'
                  }`}
                >
                  Case Studies
                </Link>
                <Link
                  href="/our-story"
                  onClick={() => setMobileOpen(false)}
                  className={`text-xl uppercase tracking-[2px] font-semibold transition-colors ${
                    isStoryActive ? 'text-[#65DCD0]' : 'text-white hover:text-[#22A9A2]'
                  }`}
                >
                  Our story
                </Link>
                <Link
                  href="/blog"
                  onClick={() => setMobileOpen(false)}
                  className={`text-xl uppercase tracking-[2px] font-semibold transition-colors ${
                    isMediaActive ? 'text-[#65DCD0]' : 'text-white hover:text-[#22A9A2]'
                  }`}
                >
                  Media
                </Link>
                <Link
                  href="/gcc"
                  onClick={() => setMobileOpen(false)}
                  className={`text-xl uppercase tracking-[2px] font-semibold transition-colors ${
                    isCoEActive ? 'text-[#65DCD0]' : 'text-white hover:text-[#22A9A2]'
                  }`}
                >
                  Centre of Excellence (CoE)
                </Link>
                <a
                  href="https://careers.inkitsolutions.com.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl uppercase tracking-[2px] font-semibold text-slate-300 hover:text-white transition-colors inline-flex items-center gap-2.5"
                >
                  <span>Careers</span>
                  <ExternalLink className="w-5 h-5 opacity-80 shrink-0" />
                </a>
              </nav>

              <div className="pb-6 space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between px-2">
                  <a
                    href="https://partnerfinder.sap.com/profile/0001722919"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-3 py-1.5 rounded-lg bg-white/5 border border-white/10"
                  >
                    <Image
                      src="/brand/sap-gold-logo.png"
                      alt="SAP Gold Partner"
                      width={70}
                      height={28}
                      className="h-5 w-auto object-contain brightness-110"
                    />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/ink-it-solutions/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.88a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
                    </svg>
                  </a>
                </div>

                <Link
                  href="/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-[#050B17] text-sm font-bold uppercase tracking-[1px] transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>,
            document.body
          )}
      </header>
    </>
  );
}
