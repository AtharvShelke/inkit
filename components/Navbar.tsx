'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Sparkles, 
  Layers, 
  Cpu, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  Search,
  Building2,
  Globe2
} from 'lucide-react';
import { getReducedMotion, GSAP_EASE, MOTION } from '@/lib/motion';
import { usePageTransition } from '@/components/transition';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const SERVICES_ITEMS = [
  {
    title: 'SAP S/4HANA Cloud',
    desc: 'Clean Core ERP migration, Greenfield & Brownfield delivery.',
    href: '/services/sap-s-4-hana',
    icon: Layers,
    color: 'text-teal-600 bg-teal-500/10',
  },
  {
    title: 'SAP Joule & Business AI',
    desc: 'Enterprise generative AI copilot grounded in SAP data.',
    href: '/services/sap-joule-service',
    icon: Sparkles,
    color: 'text-blue-600 bg-blue-500/10',
  },
  {
    title: 'SAP CX & Commerce',
    desc: 'Sales Cloud, Service Cloud, Emarsys MarTech & CDP.',
    href: '/services/sap-sales-service-cloud',
    icon: Users,
    color: 'text-teal-600 bg-teal-500/10',
  },
  {
    title: 'SAP BTP Innovation Hub',
    desc: 'Side-by-side cloud extensions, API mesh & integrations.',
    href: '/services/sap-btp-service',
    icon: Cpu,
    color: 'text-teal-600 bg-teal-500/10',
  },
  {
    title: 'PeopleSoft & Payroll CoE',
    desc: 'Campus Solutions, STP Phase 2 & Continuous Delivery.',
    href: '/services/peoplesoft',
    icon: ShieldCheck,
    color: 'text-emerald-700 bg-emerald-500/10',
  },
];

