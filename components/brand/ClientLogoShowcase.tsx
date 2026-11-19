'use client';

import React, { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play, Pause, LayoutGrid, Layers } from 'lucide-react';
import { VERIFIED_CLIENTS, EnterpriseClient } from '@/data/clients';

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface SectorSlide {
  id: string;
  number: string;
  badge: string;
  title: string;
  description: string;
  clientIds: string[];
}

const SECTOR_SLIDES: SectorSlide[] = [
  {
    id: 'tech-cloud',
    number: '01',
    badge: 'Technology & Enterprise IT',
    title: 'Global Technology & Digital Leaders',
    description: 'Tier-1 enterprise SAP integrations, multi-cloud platforms, and mission-critical enterprise architecture.',
    clientIds: ['deloitte', 'hitachi', 'fujitsu', 'nttdata', 'titan-ict', 'smartdubai'],
  },
  {
    id: 'consumer-retail',
    number: '02',
    badge: 'Consumer & Life Sciences',
    title: 'Enterprise Manufacturing & Retail',
    description: 'End-to-end customer experience, SAP Commerce Cloud, and resilient trans-Tasman supply chain orchestration.',
    clientIds: ['electrolux', 'essity', 'mccormick', 'sunpharma', 'dulux', 'spotlight'],
  },
  {
    id: 'infrastructure-logistics',
    number: '03',
    badge: 'Logistics & Infrastructure',
    title: 'Civil Infrastructure & Logistics',
    description: 'Enterprise asset tracking, operational visibility, and large-scale enterprise workflows.',
    clientIds: ['timberlink', 'winslow', 'ninjavan', 'freighter', 'adelaidecc'],
  },
  {
    id: 'government-healthcare',
    number: '04',
    badge: 'Public Sector & Health',
    title: 'Government, Health & Education',
    description: 'Trusted by national government agencies, healthcare networks, and universities for secure human capital systems.',
    clientIds: ['ausgov', 'deakin', 'vps', 'hirslanden', 'pathtech'],
  },
];

