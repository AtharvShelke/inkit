'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { scrollDirector } from './ScrollDirector';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const contactBtnRef = useRef<HTMLAnchorElement>(null);

  // Magnetic hover pull (T8, 6px radius max)
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = contactBtnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const pullX = Math.max(-6, Math.min(6, x * 0.15));
    const pullY = Math.max(-6, Math.min(6, y * 0.2));
    el.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.05)`;
  };

  const handleMouseLeave = () => {
    const el = contactBtnRef.current;
    if (!el) return;
    el.style.transform = 'translate(0px, 0px) scale(1)';
  };

  const handleOfferingsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollDirector.scrollToChapter(2); // Chapter 3: Discover What We Do (targetScroll 0.38)
  };

  const handleStoryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollDirector.scrollToChapter(1); // Chapter 2: Welcome / Our story (targetScroll 0.20)
  };

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="main-header w-full flex items-center justify-between py-5 pointer-events-auto z-20 relative">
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
          className="h-7 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
        />
      </Link>

      {/* Centre Nav (Desktop) */}
      <nav
        aria-label="Experience Navigation"
        className="hidden md:flex items-center gap-6"
      >
        <Link
          href="/services"
          onClick={handleOfferingsClick}
          className="relative text-[12px] uppercase tracking-[2px] font-medium text-white transition-colors duration-200 group py-1"
        >
          <span>Our offerings</span>
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#22A9A2] transition-all duration-300 group-hover:w-full" />
        </Link>

        <span className="w-[3px] h-[3px] rounded-full bg-white/20" aria-hidden="true" />

        <Link
          href="/blog"
          className="relative text-[12px] uppercase tracking-[2px] font-medium text-white transition-colors duration-200 group py-1"
        >
          <span>Media</span>
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#22A9A2] transition-all duration-300 group-hover:w-full" />
        </Link>

        <span className="w-[3px] h-[3px] rounded-full bg-white/20" aria-hidden="true" />

        <Link
          href="/our-story"
          onClick={handleStoryClick}
          className="relative text-[12px] uppercase tracking-[2px] font-medium text-white transition-colors duration-200 group py-1"
        >
          <span>Our story</span>
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#22A9A2] transition-all duration-300 group-hover:w-full" />
        </Link>

        <span className="w-[3px] h-[3px] rounded-full bg-white/20" aria-hidden="true" />

        <Link
          href="/gcc"
          className="relative text-[12px] uppercase tracking-[2px] font-medium text-white transition-colors duration-200 group py-1"
        >
          <span>CoE</span>
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#22A9A2] transition-all duration-300 group-hover:w-full" />
        </Link>
      </nav>

      {/* Right Side: Badges + Careers + Pill Contact Button */}
      <div className="flex items-center gap-4 sm:gap-6">
        {/* SAP Gold Partner badge */}
        <a
          href="https://partnerfinder.sap.com/profile/0001722919"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="SAP Gold Partner Profile"
          className="hidden xl:flex items-center hover:opacity-80 transition-opacity"
        >
          <Image
            src="/brand/sap-gold-logo.png"
            alt="SAP Gold Partner"
            width={64}
            height={28}
            className="h-6 w-auto object-contain brightness-110"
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
          className="hidden sm:inline-block text-[12px] uppercase tracking-[1.5px] font-medium text-slate-300 hover:text-white transition-colors"
        >
          Careers
        </a>

        {/* Contact Pill Button */}
        <Link
          ref={contactBtnRef}
          href="/contact-us"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="hidden sm:inline-flex items-center gap-2.5 px-6 py-2.5 rounded-[20px] bg-white text-black text-[12px] font-semibold uppercase tracking-[1px] shadow-sm hover:bg-[#f0f0f0] transition-colors duration-200 will-change-transform"
        >
          <span>Contact</span>
          <span className="w-[6px] h-[6px] rounded-full border border-black inline-block" />
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-lg"
          aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[70px] bg-black/95 backdrop-blur-2xl z-50 p-6 flex flex-col justify-between md:hidden">
          <nav className="flex flex-col gap-6 py-6">
            <Link
              href="/services"
              onClick={(e) => {
                handleOfferingsClick(e);
                setMobileOpen(false);
              }}
              className="text-lg uppercase tracking-[2px] font-semibold text-white hover:text-[#22A9A2] transition-colors"
            >
              Our offerings
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="text-lg uppercase tracking-[2px] font-semibold text-white hover:text-[#22A9A2] transition-colors"
            >
              Media
            </Link>
            <Link
              href="/our-story"
              onClick={(e) => {
                handleStoryClick(e);
                setMobileOpen(false);
              }}
              className="text-lg uppercase tracking-[2px] font-semibold text-white hover:text-[#22A9A2] transition-colors"
            >
              Our story
            </Link>
            <Link
              href="/gcc"
              onClick={() => setMobileOpen(false)}
              className="text-lg uppercase tracking-[2px] font-semibold text-white hover:text-[#22A9A2] transition-colors"
            >
              CoE
            </Link>
            <a
              href="https://careers.inkitsolutions.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg uppercase tracking-[2px] font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Careers
            </a>
          </nav>

          <div className="pb-8 space-y-4">
            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[20px] bg-white text-black text-sm font-semibold uppercase tracking-[1px]"
            >
              <span>Contact</span>
              <span className="w-[6px] h-[6px] rounded-full border border-black inline-block" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
