'use client';

import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowRight, ArrowUpRight, ChevronDown, Search, ChevronRight } from 'lucide-react';
import { scrollDirector } from './ScrollDirector';
import { openCommandPalette } from '../CommandPalette';
import { MOTION, getReducedMotion } from '@/lib/motion';

interface NavSubItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  items?: NavSubItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Our offerings',
    items: [
      { label: 'ERP and Finance', href: '/services/sap-s-4-hana' },
      { label: 'People and HR', href: '/services/successfactors' },
      { label: 'Customer Experience', href: '/services/sap-sales-service-cloud' },
      { label: 'Data and Analytics', href: '/services/sap-bdc' },
      { label: 'Technology Platform', href: '/services/sap-btp-service' },
      { label: 'Process & Transformation', href: '/services/sap-signavio' },
      { label: 'Supply Chain Management', href: '/services/sap-ibp' },
      { label: 'Spend Management', href: '/services/sap-ariba-service' },
      { label: 'Artificial Intelligence', href: '/services/sap-joule-service' },
      { label: 'INK IT Accelerators', href: '/services/premium-packaged-solutions' },
    ],
  },
  {
    label: 'Media',
    items: [
      { label: 'Life at INK IT', href: '/life-at-inkit' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Blogs & Insights', href: '/blog' },
      { label: 'Case Studies', href: '/case-study' },
    ],
  },
  {
    label: 'Our story',
    items: [
      { label: 'About us', href: '/about-us' },
      { label: 'Our story', href: '/our-story' },
    ],
  },
  {
    label: 'CoE',
    items: [
      { label: 'GCC', href: '/gcc' },
      { label: 'Products & IP', href: '/products' },
      { label: 'Documentation', href: '/docs' },
    ],
  },
  {
    label: 'Careers',
    href: '/careers',
  },
  {
    label: 'Contact',
    href: '/contact-us',
  },
];

