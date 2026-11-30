'use client';

import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Search, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOTION } from '@/lib/motion';
import { scrollDirector } from './ScrollDirector';
import { openCommandPalette } from '../CommandPalette';

const emptySubscribe = () => () => {};

export function Header() {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [isCondensed, setIsCondensed] = useState(false);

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

  // On homepage, track scrollDirector to condense after Ch1 (~0.08 scroll)
  useEffect(() => {
    if (pathname !== '/') return;

    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;
      setIsCondensed(scroll > 0.08);
    });

    return () => unsubscribe();
  }, [pathname]);

  // Magnetic hover pull for Contact pill
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = contactBtnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const pullX = Math.max(-5, Math.min(5, x * 0.15));
    const pullY = Math.max(-5, Math.min(5, y * 0.2));
    el.style.transform = `translate3d(${pullX}px, ${pullY}px, 0) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const el = contactBtnRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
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
  const isDocsActive = pathname.startsWith('/docs');
  const isCaseStudiesActive = pathname.startsWith('/case-study');
  const isGalleryActive = pathname.startsWith('/gallery');
  const isLifeActive = pathname.startsWith('/life-at-inkit');
  const isStoryActive =
    pathname.startsWith('/our-story') || pathname.startsWith('/about-us');
  const isMediaActive = pathname.startsWith('/blog');
  const isCoEActive = pathname.startsWith('/gcc');

  const navItems = [
    { href: '/services', label: 'Services', active: isServicesActive },
    { href: '/products', label: 'Products', active: isProductsActive },
    { href: '/docs', label: 'Docs', active: isDocsActive },
    { href: '/case-study', label: 'Case Studies', active: isCaseStudiesActive },
    { href: '/gallery', label: 'Gallery', active: isGalleryActive },
    { href: '/blog', label: 'Insights', active: isMediaActive },
    { href: '/life-at-inkit', label: 'Life', active: isLifeActive },
    { href: '/our-story', label: 'Our Story', active: isStoryActive },
    { href: '/gcc', label: 'CoE', active: isCoEActive },
  ];

  if (pathname.startsWith('/admin') || pathname.startsWith('/docs')) return null;

  return (
    <>
      {/* Header Scrim: subtle gradient 0->80px with masked backdrop blur */}
      <div
        className="header-scrim pointer-events-none fixed top-0 left-0 right-0 h-[80px] z-35"
        style={{
          background: 'linear-gradient(to bottom, rgba(5, 11, 23, 0.72) 0%, rgba(5, 11, 23, 0) 100%)',
          backdropFilter: isCondensed ? 'blur(16px)' : 'blur(8px)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))',
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))',
        }}
        aria-hidden="true"
      />

      <header
        className={`site-header main-header fixed top-0 left-0 right-0 z-40 w-full h-[64px] flex items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10 pointer-events-auto transition-all duration-300 ease-out ${
          isCondensed || pathname !== '/'
            ? 'bg-[#050B17]/80 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_8px_32px_rgba(0,0,0,0.36)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Left: Official Ink IT White Logo (Apple-level clean, zero blur/halo/drop-shadow) */}
        <Link
          href="/"
          className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050B17] rounded-lg p-1 -m-1 transition-opacity duration-200 opacity-90 hover:opacity-100"
          aria-label="Ink IT Solutions Homepage"
        >
          <Image
            src="/brand/logo-white.svg"
            alt="Ink IT Solutions"
            width={140}
            height={32}
            priority
            unoptimized
            className="w-auto h-7 sm:h-7.5 object-contain transition-transform duration-200 group-hover:scale-[1.01]"
          />
        </Link>

        {/* Centre Nav (Desktop >=1024px: Apple Liquid Glass Capsule Dock) */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 rounded-full bg-[#081322]/65 hover:bg-[#0B192B]/75 backdrop-blur-2xl backdrop-saturate-150 border border-white/[0.09] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_4px_20px_rgba(0,0,0,0.28)] transition-all duration-300"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-3 xl:px-3.5 py-1.5 rounded-full text-[13px] font-medium tracking-tight transition-colors duration-200 flex items-center ${
                item.active
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {item.active && (
                <motion.span
                  layoutId="header-active-capsule"
                  transition={MOTION.springs.snappy}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-white/[0.12] border border-white/[0.14] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18),0_1px_4px_rgba(0,0,0,0.25)]"
                />
              )}
              <span className="relative z-10 flex items-center">
                {item.active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] mr-1.5 flex-shrink-0 shadow-[0_0_6px_#22A9A2]" aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </span>
            </Link>
          ))}
        </nav>

        {/* Right Side: SAP Gold Badge + Careers + Spotlight Search (⌘K) + Apple-grade Contact CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* SAP Gold Partner badge */}
          <a
            href="https://partnerfinder.sap.com/profile/0001722919"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SAP Gold Partner Profile (opens in new tab)"
            className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.035] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-200 group"
          >
            <Image
              src="/brand/sap-gold-logo.png"
              alt="SAP Gold Partner"
              width={56}
              height={22}
              className="h-4 w-auto object-contain brightness-105 group-hover:scale-105 transition-transform duration-200"
            />
            <span className="text-xs font-medium tracking-tight text-amber-200/85 group-hover:text-amber-100 hidden 2xl:inline">Gold Partner</span>
          </a>

          {/* Search Trigger (⌘K Spotlight) */}
          <button
            onClick={openCommandPalette}
            className="flex items-center gap-2 h-8 px-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] hover:border-white/18 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-200 active:scale-[0.97] text-white/75 hover:text-white group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2]"
            aria-label="Open command palette (Ctrl+K)"
            title="Search (⌘K / Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-white/55 group-hover:text-white/90 transition-colors" />
            <span className="text-xs font-medium text-white/65 group-hover:text-white/95 hidden md:inline">Search</span>
            <kbd className="hidden sm:inline-flex items-center text-xs px-1.5 py-0.5 rounded bg-white/[0.07] text-white/55 font-mono border border-white/[0.08] group-hover:text-white/80">⌘K</kbd>
          </button>

          {/* Careers link */}
          <Link
            href="/careers"
            aria-label="Careers at INK IT Solutions"
            className="group hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-[12px] font-medium text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <span>Careers</span>
          </Link>

          {/* Apple-grade Precision Contact CTA */}
          <Link
            ref={contactBtnRef}
            href="/contact-us"
            data-cursor="EXPLORE"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="magnetic-cta hidden sm:inline-flex items-center gap-1.5 h-8 px-4 sm:px-4.5 rounded-full bg-gradient-to-b from-[#22A9A2] to-[#1C8D87] hover:from-[#27BCB4] hover:to-[#209B95] text-white text-[12px] font-medium tracking-normal border border-[#42D9CC]/35 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_1px_3px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.38),0_2px_8px_rgba(0,0,0,0.4)] active:scale-[0.97] transition-all duration-150 cursor-pointer group"
          >
            <span>Contact</span>
            <ArrowRight className="w-3.5 h-3.5 text-white/80 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-150" />
          </Link>

          {/* Mobile Hamburger Button (<1024px) */}
          <button
            ref={hamburgerBtnRef}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-8.5 h-8.5 flex items-center justify-center text-white/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors"
            aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>

        {/* Mobile Drawer (Apple iOS Modal Sheet Style, WCAG 2.2 AA Focus Trap, Portaled to document.body) */}
        {mounted && typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  ref={drawerRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Navigation Menu"
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: MOTION.easings.smooth }}
                  className="fixed inset-0 z-[9999] bg-[#050B17]/94 backdrop-blur-3xl backdrop-saturate-150 p-6 sm:p-8 flex flex-col justify-between lg:hidden text-[#F4F7FA] pointer-events-auto"
                >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center"
                >
                  <Image
                    src="/brand/logo-white.svg"
                    alt="Ink IT Solutions"
                    width={132}
                    height={28}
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
                  className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#22A9A2]"
                  aria-label="Close navigation"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Drawer Links (Apple iOS Section Layout) */}
              <nav className="flex flex-col py-3 overflow-y-auto divide-y divide-white/[0.06]">
                {[
                  { href: '/services', label: 'Services', active: isServicesActive },
                  { href: '/products', label: 'Products', active: isProductsActive },
                  { href: '/docs', label: 'Docs', active: isDocsActive },
                  { href: '/case-study', label: 'Case Studies', active: isCaseStudiesActive },
                  { href: '/gallery', label: 'Gallery', active: isGalleryActive },
                  { href: '/blog', label: 'Insights & Blog', active: isMediaActive },
                  { href: '/life-at-inkit', label: 'Life at INKIT', active: isLifeActive },
                  { href: '/our-story', label: 'Our Story', active: isStoryActive },
                  { href: '/gcc', label: 'Centre of Excellence (CoE)', active: isCoEActive },
                  { href: '/careers', label: 'Careers', active: pathname.startsWith('/careers') },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3.5 flex items-center justify-between group transition-colors ${
                      item.active
                        ? 'text-[#22A9A2] font-semibold'
                        : 'text-white/80 hover:text-white font-medium'
                    }`}
                  >
                    <span className="text-base tracking-tight">{item.label}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-150 ${
                      item.active ? 'text-[#22A9A2]' : 'text-white/30 group-hover:text-white/70 group-hover:translate-x-0.5'
                    }`} />
                  </Link>
                ))}
              </nav>

              {/* Drawer Footer */}
              <div className="pt-4 border-t border-white/[0.08] space-y-4">
                <div className="flex items-center justify-between">
                  {/* Spotlight Search button in drawer */}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setTimeout(openCommandPalette, 150);
                    }}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-white/70 text-xs font-medium transition-colors"
                  >
                      <Search className="w-3.5 h-3.5 text-white/50" />
                      <span>Search</span>
                      <kbd className="text-xs px-1.5 py-0.5 rounded bg-white/[0.06] text-white/55 font-mono">⌘K</kbd>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href="https://partnerfinder.sap.com/profile/0001722919"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08]"
                    >
                      <Image
                        src="/brand/sap-gold-logo.png"
                        alt="SAP Gold Partner"
                        width={60}
                        height={24}
                        className="h-4.5 w-auto object-contain brightness-105"
                      />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/ink-it-solutions/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/70 hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.88a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
                      </svg>
                    </a>
                  </div>
                </div>

                <Link
                  href="/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="apple-cta-primary w-full flex items-center justify-center gap-2 py-3 rounded-full text-[#041817] text-sm font-semibold tracking-tight"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </header>
    </>
  );
}