export function ClientLogoShowcase() {
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [viewMode, setViewMode] = useState<'slides' | 'all'>('slides');
  const [hoveredClientId, setHoveredClientId] = useState<string | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  // Map client lookup for fast access
  const clientMap = useRef(new Map<string, EnterpriseClient>());
  if (clientMap.current.size === 0) {
    VERIFIED_CLIENTS.forEach((c) => clientMap.current.set(c.id, c));
  }

  const activeSlide = SECTOR_SLIDES[currentSlideIdx];
  const slideClients = activeSlide.clientIds
    .map((id) => clientMap.current.get(id))
    .filter((c): c is EnterpriseClient => Boolean(c && c.logoSrc));

  const allClientsWithLogos = VERIFIED_CLIENTS.filter((c) => Boolean(c.logoSrc));

  const goToNextSlide = useCallback(() => {
    setCurrentSlideIdx((prev) => (prev + 1) % SECTOR_SLIDES.length);
  }, []);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlideIdx((prev) => (prev - 1 + SECTOR_SLIDES.length) % SECTOR_SLIDES.length);
  }, []);

  // 6-second auto-rotation for slides
  useEffect(() => {
    if (viewMode === 'all' || !isAutoPlaying || isPaused || reducedMotion) return;
    const interval = setInterval(() => {
      goToNextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [viewMode, isAutoPlaying, isPaused, reducedMotion, goToNextSlide]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      goToNextSlide();
    } else if (distance < -50) {
      goToPrevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrevSlide();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNextSlide();
    }
  };

  const renderClientTile = (client: EnterpriseClient) => {
    const isHovered = hoveredClientId === client.id;
    return (
      <div
        key={client.id}
        onMouseEnter={() => setHoveredClientId(client.id)}
        onMouseLeave={() => setHoveredClientId(null)}
        onFocus={() => {
          setHoveredClientId(client.id);
          setIsPaused(true);
        }}
        onBlur={() => {
          setHoveredClientId(null);
          setIsPaused(false);
        }}
        tabIndex={0}
        role="article"
        aria-label={`${client.name} — ${client.sector}`}
        className="group relative flex flex-col justify-between p-5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-[#22A9A2]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#22A9A2] cursor-default min-h-[148px]"
        style={{
          transform: isHovered && !reducedMotion ? 'translateY(-3px)' : 'none',
          boxShadow: isHovered
            ? '0 12px 28px -6px rgba(34, 169, 162, 0.22)'
            : 'none',
        }}
      >
        {/* Logo Visual Container */}
        <div className="relative w-full h-10 flex items-center justify-center">
          {client.logoSrc && (
            <Image
              src={client.logoSrc}
              alt={`${client.name} logo`}
              width={140}
              height={36}
              className="max-h-8 sm:max-h-9 w-auto object-contain transition-all duration-300 filter"
              style={{
                filter: isHovered
                  ? 'brightness(1.2) contrast(1.1) drop-shadow(0 0 10px rgba(101, 220, 208, 0.4))'
                  : 'grayscale(0.75) opacity(0.80)',
              }}
            />
          )}
        </div>

        {/* Client Metadata */}
        <div className="pt-3 border-t border-white/[0.06] space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-white group-hover:text-[#65DCD0] transition-colors truncate">
              {client.name}
            </span>
            <span className="text-xs text-slate-400 font-light shrink-0">
              {client.sector}
            </span>
          </div>

          {/* Testimonial or verified impact snippet */}
          {client.quoteSnippet ? (
            <p className="text-xs text-[#65DCD0]/90 italic line-clamp-1">
              “{client.quoteSnippet}”
            </p>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]/70" />
              <span>Verified Client</span>
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      id="enterprise-credentials"
      aria-label="Enterprise Client Showcase"
      className="relative w-full py-20 sm:py-28 bg-[#050B17] border-t border-white/10 overflow-hidden z-20"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Subtle Background Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(34, 169, 162, 0.18) 0%, transparent 70%)',
          filter: 'blur(56px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 relative z-10 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
            <span>Enterprise Credibility</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Trusted by Enterprises. Built for Impact.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            Delivering mission-critical cloud ERP, digital customer experience, and workforce transformation across tier-1 organizations globally.
          </p>
        </div>

        {/* Slide Controls & Taxonomy Tabs Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 pb-4 border-b border-white/10">
          {/* Sector Slide Selector Tabs */}
          <div
            role="tablist"
            aria-label="Enterprise Sector Slides"
            className="flex flex-wrap items-center gap-2"
          >
            {SECTOR_SLIDES.map((slide, idx) => {
              const isActive = viewMode === 'slides' && currentSlideIdx === idx;
              return (
                <button
                  key={slide.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`slide-panel-${slide.id}`}
                  onClick={() => {
                    setViewMode('slides');
                    setCurrentSlideIdx(idx);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#22A9A2]/15 text-white border border-[#22A9A2]/60 shadow-[0_0_16px_rgba(34,169,162,0.25)]'
                      : 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.08]'
                  }`}
                >
                  <span className="font-mono text-xs text-[#65DCD0]">{slide.number}</span>
                  <span>{slide.badge}</span>
                </button>
              );
            })}

            {/* View All Toggle Button */}
            <button
              onClick={() => setViewMode((prev) => (prev === 'all' ? 'slides' : 'all'))}
              aria-label={viewMode === 'all' ? 'Switch to interactive slides view' : 'View all 22 verified clients in grid'}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-white/20 text-white border border-white/30'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.08]'
              }`}
            >
              {viewMode === 'all' ? (
                <>
                  <Layers className="w-3.5 h-3.5 text-[#65DCD0]" />
                  <span>Slides View</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3.5 h-3.5 text-slate-400" />
                  <span>View All 22</span>
                </>
              )}
            </button>
          </div>

          {/* Slide Deck Actions & Navigation */}
          {viewMode === 'slides' && (
            <div className="flex items-center justify-between sm:justify-end gap-3">
              {/* Slide Counter in Mono */}
              <div className="text-xs font-mono text-slate-400 tracking-wider">
                <span className="text-white font-bold">{activeSlide.number}</span>
                <span className="mx-1 text-slate-500">/</span>
                <span>04</span>
              </div>

              {/* Pause / Resume Auto-Play (WCAG 2.2 AA) */}
              <button
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] transition-colors cursor-pointer"
                aria-label={isAutoPlaying ? 'Pause slide auto-advance' : 'Resume slide auto-advance'}
                title={isAutoPlaying ? 'Pause auto-advance' : 'Resume auto-advance'}
              >
                {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>

              {/* Previous Slide Button */}
              <button
                onClick={goToPrevSlide}
                className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] transition-colors cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Next Slide Button */}
              <button
                onClick={goToNextSlide}
                className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] transition-colors cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Mode A: Interactive Slides Deck */}
        {viewMode === 'slides' ? (
          <div
            className="space-y-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            role="region"
            aria-roledescription="carousel"
            aria-label="Enterprise Sector Slides"
          >
            {/* Active Slide Narrative Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
              <div className="space-y-1.5">
                <span className="text-xs uppercase tracking-widest text-[#21C9BE] font-semibold">
                  {activeSlide.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {activeSlide.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-light max-w-lg sm:text-right leading-relaxed">
                {activeSlide.description}
              </p>
            </div>

            {/* Slide Logo Tiles Grid */}
            <div
              id={`slide-panel-${activeSlide.id}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${activeSlide.number} of 04: ${activeSlide.title}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {slideClients.map((client) => renderClientTile(client))}
            </div>

            {/* Slide Dots Indicator */}
            <div className="flex items-center justify-center gap-2 pt-4">
              {SECTOR_SLIDES.map((slide, idx) => {
                const isActive = currentSlideIdx === idx;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentSlideIdx(idx)}
                    aria-label={`Jump to slide ${slide.number}: ${slide.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-8 bg-[#22A9A2]' : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        ) : (
          /* Mode B: Full 22-Client Grid Overview */
          <div
            role="region"
            aria-label="All 22 Verified Enterprise Clients"
            className="space-y-6"
          >
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] text-xs text-slate-400">
              <span className="font-mono text-[#65DCD0]">22 Verified Enterprise Clients</span>
              <span>Sorted across tier-1 global industries</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {allClientsWithLogos.map((client) => renderClientTile(client))}
            </div>
          </div>
        )}

        {/* Screen Reader Full Transcript of All 22 Verified Clients */}
        <div className="sr-only" aria-label="All Verified Enterprise Clients">
          <ul>
            {allClientsWithLogos.map((client) => (
              <li key={client.id}>
                {client.name} — {client.sector}
                {client.quoteSnippet && ` (Quote: “${client.quoteSnippet}”)`}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