export function Header() {
  const pathname = usePathname() || '/';
  const hideChrome = pathname.startsWith('/admin') || pathname.startsWith('/docs');
  const isLight = pathname !== '/';

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const reducedMotion = mounted ? getReducedMotion() : false;
  const [isCondensed, setIsCondensed] = useState(false);
  const [announcement, setAnnouncement] = useState<{
    id: string;
    title: string;
    content: string;
    link?: string | null;
    linkText?: string | null;
  } | null>(null);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);

  useEffect(() => {
    if (hideChrome) return;
    let active = true;
    fetch('/api/public/site-config')
      .then((res) => (res.ok ? res.json() : null))
      .then((cfg) => {
        if (active && cfg?.announcements?.length > 0) {
          setAnnouncement(cfg.announcements[0]);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [hideChrome]);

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

  // Close desktop dropdown on Escape or outside click
  useEffect(() => {
    if (!activeDropdown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDropdown(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [activeDropdown]);

  if (hideChrome) return null;

  return (
    <>
      {/* Header Scrim: subtle gradient 0->80px with masked backdrop blur */}
      <div
        className="header-scrim pointer-events-none fixed top-0 left-0 right-0 h-[80px] z-35"
        style={{
          background: isLight
            ? 'linear-gradient(to bottom, rgba(252, 251, 249, 0.85) 0%, rgba(252, 251, 249, 0) 100%)'
            : 'linear-gradient(to bottom, rgba(5, 11, 23, 0.72) 0%, rgba(5, 11, 23, 0) 100%)',
          backdropFilter: isCondensed ? 'blur(16px)' : 'blur(8px)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))',
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))',
        }}
        aria-hidden="true"
      />

      <header
        className={`site-header main-header fixed top-0 left-0 right-0 z-40 w-full h-[64px] flex items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10 pointer-events-auto transition-all duration-300 ease-out ${
          isLight
            ? 'bg-[#fcfbf9]/90 backdrop-blur-2xl backdrop-saturate-150 border-b border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)]'
            : isCondensed
              ? 'bg-[#050B17]/80 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_8px_32px_rgba(0,0,0,0.36)]'
              : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Left: Official Ink IT Logo */}
        <Link
          href="/"
          className={`flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] focus-visible:ring-offset-2 rounded-lg p-1 -m-1 transition-opacity duration-200 opacity-95 hover:opacity-100 ${
            isLight ? 'focus-visible:ring-offset-[#fcfbf9]' : 'focus-visible:ring-offset-[#050B17]'
          }`}
          aria-label="Ink IT Solutions Homepage"
        >
          <Image
            src={isLight ? '/brand/logo.svg' : '/brand/logo-white.svg'}
            alt="Ink IT Solutions"
            width={140}
            height={32}
            priority
            unoptimized
            className="w-auto h-7 sm:h-7.5 object-contain transition-transform duration-200 group-hover:scale-[1.01]"
          />
        </Link>

        {/* Centre Nav (Desktop >=1024px: Sleek Floating Glass Capsule Dock with Dropdowns matching V2 IA) */}
        <nav
          ref={navRef}
          aria-label="Main Navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className={`hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 rounded-full backdrop-blur-xl transition-all duration-300 ${
            isLight
              ? 'bg-slate-900/[0.04] hover:bg-slate-900/[0.06] border border-slate-900/[0.08] shadow-[0_2px_10px_rgba(15,23,42,0.04)]'
              : 'bg-white/[0.035] hover:bg-white/[0.05] border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_2px_10px_rgba(0,0,0,0.25)]'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isHighlighted =
              hoveredNav === item.label || activeDropdown === item.label;

            if (item.href) {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.label)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium tracking-tight transition-colors duration-200 flex items-center ${
                    isLight
                      ? active || isHighlighted
                        ? 'text-slate-900'
                        : 'text-slate-600 hover:text-slate-900'
                      : active || isHighlighted
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                  }`}
                >
                  {(isHighlighted || (active && !hoveredNav && !activeDropdown)) && (
                    <motion.span
                      layoutId="inkit-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`pointer-events-none absolute inset-0 -z-10 rounded-full ${
                        isLight
                          ? 'border border-slate-900/[0.08] bg-white shadow-xs'
                          : 'border border-white/[0.12] bg-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                      }`}
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            }

            const isOpen = activeDropdown === item.label;
            const isOfferings = item.label === 'Our offerings';
            const hasActiveSub = item.items?.some(
              (sub) => pathname === sub.href || pathname.startsWith(`${sub.href}/`)
            );

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  setHoveredNav(item.label);
                  setActiveDropdown(item.label);
                }}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setActiveDropdown((prev) =>
                      prev === item.label ? null : item.label
                    )
                  }
                  className={`relative inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-tight transition-colors duration-200 cursor-pointer ${
                    isLight
                      ? isOpen || isHighlighted || hasActiveSub
                        ? 'text-slate-900'
                        : 'text-slate-600 hover:text-slate-900'
                      : isOpen || isHighlighted || hasActiveSub
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                  }`}
                >
                  {(isHighlighted || (hasActiveSub && !hoveredNav && !activeDropdown)) && (
                    <motion.span
                      layoutId="inkit-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`pointer-events-none absolute inset-0 -z-10 rounded-full ${
                        isLight
                          ? 'border border-slate-900/[0.08] bg-white shadow-xs'
                          : 'border border-white/[0.12] bg-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                      }`}
                    />
                  )}
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3 w-3 text-slate-400 transition-transform duration-200 ${
                      isOpen ? (isLight ? 'rotate-180 text-[#00857b]' : 'rotate-180 text-[#54F0E4]') : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && item.items && (
                    <motion.div
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, y: 6, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        reducedMotion
                          ? undefined
                          : { opacity: 0, y: 4, scale: 0.98 }
                      }
                      transition={{ duration: 0.18, ease: MOTION.easings.smooth }}
                      className={`absolute left-0 top-full pt-2.5 z-50 ${
                        isOfferings ? 'w-[440px]' : 'w-56'
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden rounded-2xl p-2 backdrop-blur-2xl ${
                          isLight
                            ? 'border border-slate-200 bg-white/95 shadow-[0_20px_48px_-12px_rgba(15,23,42,0.14)]'
                            : 'border border-white/[0.12] bg-[#07101E]/95 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)]'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent to-transparent ${
                            isLight ? 'via-[#22A9A2]/40' : 'via-[#54F0E4]/40'
                          }`}
                        />
                        <div
                          className={
                            isOfferings
                              ? 'grid grid-cols-2 gap-1'
                              : 'flex flex-col gap-0.5'
                          }
                        >
                          {item.items.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setActiveDropdown(null)}
                                className={`group flex items-center justify-between rounded-xl px-3 py-2 text-[12.5px] tracking-tight transition-all duration-150 ${
                                  isLight
                                    ? subActive
                                      ? 'bg-[#22A9A2]/10 font-medium text-[#00857b]'
                                      : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
                                    : subActive
                                      ? 'bg-white/[0.1] font-medium text-white'
                                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                                }`}
                              >
                                <span className="truncate">{sub.label}</span>
                                <ArrowUpRight
                                  className={`h-3 w-3 shrink-0 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-90 ${
                                    isLight ? 'text-[#00857b]' : 'text-[#54F0E4]'
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>

                        {isOfferings && (
                          <div
                            className={`mt-2 pt-1.5 flex items-center justify-between gap-2 border-t ${
                              isLight ? 'border-slate-200/80' : 'border-white/[0.08]'
                            }`}
                          >
                            <Link
                              href="/services"
                              onClick={() => setActiveDropdown(null)}
                              className={`group flex-1 flex items-center justify-between rounded-xl px-3 py-2 text-[12px] font-medium tracking-tight transition-all duration-150 ${
                                isLight
                                  ? pathname === '/services'
                                    ? 'bg-[#22A9A2]/15 text-[#00857b]'
                                    : 'text-[#00857b] hover:bg-[#22A9A2]/10 hover:text-[#006e65]'
                                  : 'text-[#65DCD0] hover:bg-[#22A9A2]/10 hover:text-white'
                              }`}
                            >
                              <span>Explore more services</span>
                              <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right Side: SAP Gold Badge + Spotlight Search (⌘K) + Apple-grade Contact CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* SAP Gold Partner badge */}
          <a
            href="https://partnerfinder.sap.com/profile/0001722919"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SAP Gold Partner Profile (opens in new tab)"
            className={`hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-full transition-all duration-200 group border ${
              isLight
                ? 'bg-slate-900/[0.03] hover:bg-slate-900/[0.06] border-slate-900/[0.08] hover:border-slate-900/15'
                : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.08] hover:border-white/15'
            }`}
          >
            <Image
              src="/brand/sap-gold-logo.png"
              alt="SAP Gold Partner"
              width={56}
              height={22}
              className="h-4 w-auto object-contain brightness-105 group-hover:scale-105 transition-transform duration-200"
            />
            <span
              className={`text-[11px] font-medium tracking-tight hidden 2xl:inline ${
                isLight
                  ? 'text-amber-700 group-hover:text-amber-900'
                  : 'text-amber-200/80 group-hover:text-amber-100'
              }`}
            >
              Gold Partner
            </span>
          </a>

          {/* Search Trigger (⌘K Spotlight) */}
          <button
            onClick={openCommandPalette}
            className={`flex items-center gap-2 h-8 px-3 rounded-full transition-all duration-200 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] border ${
              isLight
                ? 'bg-slate-900/[0.04] hover:bg-slate-900/[0.08] border-slate-900/[0.08] hover:border-slate-900/15 text-slate-600 hover:text-slate-900'
                : 'bg-white/[0.035] hover:bg-white/[0.07] border-white/[0.08] hover:border-white/15 text-white/70 hover:text-white'
            }`}
            aria-label="Open command palette (Ctrl+K)"
            title="Search (⌘K / Ctrl+K)"
          >
            <Search
              className={`w-3.5 h-3.5 transition-colors ${
                isLight ? 'text-slate-500 group-hover:text-slate-800' : 'text-white/50 group-hover:text-white/80'
              }`}
            />
            <span
              className={`text-[12px] font-medium hidden md:inline ${
                isLight ? 'text-slate-600 group-hover:text-slate-900' : 'text-white/60 group-hover:text-white/90'
              }`}
            >
              Search
            </span>
            <kbd
              className={`hidden sm:inline-flex items-center text-[10px] px-1.5 py-0.5 rounded font-mono border ${
                isLight
                  ? 'bg-white text-slate-500 border-slate-200 group-hover:text-slate-700'
                  : 'bg-white/[0.07] text-white/50 border-white/[0.08] group-hover:text-white/75'
              }`}
            >
              ⌘K
            </kbd>
          </button>

          {/* Apple-grade Precision Contact CTA */}
          <Link
            ref={contactBtnRef}
            href="/contact-us?mode=consultation"
            data-cursor="EXPLORE"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="magnetic-cta hidden sm:inline-flex items-center gap-1.5 h-8 px-4 sm:px-4.5 rounded-full bg-gradient-to-b from-[#22A9A2] to-[#1C8D87] hover:from-[#27BCB4] hover:to-[#209B95] text-white text-[12px] font-medium tracking-normal border border-[#42D9CC]/35 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_1px_3px_rgba(0,0,0,0.2)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.38),0_2px_8px_rgba(0,0,0,0.25)] active:scale-[0.97] transition-all duration-150 cursor-pointer group"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-3.5 h-3.5 text-white/80 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-150" />
          </Link>

          {/* Mobile Hamburger Button (<1024px) */}
          <button
            ref={hamburgerBtnRef}
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden w-8.5 h-8.5 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-full border transition-colors ${
              isLight
                ? 'text-slate-700 hover:text-slate-900 bg-slate-900/[0.04] hover:bg-slate-900/[0.08] border-slate-900/[0.08]'
                : 'text-white/85 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08]'
            }`}
            aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>

        {/* Mobile Drawer (Apple iOS Modal Sheet Style, WCAG 2.2 AA Focus Trap, Portaled to document.body) */}
        {mounted && mobileOpen && typeof document !== 'undefined' &&
          createPortal(
            <div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu"
              className={`fixed inset-0 z-[9999] backdrop-blur-3xl p-6 sm:p-8 flex flex-col justify-between lg:hidden animate-in fade-in duration-200 pointer-events-auto ${
                isLight ? 'bg-[#fcfbf9]/98 text-slate-900' : 'bg-[#050B17]/96 text-[#F4F7FA]'
              }`}
            >
              {/* Drawer Header */}
              <div
                className={`flex items-center justify-between border-b pb-4 ${
                  isLight ? 'border-slate-200' : 'border-white/[0.08]'
                }`}
              >
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center"
                >
                  <Image
                    src={isLight ? '/brand/logo.svg' : '/brand/logo-white.svg'}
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
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#22A9A2] ${
                    isLight
                      ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 hover:text-slate-900'
                      : 'bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.08] text-white/80 hover:text-white'
                  }`}
                  aria-label="Close navigation"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Drawer Links (Grouped matching V2 Site Index) */}
              <nav className="flex-1 py-4 overflow-y-auto grid gap-6 sm:grid-cols-2">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label} className="space-y-2">
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`inline-flex items-center gap-2 text-base font-medium transition-colors ${
                          isLight
                            ? pathname === item.href
                              ? 'text-[#00857b]'
                              : 'text-slate-900 hover:text-[#00857b]'
                            : pathname === item.href
                              ? 'text-[#54F0E4]'
                              : 'text-white hover:text-[#65DCD0]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className={`w-4 h-4 ${isLight ? 'text-[#00857b]' : 'text-[#54F0E4]'}`} />
                      </Link>
                    ) : (
                      <>
                        <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${isLight ? 'text-[#00857b]' : 'text-[#65DCD0]'}`}>
                          {item.label}
                        </p>
                        <ul className="space-y-1.5">
                          {item.items?.map((sub) => (
                            <li key={sub.label}>
                              <Link
                                href={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className={`block text-sm transition-colors ${
                                  isLight
                                    ? pathname === sub.href
                                      ? 'text-[#00857b] font-medium'
                                      : 'text-slate-600 hover:text-slate-900'
                                    : pathname === sub.href
                                      ? 'text-[#54F0E4] font-medium'
                                      : 'text-slate-300 hover:text-white'
                                }`}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                          {item.label === 'Our offerings' && (
                            <li className="pt-1">
                              <Link
                                href="/services"
                                onClick={() => setMobileOpen(false)}
                                className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                                  isLight ? 'text-[#00857b] hover:text-[#006e65]' : 'text-[#54F0E4] hover:text-white'
                                }`}
                              >
                                <span>Explore more services</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </li>
                          )}
                        </ul>
                      </>
                    )}
                  </div>
                ))}
              </nav>

              {/* Drawer Footer */}
              <div className={`pt-4 border-t space-y-4 ${isLight ? 'border-slate-200' : 'border-white/[0.08]'}`}>
                <div className="flex items-center justify-between">
                  {/* Spotlight Search button in drawer */}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setTimeout(openCommandPalette, 150);
                    }}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium transition-colors ${
                      isLight
                        ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-white/70'
                    }`}
                  >
                    <Search className={`w-3.5 h-3.5 ${isLight ? 'text-slate-500' : 'text-white/50'}`} />
                    <span>Search</span>
                    <kbd
                      className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                        isLight ? 'bg-white text-slate-500 border border-slate-200' : 'bg-white/[0.06] text-white/50'
                      }`}
                    >
                      ⌘K
                    </kbd>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href="https://partnerfinder.sap.com/profile/0001722919"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center px-2.5 py-1.5 rounded-lg border ${
                        isLight ? 'bg-slate-100 border-slate-200' : 'bg-white/[0.04] border-white/[0.08]'
                      }`}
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
                      className={`p-2 rounded-lg border transition-colors ${
                        isLight
                          ? 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                          : 'bg-white/[0.04] border-white/[0.08] text-white/70 hover:text-white'
                      }`}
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
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-b from-[#22A9A2] to-[#1C8D87] hover:from-[#27BCB4] hover:to-[#209B95] text-white text-sm font-semibold tracking-normal border border-[#42D9CC]/35 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_1px_3px_rgba(0,0,0,0.3)] transition-all duration-150"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>,
            document.body
          )}
        {/* Right Controls */}
      </header>

      {mounted && announcement && !announcementDismissed && (
        <div
          role="region"
          aria-label="Site announcement"
          className={`fixed top-[68px] left-1/2 -translate-x-1/2 z-30 max-w-2xl w-[calc(100%-2rem)] px-3.5 py-2 rounded-full backdrop-blur-xl shadow-lg flex items-center justify-between gap-3 text-xs pointer-events-auto border ${
            isLight
              ? 'bg-white/95 border-[#22A9A2]/30 text-slate-700'
              : 'bg-[#081426]/92 border-[#22A9A2]/35 text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0 truncate">
            <span className={`inline-block w-2 h-2 rounded-full shrink-0 ${isLight ? 'bg-[#22A9A2]' : 'bg-[#54F0E4]'}`} />
            <span className={`font-semibold shrink-0 ${isLight ? 'text-slate-900' : 'text-white'}`}>{announcement.title}</span>
            <span className={`truncate ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>{announcement.content}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {announcement.link && (
              <Link
                href={announcement.link}
                className={`font-semibold underline-offset-2 hover:underline ${
                  isLight ? 'text-[#00857b] hover:text-[#006e65]' : 'text-[#54F0E4] hover:text-white'
                }`}
              >
                {announcement.linkText || 'View'}
              </Link>
            )}
            <button
              type="button"
              onClick={() => setAnnouncementDismissed(true)}
              className={`p-0.5 cursor-pointer ${isLight ? 'text-slate-400 hover:text-slate-700' : 'text-slate-400 hover:text-white'}`}
              aria-label="Dismiss announcement"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
