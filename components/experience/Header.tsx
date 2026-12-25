'use client';

import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowRight, ArrowUpRight, Search, ChevronRight } from 'lucide-react';
import { openCommandPalette } from '../CommandPalette';
import { getReducedMotion } from '@/lib/motion';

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
    label: 'Services',
    href: '/services',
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
    label: 'Insights',
    items: [
      { label: 'Life at INK IT', href: '/life-at-inkit' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Blogs & Insights', href: '/blog' },
      { label: 'Case Studies', href: '/case-study' },
    ],
  },
  {
    label: 'Company',
    items: [
      { label: 'About us', href: '/about-us' },
      { label: 'Our story', href: '/our-story' },
    ],
  },
  {
    label: 'Products',
    href: '/products',
    items: [
      { label: 'Global Capability Centre', href: '/gcc' },
      { label: 'Products & IP', href: '/products' },
      { label: 'ChatInk', href: '/products/chatink' },
      { label: 'SAPBlox', href: '/products/sapblox' },
      { label: 'Documentation', href: '/docs' },
    ],
  },
  {
    label: 'Careers',
    href: '/careers',
  },
  {
    label: 'Industries',
    href: '/services#industries',
  },
];

export function Header() {
  const pathname = usePathname() || '/';
  const hideChrome = pathname.startsWith('/admin') || pathname.startsWith('/docs');
  const isHome = pathname === '/';
  const [navTheme, setNavTheme] = useState<'dark' | 'light'>(isHome ? 'dark' : 'light');
  const isLight = !isHome || navTheme === 'light';

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const openMenu = (label: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(label);
  };

  const scheduleCloseMenu = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
      closeTimeoutRef.current = null;
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);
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

  // Track scroll position to handle condensed state and dark-to-light inversion on `/`
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      setIsCondensed(scrollY > 40);

      if (!isHome) {
        setNavTheme('light');
        return;
      }

      const handoff = document.getElementById('handoff-sheet');
      if (handoff) {
        const top = handoff.getBoundingClientRect().top;
        setNavTheme(top <= 84 ? 'light' : 'dark');
      } else {
        setNavTheme(scrollY > window.innerHeight * 0.72 ? 'light' : 'dark');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isHome]);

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
      if (e.key === 'Escape') {
        navRef.current?.querySelector<HTMLElement>('button[aria-expanded="true"]')?.focus();
        setActiveDropdown(null);
      }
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
      {/* Subtle top edge scrim only on dark transparent hero */}
      {!isLight && (
        <div
          className="header-scrim pointer-events-none fixed top-0 left-0 right-0 h-[88px] z-35 transition-opacity duration-300"
          style={{
            background:
              'linear-gradient(to bottom, rgba(4, 11, 18, 0.56) 0%, rgba(4, 11, 18, 0) 100%)',
            opacity: isCondensed ? 0 : 1,
          }}
          aria-hidden="true"
        />
      )}

      {/* Soft page backdrop blur when full-width dropdown sheet is open */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.28, 0.11, 0.32, 1] }}
            onClick={() => setActiveDropdown(null)}
            className="hidden xl:block fixed inset-0 z-30 backdrop-blur-[12px] bg-black/15 pointer-events-auto"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header
        data-nav-theme={isLight ? 'light' : 'dark'}
        data-condensed={isCondensed ? 'true' : 'false'}
        data-open={activeDropdown ? 'true' : 'false'}
        onMouseLeave={scheduleCloseMenu}
        className={`enterprise-header apple-header site-header main-header fixed top-0 left-0 right-0 z-40 w-full h-[52px] flex items-center justify-center pointer-events-auto transition-colors duration-300 ${
          isLight
            ? 'bg-[rgba(251,251,253,0.8)] border-b border-[rgba(0,0,0,0.06)]'
            : activeDropdown || isCondensed
              ? 'bg-[rgba(12,16,20,0.72)] border-b border-[rgba(255,255,255,0.08)]'
              : 'bg-[rgba(4,11,18,0.22)] border-b border-transparent'
        }`}
      >
        <div className="w-full max-w-[1080px] h-full px-5 sm:px-6 flex items-center justify-between gap-6">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 opacity-90 hover:opacity-100 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-sm"
            aria-label="Ink IT Solutions Homepage"
          >
            <Image
              src={isLight ? '/brand/logo.svg' : '/brand/logo-white.svg'}
              alt="Ink IT Solutions"
              width={132}
              height={26}
              priority
              unoptimized
              className="w-auto h-[23px] object-contain"
            />
          </Link>

          {/* Center: Apple-like single-row links */}
          <nav
            ref={navRef}
            aria-label="Main Navigation"
            className="hidden xl:flex items-center justify-center gap-9"
          >
            {NAV_ITEMS.map((item) => {
              if (item.href && !item.items) {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={() => {
                      if (closeTimeoutRef.current) {
                        window.clearTimeout(closeTimeoutRef.current);
                        closeTimeoutRef.current = null;
                      }
                      setActiveDropdown(null);
                    }}
                    className={`text-[13px] leading-none tracking-[-0.01em] whitespace-nowrap transition-opacity duration-200 py-2 ${
                      isLight
                        ? active
                          ? 'text-[#1d1d1f] font-medium opacity-100'
                          : 'text-[#1d1d1f] font-normal opacity-75 hover:opacity-100'
                        : active
                          ? 'text-white font-medium opacity-100'
                          : 'text-[#f5f5f7] font-normal opacity-80 hover:opacity-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = activeDropdown === item.label;
              const isOfferings = item.label === 'Services';
              const hasActiveSub =
                (item.href &&
                  (pathname === item.href || pathname.startsWith(`${item.href}/`))) ||
                item.items?.some(
                  (sub) => pathname === sub.href || pathname.startsWith(`${sub.href}/`)
                );

              return (
                <div
                  key={item.label}
                  className="h-full flex items-center"
                  onMouseEnter={() => openMenu(item.label)}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => setActiveDropdown(null)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1 text-[13px] leading-none tracking-[-0.01em] whitespace-nowrap cursor-pointer transition-opacity duration-200 py-2 ${
                        isLight
                          ? isOpen || hasActiveSub
                            ? 'text-[#1d1d1f] font-medium opacity-100'
                            : 'text-[#1d1d1f] font-normal opacity-75 hover:opacity-100'
                          : isOpen || hasActiveSub
                            ? 'text-white font-medium opacity-100'
                            : 'text-[#f5f5f7] font-normal opacity-80 hover:opacity-100'
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setActiveDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className={`inline-flex items-center gap-1 text-[13px] leading-none tracking-[-0.01em] whitespace-nowrap cursor-pointer transition-opacity duration-200 py-2 ${
                        isLight
                          ? isOpen || hasActiveSub
                            ? 'text-[#1d1d1f] font-medium opacity-100'
                            : 'text-[#1d1d1f] font-normal opacity-75 hover:opacity-100'
                          : isOpen || hasActiveSub
                            ? 'text-white font-medium opacity-100'
                            : 'text-[#f5f5f7] font-normal opacity-80 hover:opacity-100'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  )}

                  {/* Full-width Apple dropdown curtain */}
                  <AnimatePresence>
                    {isOpen && item.items && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: [0.28, 0.11, 0.32, 1] }}
                        onMouseEnter={() => openMenu(item.label)}
                        onMouseLeave={scheduleCloseMenu}
                        className={`apple-curtain fixed left-0 right-0 top-[52px] z-50 border-b ${
                          isLight
                            ? 'bg-[#fbfbfd]/95 border-[rgba(0,0,0,0.08)] text-[#1d1d1f]'
                            : 'bg-[#0b1117]/95 border-[rgba(255,255,255,0.1)] text-[#f5f5f7]'
                        }`}
                      >
                        <div className="w-full max-w-[1080px] mx-auto px-6 py-10 grid grid-cols-12 gap-8">
                          <div className="col-span-7">
                            <span
                              className={`block text-[12px] font-medium tracking-[0.02em] mb-4 ${
                                isLight ? 'text-[#6e6e73]' : 'text-[#86868b]'
                              }`}
                            >
                              Explore {item.label}
                            </span>
                            <div
                              className={
                                isOfferings
                                  ? 'grid grid-cols-2 gap-x-8 gap-y-2.5'
                                  : 'flex flex-col gap-2.5'
                              }
                            >
                              {item.items.map((sub, subIdx) => {
                                const subActive = pathname === sub.href;
                                return (
                                  <motion.div
                                    key={sub.label}
                                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                      duration: 0.24,
                                      delay: reducedMotion ? 0 : subIdx * 0.02,
                                      ease: [0.28, 0.11, 0.32, 1],
                                    }}
                                  >
                                    <Link
                                      href={sub.href}
                                      onClick={() => setActiveDropdown(null)}
                                      className={`group inline-flex items-center gap-1.5 tracking-[-0.02em] transition-opacity duration-150 ${
                                        isOfferings ? 'text-[17px] font-semibold leading-snug' : 'text-[22px] font-semibold leading-tight'
                                      } ${
                                        isLight
                                          ? subActive
                                            ? 'text-[#08766e]'
                                            : 'text-[#1d1d1f] hover:opacity-65'
                                          : subActive
                                            ? 'text-[#65dcd0]'
                                            : 'text-[#f5f5f7] hover:opacity-70'
                                      }`}
                                    >
                                      <span>{sub.label}</span>
                                    </Link>
                                  </motion.div>
                                );
                              })}
                            </div>
                          </div>

                          <div
                            className={`col-span-5 pl-8 border-l flex flex-col justify-between ${
                              isLight ? 'border-[rgba(0,0,0,0.08)]' : 'border-[rgba(255,255,255,0.1)]'
                            }`}
                          >
                            <div>
                              <span
                                className={`block text-[12px] font-medium tracking-[0.02em] mb-3 ${
                                  isLight ? 'text-[#6e6e73]' : 'text-[#86868b]'
                                }`}
                              >
                                Quick Links
                              </span>
                              <div className="flex flex-col gap-2.5">
                                <Link
                                  href="/services"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`text-[14px] font-medium hover:underline underline-offset-4 ${
                                    isLight ? 'text-[#1d1d1f]' : 'text-[#f5f5f7]'
                                  }`}
                                >
                                  All enterprise services
                                </Link>
                                <Link
                                  href="/case-study"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`text-[14px] font-medium hover:underline underline-offset-4 ${
                                    isLight ? 'text-[#1d1d1f]' : 'text-[#f5f5f7]'
                                  }`}
                                >
                                  Client case studies
                                </Link>
                                <Link
                                  href="/contact-us?mode=consultation"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`text-[14px] font-medium hover:underline underline-offset-4 ${
                                    isLight ? 'text-[#08766e]' : 'text-[#65dcd0]'
                                  }`}
                                >
                                  Talk to an architect
                                </Link>
                              </div>
                            </div>

                            <p
                              className={`text-[12px] leading-relaxed max-w-[34ch] mt-6 ${
                                isLight ? 'text-[#6e6e73]' : 'text-[#86868b]'
                              }`}
                            >
                              SAP Gold &amp; Oracle Enterprise Partner helping organisations build resilient clean-core systems since 2014.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right: Bare Apple-style Search Icon + Compact Contact Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={openCommandPalette}
              className={`inline-flex items-center justify-center w-8 h-8 cursor-pointer transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-full ${
                isLight
                  ? 'text-[#1d1d1f] opacity-75 hover:opacity-100'
                  : 'text-[#f5f5f7] opacity-80 hover:opacity-100'
              }`}
              aria-label="Search (⌘K / Ctrl+K)"
              title="Search (⌘K)"
            >
              <Search className="w-[15px] h-[15px] stroke-[1.75]" />
            </button>

            <Link
              ref={contactBtnRef}
              href="/contact-us?mode=consultation"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={`apple-cta hidden sm:inline-flex items-center h-[30px] px-4 rounded-full text-[12px] font-medium leading-none tracking-[-0.01em] whitespace-nowrap transition-opacity duration-200 cursor-pointer hover:opacity-90 ${
                isLight
                  ? 'bg-[#1d1d1f] text-white'
                  : 'bg-[#f5f5f7] text-[#1d1d1f]'
              }`}
            >
              Contact
            </Link>

            {/* Mobile Hamburger Button (<1280px) */}
            <button
              ref={hamburgerBtnRef}
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`xl:hidden w-9 h-9 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-full transition-opacity ${
                isLight
                  ? 'text-[#1d1d1f] opacity-85 hover:opacity-100'
                  : 'text-[#f5f5f7] opacity-90 hover:opacity-100'
              }`}
              aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5 stroke-[1.75]" /> : <Menu className="w-5 h-5 stroke-[1.75]" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (Apple iOS Modal Sheet Style, WCAG 2.2 AA Focus Trap, Portaled to document.body) */}
        {mounted && mobileOpen && typeof document !== 'undefined' &&
          createPortal(
            <div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu"
              className={`fixed inset-0 z-[9999] backdrop-blur-3xl p-6 sm:p-8 flex flex-col justify-between xl:hidden animate-in fade-in duration-200 pointer-events-auto ${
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
                    {item.href && !item.items ? (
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
                        {item.href ? (
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] hover:underline ${isLight ? 'text-[#08766e]' : 'text-[#65DCD0]'}`}
                          >
                            <span>{item.label}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        ) : (
                          <p className={`text-[12px] font-semibold uppercase tracking-[0.08em] ${isLight ? 'text-[#08766e]' : 'text-[#65DCD0]'}`}>
                            {item.label}
                          </p>
                        )}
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
                          {item.label === 'Services' && (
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
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#08766E] hover:bg-[#065E57] text-white text-sm font-semibold transition-colors duration-150"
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
          className={`enterprise-announcement fixed top-[64px] left-1/2 -translate-x-1/2 z-30 max-w-2xl w-[calc(100%-2rem)] px-4 py-2 rounded-full backdrop-blur-xl shadow-lg flex items-center justify-between gap-3 text-xs pointer-events-auto border ${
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
