'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ExternalLink, ArrowRight } from 'lucide-react';
import { scrollDirector } from './ScrollDirector';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNavIdx, setActiveNavIdx] = useState<number>(-1);
  const contactBtnRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const hamburgerBtnRef = useRef<HTMLButtonElement>(null);

  // Active navigation tracking based on scroll director
  useEffect(() => {
    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;
      if (scroll >= 0.16 && scroll <= 0.27) {
        setActiveNavIdx(1); // Our story
      } else if (scroll >= 0.31 && scroll <= 0.58) {
        setActiveNavIdx(0); // Our offerings
      } else {
        setActiveNavIdx(-1);
      }
    });
    return () => unsubscribe();
  }, []);

  // Magnetic hover pull (max 6px radius)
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

  const handleOfferingsClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    scrollDirector.scrollToChapter(2); // Chapter 3: Capabilities (targetScroll 0.38)
  }, []);

  const handleStoryClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    scrollDirector.scrollToChapter(1); // Chapter 2: Welcome / Story (targetScroll 0.20)
  }, []);

  // Drawer focus trap & ESC listener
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

  return (
    <header className="main-header w-full flex items-center justify-between py-4 sm:py-5 pointer-events-auto z-20 relative">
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
          className="h-6 sm:h-7 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
        />
      </Link>

      {/* Centre Nav (Desktop) */}
      <nav
        aria-label="Experience Navigation"
        className="hidden md:flex items-center gap-6 px-5 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/[0.08]"
      >
        <Link
          href="/services"
          onClick={handleOfferingsClick}
          className={`relative text-[11px] lg:text-[12px] uppercase tracking-[1.8px] font-medium transition-colors duration-200 py-1 ${
            activeNavIdx === 0 ? 'text-[#65DCD0]' : 'text-slate-300 hover:text-white'
          }`}
        >
          <span>Our offerings</span>
          <span
            className={`absolute bottom-0 left-0 h-[2px] bg-[#22A9A2] transition-all duration-300 ${
              activeNavIdx === 0 ? 'w-full' : 'w-0 hover:w-full'
            }`}
          />
        </Link>

        <span className="w-[3px] h-[3px] rounded-full bg-white/20" aria-hidden="true" />

        <Link
          href="/blog"
          className="relative text-[11px] lg:text-[12px] uppercase tracking-[1.8px] font-medium text-slate-300 hover:text-white transition-colors duration-200 py-1 group"
        >
          <span>Media</span>
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#22A9A2] transition-all duration-300 group-hover:w-full" />
        </Link>

        <span className="w-[3px] h-[3px] rounded-full bg-white/20" aria-hidden="true" />

        <Link
          href="/our-story"
          onClick={handleStoryClick}
          className={`relative text-[11px] lg:text-[12px] uppercase tracking-[1.8px] font-medium transition-colors duration-200 py-1 ${
            activeNavIdx === 1 ? 'text-[#65DCD0]' : 'text-slate-300 hover:text-white'
          }`}
        >
          <span>Our story</span>
          <span
            className={`absolute bottom-0 left-0 h-[2px] bg-[#22A9A2] transition-all duration-300 ${
              activeNavIdx === 1 ? 'w-full' : 'w-0 hover:w-full'
            }`}
          />
        </Link>

        <span className="w-[3px] h-[3px] rounded-full bg-white/20" aria-hidden="true" />

        <Link
          href="/gcc"
          className="relative text-[11px] lg:text-[12px] uppercase tracking-[1.8px] font-medium text-slate-300 hover:text-white transition-colors duration-200 py-1 group"
        >
          <span>CoE</span>
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#22A9A2] transition-all duration-300 group-hover:w-full" />
        </Link>
      </nav>

      {/* Right Side: Badges + Careers + Pill Contact Button */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* SAP Gold Partner badge */}
        <a
          href="https://partnerfinder.sap.com/profile/0001722919"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="SAP Gold Partner Profile"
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
          aria-label="Ink IT Solutions LinkedIn Profile"
          className="hidden lg:flex items-center text-slate-300 hover:text-white transition-colors"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.88a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
          </svg>
        </a>

        {/* Careers external link */}
        <a
          href="https://careers.inkitsolutions.com.au/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 text-[11px] lg:text-[12px] uppercase tracking-[1.5px] font-medium text-slate-300 hover:text-white transition-colors"
        >
          <span>Careers</span>
          <ExternalLink className="w-3 h-3 opacity-60" />
        </a>

        {/* Contact Pill Button */}
        <Link
          ref={contactBtnRef}
          href="/contact-us"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="hidden sm:inline-flex items-center gap-2.5 px-5 lg:px-6 py-2.5 rounded-full bg-white text-black text-[11px] lg:text-[12px] font-semibold uppercase tracking-[1px] shadow-sm hover:bg-[#f0f0f0] transition-colors duration-200 will-change-transform cursor-pointer"
        >
          <span>Contact</span>
          <span className="w-[5px] h-[5px] rounded-full bg-black inline-block" />
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          ref={hamburgerBtnRef}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-lg bg-white/5 border border-white/10"
          aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer (WCAG 2.2 AA Focus Trap, Modal Dialog) */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className="fixed inset-0 top-0 bg-[#050B17]/98 backdrop-blur-2xl z-50 p-6 flex flex-col justify-between md:hidden animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <Image
              src="/brand/logo-white.svg"
              alt="Ink IT Solutions"
              width={140}
              height={30}
              unoptimized
              className="h-6 w-auto object-contain"
            />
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

          <nav className="flex flex-col gap-6 py-8">
            <Link
              href="/services"
              onClick={(e) => {
                handleOfferingsClick(e);
                setMobileOpen(false);
              }}
              className="text-xl uppercase tracking-[2px] font-semibold text-white hover:text-[#22A9A2] transition-colors"
            >
              Our offerings
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="text-xl uppercase tracking-[2px] font-semibold text-white hover:text-[#22A9A2] transition-colors"
            >
              Media
            </Link>
            <Link
              href="/our-story"
              onClick={(e) => {
                handleStoryClick(e);
                setMobileOpen(false);
              }}
              className="text-xl uppercase tracking-[2px] font-semibold text-white hover:text-[#22A9A2] transition-colors"
            >
              Our story
            </Link>
            <Link
              href="/gcc"
              onClick={() => setMobileOpen(false)}
              className="text-xl uppercase tracking-[2px] font-semibold text-white hover:text-[#22A9A2] transition-colors"
            >
              Centre of Excellence (CoE)
            </Link>
            <a
              href="https://careers.inkitsolutions.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl uppercase tracking-[2px] font-semibold text-slate-300 hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <span>Careers</span>
              <ExternalLink className="w-4 h-4 opacity-70" />
            </a>
          </nav>

          <div className="pb-6 space-y-4 border-t border-white/10 pt-6">
            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#22A9A2] text-[#050B17] text-sm font-bold uppercase tracking-[1px]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