const emptySubscribe = () => () => {};

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const hamburgerButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(true);
  const [isCompacted, setIsCompacted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const magneticCtaRef = useRef<HTMLAnchorElement>(null);
  const magneticSettersRef = useRef<{
    element: HTMLAnchorElement;
    x: (value: number) => void;
    y: (value: number) => void;
  } | null>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [prevPathname, setPrevPathname] = useState(pathname);
  const { stage } = usePageTransition();
  const [prevStage, setPrevStage] = useState(stage);

  if (prevStage !== stage) {
    setPrevStage(stage);
    if (stage === 'navigating_out' || stage === 'covering') {
      setMobileMenuOpen(false);
      setServicesOpen(false);
      setAboutOpen(false);
    }
  }

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setAboutOpen(false);
  }

  // GSAP + Lenis / ScrollTrigger hide on scroll down, show on scroll up, compact after 80px
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let isMounted = true;
    let st: ScrollTrigger | null = null;

    const initScrollTrigger = () => {
      st = ScrollTrigger.create({
        start: 'top top',
        end: 999999,
        onUpdate: (self) => {
          if (!isMounted) return;
          const scrollY = self.scroll();

          // Compact after 80px
          setIsCompacted(scrollY > 80);

          // Hide on scroll down, reveal on scroll up
          if (scrollY > 100) {
            if (self.direction === 1) {
              setIsVisible(false);
            } else if (self.direction === -1) {
              setIsVisible(true);
            }
          } else {
            setIsVisible(true);
          }
        },
      });
    };

    initScrollTrigger();

    return () => {
      isMounted = false;
      if (st) st.kill();
    };
  }, []);

  // GSAP translate animation for header
  useEffect(() => {
    if (!headerRef.current) return;
    const isReduced = getReducedMotion();

    gsap.to(headerRef.current, {
      y: isVisible ? 0 : -96,
      duration: isReduced ? 0.01 : MOTION.durations.base,
      ease: GSAP_EASE.smooth,
      overwrite: 'auto',
    });
  }, [isVisible]);

  // First-load interface entrance runs on the inner nav, leaving the header's
  // scroll-driven position animation on its outer wrapper.
  useEffect(() => {
    const nav = headerRef.current?.querySelector('nav');
    if (!nav || getReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        nav,
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: MOTION.durations.deliberate, delay: 0.06, ease: GSAP_EASE.smooth }
      );
    }, headerRef);

    return () => context.revert();
  }, []);

  useEffect(() => () => {
    const element = magneticSettersRef.current?.element;
    if (element) gsap.killTweensOf(element, 'x,y');
    magneticSettersRef.current = null;
  }, []);

  // Mobile menu focus trap and ESC key listener
  useEffect(() => {
    if (!mobileMenuOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        hamburgerButtonRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Command palette search trigger
  const handleSearchClick = useCallback(() => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
  }, []);

  // Magnetic hover handler
  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (getReducedMotion()) return;
    const element = magneticCtaRef.current ?? e.currentTarget;
    if (magneticSettersRef.current?.element !== element) {
      magneticSettersRef.current = {
        element,
        x: gsap.quickTo(element, 'x', { duration: MOTION.durations.base, ease: GSAP_EASE.smooth }),
        y: gsap.quickTo(element, 'y', { duration: MOTION.durations.base, ease: GSAP_EASE.smooth }),
      };
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    magneticSettersRef.current.x(x);
    magneticSettersRef.current.y(y);
  };

  const handleMagneticLeave = () => {
    magneticSettersRef.current?.x(0);
    magneticSettersRef.current?.y(0);
  };

  // Ink ripple on click
  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { id: Date.now(), x, y };
    setRipples((prev) => [...prev.slice(-2), newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  // Active state checkers
  const isServicesActive = pathname?.startsWith('/services');
  const isProductsActive = pathname?.startsWith('/products');
  const isCasesActive = pathname?.startsWith('/case-study');
  const isAboutActive = pathname?.startsWith('/about-us') || pathname?.startsWith('/gcc');
  const isInsightsActive = pathname?.startsWith('/blog');

  // On homepage ('/'), the Imprint experience has its own .main-header in .cinematic-container
  if (pathname === '/') return null;

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none flex justify-center will-change-transform"
    >
      <nav
        aria-label="Main Navigation"
        className={`container-ink pointer-events-auto rounded-full backdrop-blur-2xl border transition-all duration-300 flex items-center justify-between ${
          isCompacted
            ? 'h-14 bg-[#030712]/92 border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.50)]'
            : 'h-14 lg:h-16 bg-[#030712]/80 border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.36)]'
        }`}
      >
        {/* Left: Official brand logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 py-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full"
        >
          <Image
            src="/brand/logo-white.svg"
            alt="Ink IT Solutions"
            width={178}
            height={43}
            priority
            unoptimized
            className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-9 lg:h-10"
          />
        </Link>

        {/* Centre: 5 Desktop Links in Sentence Case */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {/* 1. Services (Mega menu) */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              onFocus={() => setServicesOpen(true)}
              className={`relative flex items-center gap-1 px-3.5 py-2 text-[15px] font-sans font-medium whitespace-nowrap rounded-full transition-colors min-h-[44px] ${
                isServicesActive ? 'text-[#38E8DB]' : 'text-slate-300 hover:text-white'
              }`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#38E8DB]' : 'text-slate-400'
                }`}
              />
              {isServicesActive && (
                <motion.div
                  layoutId="navbar-active-indicator"
                  className="absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-[#22A9A2] rounded-full shadow-[0_0_8px_rgba(34,169,162,0.6)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            {/* Services 2-Column Mega Menu (Dark Frosted Glass) */}
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-full left-0 mt-2 w-[560px] max-w-[90vw] p-3 rounded-3xl bg-[#0B1928]/95 border border-[#94becd]/20 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.70)] backdrop-blur-2xl grid grid-cols-2 gap-2 z-50 text-white"
                  role="menu"
                  aria-label="Services Mega Menu"
                >
                  <div className="space-y-1.5">
                    {SERVICES_ITEMS.slice(0, 3).map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-white/5 transition-colors group"
                      >
                        <div className={`p-2 rounded-xl shrink-0 ${item.color}`}>
                          <item.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#F4F7F6] group-hover:text-[#38E8DB] transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-slate-400 leading-tight mt-0.5">
                            {item.desc}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="space-y-1.5 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      {SERVICES_ITEMS.slice(3).map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-white/5 transition-colors group"
                        >
                          <div className={`p-2 rounded-xl shrink-0 ${item.color}`}>
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#F4F7F6] group-hover:text-[#38E8DB] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-400 leading-tight mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <Link
                      href="/services"
                      role="menuitem"
                      className="flex items-center justify-between p-3 rounded-2xl bg-[#08302A]/80 hover:bg-[#0A3D35] border border-[#22A9A2]/30 transition-colors group"
                    >
                      <div>
                        <span className="text-xs font-bold text-[#38E8DB] block">
                          Explore services
                        </span>
                        <span className="text-xs text-slate-300 block">
                          Full enterprise cloud matrix
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#38E8DB] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Products */}
          <Link
            href="/products"
            className={`relative px-3.5 py-2 text-[15px] font-sans font-medium whitespace-nowrap rounded-full transition-colors min-h-[44px] flex items-center ${
              isProductsActive ? 'text-[#38E8DB]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Products</span>
            {isProductsActive && (
              <motion.div
                layoutId="navbar-active-indicator"
                className="absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-[#22A9A2] rounded-full shadow-[0_0_8px_rgba(34,169,162,0.6)]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </Link>

          {/* 3. Case studies */}
          <Link
            href="/case-study"
            className={`relative px-3.5 py-2 text-[15px] font-sans font-medium whitespace-nowrap rounded-full transition-colors min-h-[44px] flex items-center ${
              isCasesActive ? 'text-[#38E8DB]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Case studies</span>
            {isCasesActive && (
              <motion.div
                layoutId="navbar-active-indicator"
                className="absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-[#22A9A2] rounded-full shadow-[0_0_8px_rgba(34,169,162,0.6)]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </Link>

          {/* 4. About (with GCC Hub under About) */}
          <div
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              onClick={() => setAboutOpen(!aboutOpen)}
              onFocus={() => setAboutOpen(true)}
              className={`relative flex items-center gap-1 px-3.5 py-2 text-[15px] font-sans font-medium whitespace-nowrap rounded-full transition-colors min-h-[44px] ${
                isAboutActive ? 'text-[#38E8DB]' : 'text-slate-300 hover:text-white'
              }`}
              aria-expanded={aboutOpen}
              aria-haspopup="true"
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  aboutOpen ? 'rotate-180 text-[#38E8DB]' : 'text-slate-400'
                }`}
              />
              {isAboutActive && (
                <motion.div
                  layoutId="navbar-active-indicator"
                  className="absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-[#22A9A2] rounded-full shadow-[0_0_8px_rgba(34,169,162,0.6)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            {/* About Dropdown with GCC Hub (Dark Frosted Glass) */}
            <AnimatePresence>
              {aboutOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-full left-0 mt-2 w-64 p-2.5 rounded-3xl bg-[#0B1928]/95 border border-[#94becd]/20 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.70)] backdrop-blur-2xl space-y-1 z-50 text-white"
                  role="menu"
                  aria-label="About Menu"
                >
                  <Link
                    href="/about-us"
                    role="menuitem"
                    className="flex items-center gap-2.5 p-2.5 rounded-2xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="p-2 rounded-xl bg-teal-500/10 text-[#38E8DB]">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#F4F7F6] group-hover:text-[#38E8DB] transition-colors">
                        About us
                      </div>
                      <div className="text-xs text-slate-400">
                        Heritage &amp; leadership
                      </div>
                    </div>
                  </Link>

                  <Link
                    href="/gcc"
                    role="menuitem"
                    className="flex items-center gap-2.5 p-2.5 rounded-2xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="p-2 rounded-xl bg-forest-700/20 text-[#38E8DB]">
                      <Globe2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#F4F7F6] group-hover:text-[#38E8DB] transition-colors">
                        GCC Hub
                      </div>
                      <div className="text-xs text-slate-400">
                        Global delivery competency
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 5. Insights */}
          <Link
            href="/blog"
            className={`relative px-3.5 py-2 text-[15px] font-sans font-medium whitespace-nowrap rounded-full transition-colors min-h-[44px] flex items-center ${
              isInsightsActive ? 'text-[#38E8DB]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Insights</span>
            {isInsightsActive && (
              <motion.div
                layoutId="navbar-active-indicator"
                className="absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-[#22A9A2] rounded-full shadow-[0_0_8px_rgba(34,169,162,0.6)]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </Link>
        </div>

        {/* Right: Search + Get in touch CTA + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Button with Tooltip (⌘K) */}
          <div className="relative group">
            <button
              onClick={handleSearchClick}
              data-cursor="Open"
              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              aria-label="Search site (⌘K)"
            >
              <Search className="w-4 h-4" />
            </button>
            <div
              role="tooltip"
              className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1 bg-slate-900 border border-white/10 text-white text-xs font-sans rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity whitespace-nowrap z-50 flex items-center gap-1.5"
            >
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 bg-white/20 rounded text-xs font-mono">⌘K</kbd>
            </div>
          </div>

          {/* Primary CTA: "Get in touch" with magnetic hover & ink-fill ripple */}
          <Link
            ref={magneticCtaRef}
            href="/contact-us"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            onPointerDown={handlePointerDown}
            className="hidden sm:inline-flex relative overflow-hidden items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-sans font-bold text-sm whitespace-nowrap shadow-[0_0_20px_rgba(34,169,162,0.35)] border-t border-white/20 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,169,162,0.50)] min-h-[44px] group will-change-transform"
          >
            {/* Ink ripple expansion from click point */}
            {ripples.map((ripple) => (
              <span
                key={ripple.id}
                className="absolute pointer-events-none rounded-full bg-black/25 animate-ink-ripple"
                style={{ left: ripple.x, top: ripple.y }}
              />
            ))}
            <span className="relative z-10 font-bold tracking-wide">Get in touch</span>
            <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          {/* Mobile Hamburger Button (<1024px) */}
          <button
            ref={hamburgerButtonRef}
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            aria-label="Open mobile navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Sheet (<1024px) via Portal to body */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                ref={drawerRef}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 z-50 bg-[#050B17]/98 backdrop-blur-3xl pointer-events-auto flex flex-col justify-between p-6 sm:p-8 text-[#F4F7FA]"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile Navigation Menu"
              >
                {/* Sheet Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <Image
                      src="/brand/logo-white.svg"
                      alt="Ink IT Solutions"
                      width={150}
                      height={36}
                      priority
                      unoptimized
                      className="h-8 w-auto object-contain"
                    />
                  </Link>

                  <button
                    ref={closeButtonRef}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Staggered Navigation Links (0.05s) */}
                <motion.nav
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: {
                        staggerChildren: getReducedMotion() ? 0 : 0.05,
                      },
                    },
                  }}
                  initial="hidden"
                  animate="show"
                  className="py-8 flex flex-col gap-2 overflow-y-auto"
                >
                  {[
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services' },
                    { label: 'Products', href: '/products' },
                    { label: 'Case studies', href: '/case-study' },
                    { label: 'About us', href: '/about-us' },
                    { label: 'GCC Hub', href: '/gcc' },
                    { label: 'Insights', href: '/blog' },
                  ].map((item) => (
                    <motion.div
                      key={item.href}
                      variants={{
                        hidden: { opacity: 0, x: -16 },
                        show: { opacity: 1, x: 0 },
                      }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between py-3 px-4 rounded-2xl text-xl font-display font-bold text-[#F4F7FA] hover:bg-[#102432] hover:text-[#65DCD0] transition-colors min-h-[44px]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-5 h-5 text-slate-400" />
                      </Link>
                    </motion.div>
                  ))}
                </motion.nav>

                {/* Sheet Footer with Search & Get in Touch CTA */}
                <div className="border-t border-white/10 pt-6 space-y-4">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleSearchClick();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-white/10 text-sm font-medium text-slate-300 hover:bg-white/5 transition-colors min-h-[44px]"
                  >
                    <Search className="w-4 h-4 text-[#22A9A2]" />
                    <span>Search (⌘K)</span>
                  </button>

                  <Link
                    href="/contact-us"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-base shadow-[0_0_20px_rgba(34,169,162,0.35)] transition-colors min-h-[44px]"
                  >
                    <span>Get in touch</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
