'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { MOTION } from '@/lib/motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Zap,
  TrendingUp,
  Users2,
  Copy,
  Phone,
  MapPin,
  Check,
  Play,
  Pause,
  ExternalLink,
  ShieldCheck,
  Award,
  Globe2,
} from 'lucide-react';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
import { scrollDirector, CHAPTER_TITLES, CHAPTER_STARTS, CHAPTER_RAIL_NAMES } from './ScrollDirector';
import { SplitTitle } from './SplitTitle';
import { handleSpotlightMove } from '@/lib/spotlight';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { TESTIMONIALS } from '@/data/testimonials';
import { MILESTONES } from '@/data/milestones';
import { CLIENTS_ROW_1, CLIENTS_ROW_2, EnterpriseClient } from '@/data/clients';
import { ACCREDITATIONS, VENDOR_STATUS_NOTE } from '@/data/accreditations';
import { showToast } from './Toast';

export type ChapterState = 'idle' | 'entering' | 'active' | 'exiting';

const CHAPTER_RANGES = CHAPTER_STARTS.map((start, i) => ({
  start,
  end: i < CHAPTER_STARTS.length - 1 ? CHAPTER_STARTS[i + 1] : 1.0,
}));

const StatTiles = React.memo(function StatTiles({ active }: { active: boolean }) {
  const consultantsRef = useRef<HTMLDivElement>(null);
  const packagedRef = useRef<HTMLDivElement>(null);
  const pocsRef = useRef<HTMLDivElement>(null);
  const clientsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const isReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      if (consultantsRef.current) consultantsRef.current.textContent = '300';
      if (packagedRef.current) packagedRef.current.textContent = '30+';
      if (pocsRef.current) pocsRef.current.textContent = '45';
      if (clientsRef.current) clientsRef.current.textContent = '50+';
      return;
    }

    const duration = 1600;
    const startTime = performance.now();
    const easeOutExpo = (x: number) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x));
    let frameId: number;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const ease = easeOutExpo(progress);
      if (consultantsRef.current) consultantsRef.current.textContent = `${Math.round(ease * 300)}`;
      if (packagedRef.current) packagedRef.current.textContent = `${Math.round(ease * 30)}+`;
      if (pocsRef.current) pocsRef.current.textContent = `${Math.round(ease * 45)}`;
      if (clientsRef.current) clientsRef.current.textContent = `${Math.round(ease * 50)}+`;
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, [active]);

  return (
    <div className="grid grid-cols-2 gap-3 pt-2">
      <div
        className="chapter-item-row stat-tile p-3 border-b border-white/[0.08]"
        style={{ '--item-delay': '0.04s' } as React.CSSProperties}
      >
        <div ref={consultantsRef} data-numeric className="text-2xl sm:text-3xl font-extrabold text-[#65DCD0]">
          300
        </div>
        <div className="text-xs text-slate-300 font-medium mt-1">Consultants</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-3 border-b border-white/[0.08]"
        style={{ '--item-delay': '0.08s' } as React.CSSProperties}
      >
        <div ref={packagedRef} data-numeric className="text-2xl sm:text-3xl font-extrabold text-[#65DCD0]">
          30+
        </div>
        <div className="text-xs text-slate-300 font-medium mt-1">Packaged Solutions</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-3"
        style={{ '--item-delay': '0.12s' } as React.CSSProperties}
      >
        <div ref={pocsRef} data-numeric className="text-2xl sm:text-3xl font-extrabold text-[#65DCD0]">
          45
        </div>
        <div className="text-xs text-slate-300 font-medium mt-1">POCs</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-3"
        style={{ '--item-delay': '0.16s' } as React.CSSProperties}
      >
        <div ref={clientsRef} data-numeric className="text-2xl sm:text-3xl font-extrabold text-[#65DCD0]">
          50+
        </div>
        <div className="text-xs text-slate-300 font-medium mt-1">Clients</div>
      </div>
    </div>
  );
});

const TestimonialPlate = React.memo(function TestimonialPlate({
  active,
}: {
  active: boolean;
}) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [testimonialProgress, setTestimonialProgress] = useState(0);
  const [isManualNav, setIsManualNav] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const testimonialTouchStartXRef = useRef(0);

  // Sync active testimonial with 3D constellation star
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-constellation-node', {
          detail: { type: 'testimonials', index: testimonialIdx },
        })
      );
    }
  }, [testimonialIdx]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleVisibilityChange = () => {
      setCarouselPaused(document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    const handleSelectEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ id?: string }>;
      const targetId = customEvent.detail?.id;
      if (!targetId) return;
      const foundIdx = TESTIMONIALS.findIndex(
        (t) => t.id === targetId || t.client.toLowerCase().includes(targetId.toLowerCase())
      );
      if (foundIdx !== -1) {
        setIsManualNav(true);
        setTestimonialIdx(foundIdx);
        setTestimonialProgress(0);
      }
    };

    window.addEventListener('inkit-select-testimonial', handleSelectEvent);
    return () => window.removeEventListener('inkit-select-testimonial', handleSelectEvent);
  }, []);

  useEffect(() => {
    if (carouselPaused || !active) return;

    const tickMs = 50;
    const totalMs = 7000;
    const interval = setInterval(() => {
      setTestimonialProgress((prev) => {
        const next = prev + (tickMs / totalMs) * 100;
        if (next >= 100) {
          setIsManualNav(false);
          setTestimonialIdx((curr) => (curr + 1) % TESTIMONIALS.length);
          return 0;
        }
        return next;
      });
    }, tickMs);

    return () => clearInterval(interval);
  }, [carouselPaused, active]);

  const handleTestimonialChange = useCallback((newIdx: number) => {
    setIsManualNav(true);
    setTestimonialIdx(newIdx);
    setTestimonialProgress(0);
  }, []);

  const item = TESTIMONIALS[testimonialIdx];

  return (
    <div
      data-surface="true"
      data-cursor="DRAG"
      tabIndex={0}
      onMouseEnter={() => setCarouselPaused(true)}
      onMouseLeave={() => setCarouselPaused(false)}
      onFocus={() => setCarouselPaused(true)}
      onBlur={() => setCarouselPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handleTestimonialChange((testimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleTestimonialChange((testimonialIdx + 1) % TESTIMONIALS.length);
        }
      }}
      onTouchStart={(e) => {
        testimonialTouchStartXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].clientX - testimonialTouchStartXRef.current;
        if (diff > 40) {
          handleTestimonialChange((testimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
        } else if (diff < -40) {
          handleTestimonialChange((testimonialIdx + 1) % TESTIMONIALS.length);
        }
      }}
      onPointerMove={handleSpotlightMove}
      className="linear-spotlight chapter-item-row lg:col-span-7 bg-[#081322]/72 backdrop-blur-2xl backdrop-saturate-150 p-5 sm:p-6 rounded-2xl border border-white/[0.11] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_20px_50px_-12px_rgba(0,0,0,0.6)] flex flex-col justify-between space-y-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2]"
      style={{ '--item-delay': '0.15s' } as React.CSSProperties}
    >
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <span className="chapter-eyebrow text-slate-400">
          Client Testimonials
        </span>

        {/* Navigation arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleTestimonialChange((testimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] active:scale-95 transition-all cursor-pointer"
            aria-label="Previous client testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span data-numeric="true" className="text-xs font-sans text-slate-400 tabular-nums">
            {testimonialIdx + 1} / {TESTIMONIALS.length}
          </span>
          <button
            type="button"
            onClick={() => handleTestimonialChange((testimonialIdx + 1) % TESTIMONIALS.length)}
            className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] active:scale-95 transition-all cursor-pointer"
            aria-label="Next client testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 9-item Logo Selector Row (§E) */}
      <div
        role="tablist"
        aria-label="Testimonial clients"
        className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none"
      >
        {TESTIMONIALS.map((t, idx) => {
          const isActive = testimonialIdx === idx;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Select testimonial from ${t.client}`}
              onClick={() => handleTestimonialChange(idx)}
              className={`relative px-2.5 py-1 rounded-full text-xs font-sans font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer shrink-0 border ${
                isActive
                  ? 'text-white border-[#22A9A2]/60 bg-[#22A9A2]/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_0_12px_rgba(34,169,162,0.28)]'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border-white/[0.06]'
              }`}
            >
              <span>{t.client}</span>
            </button>
          );
        })}
      </div>

      {/* 7s Auto-Advance Visible Progress Bar */}
      <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#22A9A2] to-[#65DCD0] transition-all duration-75"
          style={{ width: `${testimonialProgress}%` }}
        />
      </div>

      {/* Testimonial Quote with Aria-Live Switching & Smooth Crossfade */}
      <div
        aria-live={isManualNav ? 'polite' : 'off'}
        className="space-y-2.5 min-h-[110px] flex flex-col justify-between"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: MOTION.easings.smooth }}
          >
            <h5 className="text-sm sm:text-base font-bold text-[#65DCD0] mb-1">
              {item.quoteTitle}
            </h5>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              “{item.quote}”
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div>
            <span className="text-xs sm:text-sm font-bold text-white block">{item.client}</span>
            <span className="text-xs text-slate-400">{item.role}</span>
          </div>
          {item.logoSrc && (
            <div className="w-20 h-7 relative shrink-0">
              <Image
                src={item.logoSrc}
                alt={item.client}
                fill
                sizes="80px"
                className="object-contain brightness-110 filter"
              />
            </div>
          )}
        </div>
      </div>

      {/* Screen reader full transcript */}
      <div className="sr-only" aria-label="All Client Testimonials">
        {TESTIMONIALS.map((t) => (
          <article key={t.client}>
            <h6>{t.quoteTitle}</h6>
            <blockquote>“{t.quote}”</blockquote>
            <cite>{t.client} - {t.role}</cite>
          </article>
        ))}
      </div>
    </div>
  );
});

const DraggableMarquee = React.memo(function DraggableMarquee({
  clients,
  direction,
  speedSec = 60,
  paused,
  onSelectTestimonial,
  isReducedMotion,
}: {
  clients: EnterpriseClient[];
  direction: 'left' | 'right';
  speedSec?: number;
  paused: boolean;
  onSelectTestimonial: (id: string) => void;
  isReducedMotion: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const isHoveredRef = useRef(false);
  const [hoveredLogoId, setHoveredLogoId] = useState<string | null>(null);

  // Triple repeat for seamless looping
  const repeatedClients = useMemo(
    () => [...clients, ...clients, ...clients],
    [clients]
  );

  useEffect(() => {
    if (isReducedMotion) return;

    let rafId: number;
    let prevNow = performance.now();
    const baseSpeed = direction === 'left' ? -(1200 / speedSec) : 1200 / speedSec;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) / 1000));
      prevNow = now;

      const track = trackRef.current;
      if (track) {
        if (!isDraggingRef.current) {
          const targetVelocity = paused || isHoveredRef.current ? 0 : baseSpeed;
          velocityRef.current += (targetVelocity - velocityRef.current) * (1 - Math.exp(-10 * dt));
          offsetRef.current += velocityRef.current * dt;

          const singleSetWidth = track.scrollWidth / 3;
          if (singleSetWidth > 0) {
            offsetRef.current = ((offsetRef.current % singleSetWidth) + singleSetWidth) % singleSetWidth;
          }
          track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [direction, speedSec, paused, isReducedMotion]);

  if (isReducedMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-3">
        {clients.map((c) => {
          const isTestimonial = Boolean(c.hasTestimonial && c.testimonialId);
          return isTestimonial ? (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectTestimonial(c.testimonialId!)}
              className={`group relative flex items-center justify-center rounded-full border-2 border-[#22A9A2]/75 hover:border-[#65DCD0] bg-white/[0.04] hover:bg-[#22A9A2]/10 transition-all duration-300 cursor-pointer shadow-[0_0_14px_rgba(34,169,162,0.25)] hover:shadow-[0_0_22px_rgba(34,169,162,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] shrink-0 ${
                c.logoSrc ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square' : 'h-16 sm:h-20 px-5 sm:px-6'
              }`}
              aria-label={`View ${c.name} testimonial quote`}
            >
              {c.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1 sm:p-1.5">
                  <Image
                    src={c.logoSrc}
                    alt={c.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain pointer-events-none transition-all duration-300"
                  />
                </div>
              ) : (
                <span className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap">
                  {c.name}
                </span>
              )}
              <span
                className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#22A9A2] ring-2 ring-[#050B17] shadow-[0_0_8px_#22A9A2] group-hover:scale-125 transition-transform shrink-0"
                title="Verified client testimonial"
              />
            </button>
          ) : (
            <div
              key={c.id}
              className={`flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/40 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.4)] shrink-0 ${
                c.logoSrc ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square' : 'h-16 sm:h-20 px-5 sm:px-6'
              }`}
              title={c.name}
            >
              {c.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1 sm:p-1.5">
                  <Image
                    src={c.logoSrc}
                    alt={c.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain pointer-events-none transition-all duration-300"
                  />
                </div>
              ) : (
                <span className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap">
                  {c.name}
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastTimeRef.current);
    const dx = e.clientX - lastXRef.current;
    offsetRef.current -= dx;
    velocityRef.current = -dx / (dt / 1000);
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;

    const track = trackRef.current;
    if (track) {
      const singleSetWidth = track.scrollWidth / 3;
      if (singleSetWidth > 0) {
        offsetRef.current = ((offsetRef.current % singleSetWidth) + singleSetWidth) % singleSetWidth;
      }
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <div
      className="relative w-full overflow-hidden py-3 sm:py-3.5 select-none touch-none cursor-grab active:cursor-grabbing"
      data-cursor="DRAG"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        className="flex items-center gap-5 sm:gap-6 w-max will-change-transform"
      >
        {repeatedClients.map((client, idx) => {
          const isTestimonial = Boolean(client.hasTestimonial && client.testimonialId);
          const isHovered = hoveredLogoId === `${client.id}-${idx}`;

          return isTestimonial ? (
            <button
              key={`${client.id}-${idx}`}
              type="button"
              data-cursor="VIEW"
              onClick={(e) => {
                e.stopPropagation();
                if (client.testimonialId) {
                  onSelectTestimonial(client.testimonialId);
                }
              }}
              onMouseEnter={() => {
                setHoveredLogoId(`${client.id}-${idx}`);
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                setHoveredLogoId(null);
                isHoveredRef.current = false;
              }}
              onFocus={() => {
                setHoveredLogoId(`${client.id}-${idx}`);
                isHoveredRef.current = true;
              }}
              onBlur={() => {
                setHoveredLogoId(null);
                isHoveredRef.current = false;
              }}
              aria-label={`View ${client.name} testimonial quote`}
              className={`group relative flex items-center justify-center rounded-full border-2 border-[#22A9A2]/75 hover:border-[#65DCD0] bg-white/[0.04] hover:bg-[#22A9A2]/10 transition-all duration-300 cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] shadow-[0_0_14px_rgba(34,169,162,0.25)] hover:shadow-[0_0_24px_rgba(34,169,162,0.55)] ${
                client.logoSrc
                  ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square hover:scale-110'
                  : 'h-16 sm:h-20 px-5 sm:px-6 hover:scale-105'
              }`}
            >
              {client.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1 sm:p-1.5">
                  <Image
                    src={client.logoSrc}
                    alt={client.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain pointer-events-none transition-all duration-300"
                    style={{
                      filter: isHovered
                        ? 'brightness(1.1) contrast(1.05)'
                        : 'brightness(1) contrast(1)',
                    }}
                  />
                </div>
              ) : (
                <span
                  className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap transition-all duration-300 pointer-events-none"
                  style={{ opacity: isHovered ? 1 : 0.85 }}
                >
                  {client.name}
                </span>
              )}
              <span
                className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#22A9A2] ring-2 ring-[#050B17] shadow-[0_0_8px_#22A9A2] group-hover:scale-125 transition-transform shrink-0"
                title="Verified client testimonial"
              />
            </button>
          ) : (
            <div
              key={`${client.id}-${idx}`}
              data-cursor="DRAG"
              onMouseEnter={() => {
                setHoveredLogoId(`${client.id}-${idx}`);
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                setHoveredLogoId(null);
                isHoveredRef.current = false;
              }}
              className={`group relative flex items-center justify-center rounded-full border border-white/15 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.08] transition-all duration-300 shrink-0 shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.6)] ${
                client.logoSrc
                  ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square hover:scale-110'
                  : 'h-16 sm:h-20 px-5 sm:px-6 hover:scale-105'
              }`}
              title={client.name}
            >
              {client.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1 sm:p-1.5">
                  <Image
                    src={client.logoSrc}
                    alt={client.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain pointer-events-none transition-all duration-300"
                    style={{
                      filter: isHovered
                        ? 'brightness(1.1) contrast(1.05)'
                        : 'brightness(1) contrast(1)',
                    }}
                  />
                </div>
              ) : (
                <span
                  className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap transition-all duration-300 pointer-events-none"
                  style={{ opacity: isHovered ? 1 : 0.8 }}
                >
                  {client.name}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', cb);
  return () => mql.removeEventListener('change', cb);
};

const getReducedMotionSnapshot = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Slides() {
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [chapterStates, setChapterStates] = useState<ChapterState[]>([
    'idle',
    'idle',
    'idle',
    'idle',
    'idle',
    'idle',
    'idle',
    'idle',
  ]);
  const [activeFamilyIdx, setActiveFamilyIdx] = useState<number>(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);
  const [milestoneIdx, setMilestoneIdx] = useState<number>(0);
  const [showScrollCue, setShowScrollCue] = useState<boolean>(true);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [marqueePaused, setMarqueePaused] = useState<boolean>(false);

  const transitionTokenRef = useRef(0);
  const subscriberChapterRef = useRef(-1);
  const activeChapterRef = useRef(-1);
  const activeFamilyIdxRef = useRef(0);
  const showScrollCueRef = useRef(true);
  const prevScrollRef = useRef(0);
  const currentSkewRef = useRef(0);
  const milestoneScrubberRef = useRef<HTMLDivElement>(null);
  const isDraggingMilestoneRef = useRef(false);
  const touchStartXRef = useRef(0);
  const scrollCueIdleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const chapterWrapperCacheRef = useRef<Map<number, HTMLElement | null>>(new Map());

  // Subscribe to ScrollDirector
  useEffect(() => {
    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;
      const ch = state.activeChapter;
      if (subscriberChapterRef.current !== ch) {
        subscriberChapterRef.current = ch;
        setActiveChapter(ch);
      }

      // Chapter 3 sub-beat synchronization (pillar & spotlight service)
      const ch3Start = CHAPTER_STARTS[2] ?? 0.205;
      const ch3End = CHAPTER_STARTS[3] ?? 0.467;
      if (scroll >= ch3Start && scroll < ch3End) {
        const beatProgress = (scroll - ch3Start) / Math.max(0.001, ch3End - ch3Start);
        const beat = Math.min(3, Math.max(0, Math.floor(beatProgress * 4)));
        if (activeFamilyIdxRef.current !== beat) {
          activeFamilyIdxRef.current = beat;
          setActiveFamilyIdx(beat);
          if (typeof window !== 'undefined') {
            window.dispatchEvent(
              new CustomEvent('inkit-satellite-highlight', { detail: { index: beat } })
            );
          }
        }
        const famServices = CAPABILITY_FAMILIES[beat].services;
        const subP = (beatProgress * 4) - beat;
        const sIdx = Math.min(famServices.length - 1, Math.max(0, Math.floor(subP * famServices.length)));
        setActiveServiceIdx(sIdx);
      }

      // Scroll cue visibility: hides after scroll > 0.02
      if (ch === 0) {
        if (scroll > 0.02) {
          if (showScrollCueRef.current) {
            showScrollCueRef.current = false;
            setShowScrollCue(false);
          }
          if (scrollCueIdleTimerRef.current) clearTimeout(scrollCueIdleTimerRef.current);
          scrollCueIdleTimerRef.current = setTimeout(() => {
            if (subscriberChapterRef.current === 0) {
              showScrollCueRef.current = true;
              setShowScrollCue(true);
            }
          }, 6000);
        } else {
          if (!showScrollCueRef.current) {
            showScrollCueRef.current = true;
            setShowScrollCue(true);
          }
        }
      } else {
        if (showScrollCueRef.current) {
          showScrollCueRef.current = false;
          setShowScrollCue(false);
        }
      }

      // Parallax & Velocity Skew (§B4)
      const isReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!isReduced && typeof document !== 'undefined') {
        const range = CHAPTER_RANGES[ch] || CHAPTER_RANGES[0];
        const span = Math.max(0.001, range.end - range.start);
        const p = Math.max(0, Math.min(1, (scroll - range.start) / span));

        // Parallax translateY -2.5vh -> +2.5vh
        const parallaxY = -2.5 + p * 5.0;

        // Opacity 1 until 88%, then fades to 0 by 100%
        const progressOpacity = p < 0.88 ? 1 : Math.max(0, 1 - (p - 0.88) / 0.12);

        // Velocity skew <= 1.5deg eased 0.12
        const v = scroll - prevScrollRef.current;
        prevScrollRef.current = scroll;
        const targetSkew = Math.max(-1.5, Math.min(1.5, v * 350));
        currentSkewRef.current += (targetSkew - currentSkewRef.current) * 0.12;
        const skew = currentSkewRef.current;

        let activeEl = chapterWrapperCacheRef.current.get(ch);
        if (activeEl === undefined) {
          activeEl = document.querySelector<HTMLElement>(
            `.chapter-safe-wrapper[data-chapter="${ch}"]`
          );
          chapterWrapperCacheRef.current.set(ch, activeEl);
        }
        if (activeEl) {
          activeEl.style.setProperty('--parallax-y', `${parallaxY.toFixed(2)}vh`);
          activeEl.style.setProperty('--velocity-skew', `${skew.toFixed(2)}deg`);
          activeEl.style.setProperty('--progress-opacity', `${progressOpacity.toFixed(3)}`);
          activeEl.style.setProperty('--chapter-progress', `${p.toFixed(3)}`);
        }

        // Reset stale opacity/skew on inactive chapters so exits/re-entries start clean
        chapterWrapperCacheRef.current.forEach((el, idx) => {
          if (idx !== ch && el) {
            el.style.setProperty('--velocity-skew', '0deg');
            el.style.setProperty('--progress-opacity', '1');
          }
        });
      }
    });

    return () => unsubscribe();
  }, []);

  // Global Keyboard Navigation (↑/↓, PageUp/Down, Space, J/K, Home/End, digits 1–7)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if focus is in an input, textarea, select, or modal dialog
      const target = (e.target instanceof Element ? e.target : null) as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable ||
          target.closest?.('[role="dialog"]') ||
          target.closest?.('[role="combobox"]'))
      ) {
        return;
      }

      const currentCh = activeChapterRef.current;
      const key = e.key;

      // Digits 1-9 jump directly to chapters 0-8 (§4.1)
      if (/^[1-9]$/.test(key)) {
        e.preventDefault();
        const chTarget = parseInt(key, 10) - 1;
        scrollDirector.scrollToChapter(chTarget);
        return;
      }

      // Next chapter: ArrowDown, PageDown, j, J, Space (without Shift)
      if (
        key === 'ArrowDown' ||
        key === 'PageDown' ||
        key === 'j' ||
        key === 'J' ||
        (key === ' ' && !e.shiftKey)
      ) {
        e.preventDefault();
        const nextCh = Math.min(7, currentCh + 1);
        scrollDirector.scrollToChapter(nextCh);
        return;
      }

      // Previous chapter: ArrowUp, PageUp, k, K, Shift+Space
      if (
        key === 'ArrowUp' ||
        key === 'PageUp' ||
        key === 'k' ||
        key === 'K' ||
        (key === ' ' && e.shiftKey)
      ) {
        e.preventDefault();
        const prevCh = Math.max(0, currentCh - 1);
        scrollDirector.scrollToChapter(prevCh);
        return;
      }

      // Home: Chapter 1
      if (key === 'Home') {
        e.preventDefault();
        scrollDirector.scrollToChapter(0);
        return;
      }

      // End: Chapter 8
      if (key === 'End') {
        e.preventDefault();
        scrollDirector.scrollToChapter(7);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Constellation synchronization for Chapter 2 Milestones
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-constellation-node', {
          detail: { type: 'milestones', index: milestoneIdx },
        })
      );
    }
  }, [milestoneIdx]);

  // Constellation synchronization for Chapter 3 Service Families
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-constellation-node', {
          detail: { type: 'families', index: -1, familyIndex: activeFamilyIdx },
        })
      );
    }
  }, [activeFamilyIdx]);

  // Intro Coordination (§D)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleEnterCh1 = () => {
      setChapterStates((states) => states.map((s, i) => (i === 0 ? 'entering' : s)));
    };

    const handleComplete = () => {
      setChapterStates(['active', 'idle', 'idle', 'idle', 'idle', 'idle', 'idle', 'idle']);
    };

    if (
      document.documentElement.getAttribute('data-chrome') === 'ready' ||
      (window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
      window.location.search.includes('intro=0')
    ) {
      handleComplete();
    }

    window.addEventListener('inkit-chrome-ready', handleComplete);
    window.addEventListener('inkit-intro-done', handleComplete);
    window.addEventListener('inkit-intro-enter-ch1', handleEnterCh1);
    window.addEventListener('inkit-intro-complete', handleComplete);

    return () => {
      window.removeEventListener('inkit-chrome-ready', handleComplete);
      window.removeEventListener('inkit-intro-done', handleComplete);
      window.removeEventListener('inkit-intro-enter-ch1', handleEnterCh1);
      window.removeEventListener('inkit-intro-complete', handleComplete);
    };
  }, []);

  // Kinetic Type State Machine (§B4)
  useEffect(() => {
    const prev = activeChapterRef.current;
    if (prev === activeChapter) return;
    activeChapterRef.current = activeChapter;

    if (prev === -1) {
      setChapterStates((states) =>
        states.map((_, i) => (i === activeChapter ? 'active' : 'idle'))
      );
      return;
    }

    const token = ++transitionTokenRef.current;

    // 1. If scroll jumped >= 1 chapter, snap skipped chapters to 'idle'
    // and start exiting on the previous active chapter
    setChapterStates((states) =>
      states.map((s, i) => {
        if (i === prev) return 'exiting';
        if (i === activeChapter) return s === 'active' ? 'active' : 'idle';
        return 'idle';
      })
    );

    // 2. Start entering when previous chapter reaches >= 70% of exit (≈ 160ms)
    const enterTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === activeChapter ? 'entering' : s))
      );
    }, 160);

    // 3. Complete exit for previous chapter (260ms)
    const exitTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === prev ? 'idle' : s))
      );
    }, 260);

    // 4. Complete entrance -> active state (920ms, after 0.9s word mask completes, filter guaranteed 'none')
    const activeTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === activeChapter ? 'active' : s))
      );
    }, 920);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(exitTimer);
      clearTimeout(activeTimer);
    };
  }, [activeChapter]);

  // Pointer-linked proximity on active chapter titles (§B4)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isPointerFine = window.matchMedia('(pointer: fine)').matches;
    if (!isPointerFine || isReducedMotion) return;

    let charRects: { el: HTMLElement; cx: number; cy: number }[] = [];

    const updateCharRects = () => {
      const chars = document.querySelectorAll<HTMLElement>(
        `.chapter-safe-wrapper[data-chapter="${activeChapter}"] .char`
      );
      charRects = Array.from(chars).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          el,
          cx: rect.left + rect.width / 2,
          cy: rect.top + rect.height / 2,
        };
      });
    };

    const rafInit = requestAnimationFrame(updateCharRects);
    window.addEventListener('resize', updateCharRects, { passive: true });
    if (document.fonts) {
      document.fonts.ready.then(updateCharRects);
    }

    let mouseX = -9999;
    let mouseY = -9999;
    let prevMouseX = -9999;
    let prevMouseY = -9999;
    let isLifted = false;
    let frameId: number;

    const handlePointerMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const loop = () => {
      if (mouseX !== prevMouseX || mouseY !== prevMouseY) {
        prevMouseX = mouseX;
        prevMouseY = mouseY;
        let anyLift = false;
        for (let i = 0; i < charRects.length; i++) {
          const c = charRects[i];
          const dx = mouseX - c.cx;
          const dy = mouseY - c.cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            anyLift = true;
            const factor = Math.pow(1 - dist / 140, 2);
            const lift = (7 * factor).toFixed(1);
            c.el.style.setProperty('--lift', `${lift}px`);
            c.el.style.setProperty('--lift-tint', factor.toFixed(2));
          } else if (isLifted) {
            c.el.style.setProperty('--lift', '0px');
            c.el.style.setProperty('--lift-tint', '0');
          }
        }
        isLifted = anyLift;
      }
      frameId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafInit);
      window.removeEventListener('resize', updateCharRects);
      window.removeEventListener('mousemove', handlePointerMove);
      cancelAnimationFrame(frameId);
      charRects.forEach((c) => {
        c.el.style.setProperty('--lift', '0px');
        c.el.style.setProperty('--lift-tint', '0');
      });
    };
  }, [activeChapter, isReducedMotion]);

  // Runtime guard: compute fit = min(1, wrapper.clientHeight / content.scrollHeight)
  // applies --fit (min 0.72) to font sizes
  useEffect(() => {
    const handleFit = () => {
      const wrappers = document.querySelectorAll<HTMLElement>('.chapter-safe-wrapper');
      wrappers.forEach((wrapper) => {
        const content = wrapper.querySelector<HTMLElement>('.chapter-content-box');
        if (!content) return;
        const fit = Math.min(1, wrapper.clientHeight / Math.max(1, content.scrollHeight));
        const clampedFit = Math.max(0.72, fit);
        wrapper.style.setProperty('--fit', clampedFit.toFixed(3));
      });
    };

    const id = requestAnimationFrame(handleFit);
    window.addEventListener('resize', handleFit, { passive: true });
    if (document.fonts) {
      document.fonts.ready.then(handleFit);
    }
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', handleFit);
    };
  }, []);

  // Handle capability family tab click
  const handleFamilySelect = useCallback((idx: number) => {
    setActiveFamilyIdx(idx);
    const ch3Start = CHAPTER_STARTS[2] ?? 0.205;
    const ch3End = CHAPTER_STARTS[3] ?? 0.467;
    const target = ch3Start + (idx + 0.5) * ((ch3End - ch3Start) / 4);
    scrollDirector.scrollToPosition(target);
  }, []);

  // Capability family tab keyboard navigation (left/right for pillars, up/down for services)
  const handleFamilyKeyDown = (e: React.KeyboardEvent, currentIdx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIdx = (currentIdx + 1) % CAPABILITY_FAMILIES.length;
      handleFamilySelect(nextIdx);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIdx = (currentIdx - 1 + CAPABILITY_FAMILIES.length) % CAPABILITY_FAMILIES.length;
      handleFamilySelect(prevIdx);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const services = CAPABILITY_FAMILIES[currentIdx].services;
      setActiveServiceIdx((prev) => Math.min(services.length - 1, prev + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveServiceIdx((prev) => Math.max(0, prev - 1));
    }
  };

  // Milestone scrubber pointer / drag handler
  const handleScrubberPointer = (clientX: number) => {
    if (!milestoneScrubberRef.current) return;
    const rect = milestoneScrubberRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const idx = Math.min(MILESTONES.length - 1, Math.max(0, Math.round(ratio * (MILESTONES.length - 1))));
    setMilestoneIdx(idx);
  };

  // Handler to smoothly jump to Chapter 6 and switch testimonial when client clicked from marquee (§4.3)
  const handleSelectTestimonialClient = useCallback((testimonialId: string) => {
    scrollDirector.scrollToChapter(5); // Chapter 6: Proof
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-select-testimonial', { detail: { id: testimonialId } })
      );
    }
  }, []);

  // Email copy handler for Consultation CTA
  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    const email = 'info@inkitsolutions.com.au';
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        setCopiedEmail(true);
        showToast('Copied: info@inkitsolutions.com.au');
        setTimeout(() => setCopiedEmail(false), 2000);
      }).catch(() => {
        showToast('info@inkitsolutions.com.au');
      });
    } else {
      showToast('info@inkitsolutions.com.au');
    }
  };

  return (
    <div className="slides-container fixed inset-0 pointer-events-none overflow-hidden z-10">
      {/* Polite Live Region for Screen Readers Announcing Chapter Transitions */}
      <div role="status" aria-live="polite" className="sr-only">
        {`Chapter ${activeChapter + 1} of 8: ${CHAPTER_TITLES[activeChapter]}`}
      </div>

      {/* Global Bottom-Left Chapter Counter (Inter, Tabular Figures + Active Chapter Label) */}
      <div
        className="chapter-counter fixed bottom-6 left-[var(--safe-x,24px)] z-20 pointer-events-none flex items-center gap-2 text-xs font-sans text-slate-400 select-none"
        aria-hidden="true"
      >
        <div className="flex items-center gap-1">
          <span data-numeric className="font-semibold text-white tabular-nums tracking-wider text-sm">
            {String(activeChapter + 1).padStart(2, '0')}
          </span>
          <span className="text-white/30 text-xs">/</span>
          <span data-numeric className="tabular-nums tracking-wider text-xs text-slate-400">
            08
          </span>
        </div>
        <span className="w-3 h-[1px] bg-[#22A9A2]/60" />
        <span className="text-xs font-medium tracking-wide text-slate-300/90 hidden sm:inline">
          {CHAPTER_RAIL_NAMES[activeChapter]}
        </span>
      </div>

      {/* Chapter 1 Scroll Cue (Bottom-Center, Animated Travelling Light Bead, Hides > 0.02, Reappears after 6s idle) */}
      {activeChapter === 0 && (
        <div
          className={`scroll-cue fixed bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 transition-opacity duration-500 z-20 pointer-events-none select-none ${
            showScrollCue ? 'opacity-85' : 'opacity-0'
          }`}
          data-cursor="SCROLL"
        >
          <span className="text-xs font-sans font-semibold tracking-widest uppercase text-slate-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            Scroll
          </span>
          <div className="relative w-[1px] h-7 bg-white/15 overflow-hidden rounded-full">
            <div className="scroll-cue-bead absolute top-0 left-0 w-full h-3 bg-gradient-to-b from-transparent via-[#65DCD0] to-transparent" />
          </div>
        </div>
      )}

      {/* ============================================================
          CHAPTER 1: HERO
          Range: [0.00, 0.14)
          Planet: Left (cx: 0.26, cy: 0.54, ⌀: 0.62)
          Text: Right (x: 0.52 - 0.94, centered vertically)
          ============================================================ */}
      <section
        id="slide-ch1-hero-left"
        aria-label="Chapter 1: Let’s do it Together"
        data-chapter="0"
        data-state={chapterStates[0]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[0] !== 'idle' ? 'active opacity-100 z-10' : 'opacity-0 z-0'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-end pointer-events-none"
          style={{
            transform:
              'scale(var(--fit, 1)) translate3d(0, calc(var(--parallax-y, 0vh) * 0.25), 0) skewY(calc(var(--velocity-skew, 0deg) * 0.45))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[48%] xl:w-[46%] space-y-4 sm:space-y-5 p-4 sm:p-6 rounded-2xl pointer-events-auto"
          >
            {/* Eyebrow Pill (§B3) */}
            <div className="chapter-eyebrow inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] ring-4 ring-[#22A9A2]/15" />
              <span>Your Customers &amp; Employees Deserve Better</span>
            </div>

            {/* Title: Display XL (§B3) */}
            <SplitTitle text="Let’s do it Together" accentWords={['Together']} as="h1" size="display-xl" />

            {/* Lead: Container-height scaled (§B3) */}
            <p className="slide-desc chapter-lead leading-relaxed">
              Join us in redefining service excellence. Together, we can create a lasting impact and build loyal, satisfied customers.
            </p>

            {/* CTAs: Staggered entrance (§B4) with Apple Beveled Pill & Magnetic Pull (§E) */}
            <div className="chapter-actions flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/services"
                data-cursor="EXPLORE"
                className="magnetic-cta apple-cta-primary inline-flex items-center gap-2.5 h-[48px] px-7 rounded-full text-[#041817] font-semibold text-[15px] tracking-tight cursor-pointer"
              >
                <span>Our services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact-us"
                data-cursor="VIEW"
                className="magnetic-cta apple-cta-secondary inline-flex items-center gap-2 h-[48px] px-7 rounded-full text-[#F4F7FA] font-semibold text-[15px] tracking-tight cursor-pointer"
              >
                <span>Get in touch</span>
              </Link>
            </div>

            {/* Accreditations & Partnerships Strip (Refined Obsidian Glass Chips) */}
            <div className="chapter-item-row pt-3 sm:pt-3.5 space-y-2.5">
              <div className="kinetic-rule h-px w-full bg-white/10 -mt-1 mb-2" aria-hidden="true" />
              <div className="flex items-center justify-between text-xs font-sans">
                <span className="font-semibold text-[#65DCD0] uppercase tracking-wider">
                  Partners &amp; Accreditations
                </span>
                <span className="text-slate-400 font-light hidden sm:inline text-xs">
                  {VENDOR_STATUS_NOTE.text}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ACCREDITATIONS.map((item, idx) => (
                  <a
                    key={item.id}
                    href={item.destinationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    onPointerMove={handleSpotlightMove}
                    title={`${item.title} — ${item.factLine}`}
                    style={{ '--item-delay': `${(idx * 0.05).toFixed(2)}s` } as React.CSSProperties}
                    className="chapter-item-row linear-spotlight p-2.5 rounded-xl bg-white/[0.035] hover:bg-white/[0.075] border border-white/[0.10] hover:border-[#22A9A2]/45 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-xl flex flex-col justify-between group transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
                  >
                    <div className="h-8 sm:h-9 w-full flex items-center justify-center bg-white/[0.88] rounded-lg px-2 py-1 mb-1.5 shadow-xs group-hover:bg-white transition-colors">
                      <Image
                        src={item.badgeSrc}
                        alt={item.badgeAlt}
                        width={item.badgeWidth}
                        height={item.badgeHeight}
                        className="max-h-5 sm:max-h-6 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-white group-hover:text-[#65DCD0] transition-colors truncate">
                          {item.title}
                        </span>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#65DCD0] shrink-0 transition-colors" />
                      </div>
                      <div className="text-xs text-slate-300/90 font-light truncate mt-0.5">
                        {item.factLine}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Sourced status note for mobile */}
              <div className="flex sm:hidden items-center gap-1.5 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shrink-0" />
                <span className="truncate">{VENDOR_STATUS_NOTE.text}</span>
              </div>
            </div>

            {/* Scroll Cue (Inter, not mono) */}
            <div className="chapter-bottom-cue pt-1 flex items-center gap-2 text-[12px] font-sans tracking-wide text-slate-400 opacity-75">
              <span className="inline-block w-4 h-[1px] bg-[#22A9A2]" />
              <span>Scroll or drag planet to orbit</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 2: WELCOME (ABOUT)
          Range: [0.14, 0.28)
          Planet: Right (cx: 0.74, cy: 0.52, ⌀: 0.56, yaw: -28°)
          Text: Left (x: 0.06 - 0.46)
          Year scrubber from data/milestones.ts (12 ticks: 2014-2026)
          ============================================================ */}
      <section
        id="slide-ch2-clean-core"
        aria-label="Chapter 2: INK IT SOLUTIONS"
        data-chapter="1"
        data-state={chapterStates[1]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[1] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-start"
          style={{
            transform:
              'scale(var(--fit, 1)) translate3d(0, calc(var(--parallax-y, 0vh) * 0.25), 0) skewY(calc(var(--velocity-skew, 0deg) * 0.45))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[46%] xl:w-[44%] space-y-3.5 p-4 sm:p-6 rounded-2xl"
          >
            <div className="flex flex-wrap items-center gap-2">
              <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0]">
                <span>Hello, Welcome to</span>
              </div>
              <span className="chapter-eyebrow text-xs font-sans tracking-wider text-slate-400 px-3 py-1 rounded-full bg-white/5 border border-white/10 uppercase">
                EST. 2014 · MELBOURNE, AUSTRALIA
              </span>
            </div>

            {/* Title: Display L (§B3) */}
            <SplitTitle text="INK IT SOLUTIONS" tealPrefix="INK IT" whiteSuffix="SOLUTIONS" size="display-l" />

            <p className="slide-desc chapter-lead leading-relaxed">
              We are a global IT consulting company that specialises in cutting-edge cloud and enterprise applications with a primary focus on SAP solutions. Established in 2014, we offer end-to-end Customer and People experiences through our SAP solutions.
            </p>

            {/* Interactive Milestone Year Scrubber (§E) */}
            <div className="chapter-item-row space-y-2.5 pt-2" style={{ '--item-delay': '0.06s' } as React.CSSProperties}>
              <div className="kinetic-rule h-px w-full bg-white/10 mb-2" aria-hidden="true" />
              <div className="flex items-center justify-between text-xs font-sans font-medium text-slate-400">
                <span className="text-[#65DCD0] font-semibold tracking-wide">
                  {MILESTONES[milestoneIdx].year} · {MILESTONES[milestoneIdx].tag}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous milestone"
                    disabled={milestoneIdx === 0}
                    onClick={() => setMilestoneIdx((prev) => Math.max(0, prev - 1))}
                    className="w-6 h-6 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3 h-3" />
                  </button>
                  <span data-numeric="true" className="text-xs text-slate-400 tabular-nums px-1">
                    {milestoneIdx + 1} / {MILESTONES.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next milestone"
                    disabled={milestoneIdx === MILESTONES.length - 1}
                    onClick={() => setMilestoneIdx((prev) => Math.min(MILESTONES.length - 1, prev + 1))}
                    className="w-6 h-6 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* 12 Ticks Scrubber Slider */}
              <div
                ref={milestoneScrubberRef}
                role="slider"
                tabIndex={0}
                aria-label="Ink IT Journey Milestones Scrubber"
                aria-valuemin={0}
                aria-valuemax={MILESTONES.length - 1}
                aria-valuenow={milestoneIdx}
                aria-valuetext={`${MILESTONES[milestoneIdx].year}: ${MILESTONES[milestoneIdx].title}`}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    setMilestoneIdx((prev) => Math.min(MILESTONES.length - 1, prev + 1));
                  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    setMilestoneIdx((prev) => Math.max(0, prev - 1));
                  }
                }}
                onPointerDown={(e) => {
                  isDraggingMilestoneRef.current = true;
                  handleScrubberPointer(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (isDraggingMilestoneRef.current) {
                    handleScrubberPointer(e.clientX);
                  }
                }}
                onPointerUp={() => {
                  isDraggingMilestoneRef.current = false;
                }}
                onPointerCancel={() => {
                  isDraggingMilestoneRef.current = false;
                }}
                className="relative h-7 flex items-center cursor-pointer select-none group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2] rounded-md px-1"
              >
                {/* Track Line + Smooth Progress Fill */}
                <div className="absolute inset-x-1 h-[2px] bg-white/15 group-hover:bg-white/25 transition-colors rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#22A9A2] to-[#65DCD0] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ width: `${(milestoneIdx / Math.max(1, MILESTONES.length - 1)) * 100}%` }}
                  />
                </div>

                {/* 12 Ticks */}
                <div className="relative w-full flex justify-between items-center z-10 pointer-events-none">
                  {MILESTONES.map((m, idx) => {
                    const isSelected = milestoneIdx === idx;
                    const isPassed = idx < milestoneIdx;
                    return (
                      <div
                        key={m.year}
                        className={`transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col items-center ${
                          isSelected
                            ? 'w-3 h-3 rounded-full bg-[#54F0E4] ring-4 ring-[#22A9A2]/30 scale-125 shadow-[0_0_10px_#22A9A2]'
                            : isPassed
                            ? 'w-2 h-2 rounded-full bg-[#22A9A2]/80'
                            : 'w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Active Milestone Display Box */}
              <div className="p-3.5 rounded-xl bg-[#081322]/65 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-all duration-200">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={MILESTONES[milestoneIdx].year}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: MOTION.easings.smooth }}
                  >
                    <h4 className="text-xs sm:text-sm font-bold text-white mb-1">
                      {MILESTONES[milestoneIdx].title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-light line-clamp-3">
                      {MILESTONES[milestoneIdx].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="chapter-actions pt-1 flex items-center justify-between">
              <Link
                href="/our-story"
                data-cursor="VIEW"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#21C9BE] hover:underline"
              >
                <span>Read our story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 3: CAPABILITIES (DISCOVER WHAT WE DO)
          Range: [0.28, 0.58)
          Planet: Left (cx: 0.22, cy: 0.52, ⌀: 0.48)
          Text: Right (x: 0.50 - 0.95)
          WAI-ARIA tablist with Arrow Keys, Prev/Next buttons, touch swipe
          ============================================================ */}
      <section
        id="slide-ch3-capability-constellation"
        aria-label="Chapter 3: Discover What We Do"
        data-chapter="2"
        data-state={chapterStates[2]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[2] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-end"
          style={{
            transform:
              'scale(var(--fit, 1)) translate3d(0, calc(var(--parallax-y, 0vh) * 0.25), 0) skewY(calc(var(--velocity-skew, 0deg) * 0.45))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[50%] xl:w-[48%] space-y-3 sm:space-y-4 p-4 sm:p-5 rounded-2xl"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const diff = e.changedTouches[0].clientX - touchStartXRef.current;
              if (diff > 50 && activeFamilyIdx > 0) {
                handleFamilySelect(activeFamilyIdx - 1);
              } else if (diff < -50 && activeFamilyIdx < 3) {
                handleFamilySelect(activeFamilyIdx + 1);
              }
            }}
          >
            {/* Header: Title + Sub-beat counter + Prev/Next Controls */}
            <div className="flex items-center justify-between gap-3 pb-1 border-b border-white/10">
              <div className="space-y-0.5">
                <SplitTitle text="Discover What We Do" size="display-m" />
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label="Previous capability family"
                  disabled={activeFamilyIdx === 0}
                  onClick={() => handleFamilySelect(Math.max(0, activeFamilyIdx - 1))}
                  className="w-7 h-7 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <div className="text-xs font-sans text-slate-300 font-semibold tracking-wider px-2 py-1 rounded-full bg-white/5 border border-white/10">
                  <span>{activeFamilyIdx + 1} / 4</span>
                </div>
                <button
                  type="button"
                  aria-label="Next capability family"
                  disabled={activeFamilyIdx === 3}
                  onClick={() => handleFamilySelect(Math.min(3, activeFamilyIdx + 1))}
                  className="w-7 h-7 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive Capability Family Tabs (WAI-ARIA Tablist with Arrow Keys) */}
            <div
              role="tablist"
              aria-label="Capability Families"
              className="flex flex-wrap gap-1.5 pb-2 border-b border-white/[0.08]"
            >
              {CAPABILITY_FAMILIES.map((fam, idx) => {
                const isActive = activeFamilyIdx === idx;
                return (
                  <button
                    key={fam.id}
                    role="tab"
                    id={`tab-${fam.id}`}
                    aria-selected={isActive}
                    aria-controls={`family-panel-${fam.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onKeyDown={(e) => handleFamilyKeyDown(e, idx)}
                    onClick={() => handleFamilySelect(idx)}
                    className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2] ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-transparent'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ch3-family-active-tab"
                        transition={MOTION.springs.snappy}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-white/[0.12] border shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]"
                        style={{ borderColor: fam.color }}
                      />
                    )}
                    <span
                      className="relative z-10 w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: fam.color }}
                    />
                    <span className="relative z-10">{fam.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Family Services: Focused Spotlight Card + Surrounding Dimmed Track */}
            {CAPABILITY_FAMILIES.map((family, idx) => {
              const isCurrent = activeFamilyIdx === idx;
              const safeSvcIdx = Math.min(activeServiceIdx, family.services.length - 1);
              const activeSvc = family.services[safeSvcIdx] || family.services[0];

              return (
                <div
                  key={family.id}
                  id={`family-panel-${family.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${family.id}`}
                  className={isCurrent ? 'space-y-3 sm:space-y-4' : 'hidden'}
                >
                  {/* Focused Spotlight Card (Dynamic Satellite Color Harmonized) */}
                  <div
                    onPointerMove={handleSpotlightMove}
                    className="chapter-item-row linear-spotlight p-4 sm:p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden backdrop-blur-2xl backdrop-saturate-150 group"
                    style={{
                      '--item-delay': '0.06s',
                      background: `radial-gradient(ellipse at top left, ${family.color}22 0%, rgba(8, 18, 32, 0.84) 68%)`,
                      borderColor: `${family.color}88`,
                      boxShadow: `inset 0 1px 0 0 rgba(255,255,255,0.12), 0 0 36px ${family.color}22, 0 20px 44px -12px rgba(0,0,0,0.6)`,
                    } as React.CSSProperties}
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                          style={{ backgroundColor: family.color }}
                        />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#65DCD0]">
                          {family.name}
                        </span>
                      </div>
                      {/* Sub-counter & Within-Pillar Prev/Next Arrows */}
                      <div className="flex items-center gap-1.5">
                        <span data-numeric="true" className="text-xs text-slate-300 font-sans font-medium px-2 py-0.5 rounded-full bg-white/5 border border-white/10 tabular-nums">
                          {safeSvcIdx + 1} / {family.services.length}
                        </span>
                        <button
                          type="button"
                          aria-label="Previous capability"
                          disabled={safeSvcIdx === 0}
                          onClick={() => setActiveServiceIdx((prev) => Math.max(0, prev - 1))}
                          className="w-6 h-6 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next capability"
                          disabled={safeSvcIdx === family.services.length - 1}
                          onClick={() => setActiveServiceIdx((prev) => Math.min(family.services.length - 1, prev + 1))}
                          className="w-6 h-6 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="pt-3 min-h-[76px]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSvc.name}
                          initial={isReducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={isReducedMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease: MOTION.easings.smooth }}
                          className="space-y-2"
                        >
                          <h3 className="text-lg sm:text-2xl font-bold text-white tracking-tight leading-snug">
                            {activeSvc.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal line-clamp-2">
                            {activeSvc.description}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <Link
                        href={activeSvc.href}
                        data-cursor="EXPLORE"
                        className="apple-cta-primary inline-flex items-center gap-2 px-4 py-2 rounded-full text-[#041817] font-semibold text-xs tracking-wide cursor-pointer"
                      >
                        <span>Explore capability</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <span className="text-xs text-slate-400 font-sans hidden sm:inline">
                        Use ↑ / ↓ arrow keys to step
                      </span>
                    </div>
                  </div>

                  {/* Surrounding Services Track (Neighbours dimmed, clickable to spotlight) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                      <span>Other {family.name} Capabilities</span>
                      <span className="hidden sm:inline">Click any capability to spotlight</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {family.services.map((svc, sIdx) => {
                        const isSvcActive = safeSvcIdx === sIdx;
                        return (
                          <button
                            key={svc.name}
                            type="button"
                            onClick={() => {
                              setActiveServiceIdx(sIdx);
                              if (typeof window !== 'undefined') {
                                window.dispatchEvent(
                                  new CustomEvent('inkit-satellite-highlight', { detail: { index: idx } })
                                );
                                window.dispatchEvent(
                                  new CustomEvent('inkit-constellation-node', {
                                    detail: { type: 'families', index: sIdx, familyIndex: idx },
                                  })
                                );
                              }
                            }}
                            onMouseEnter={() => {
                              if (typeof window !== 'undefined') {
                                window.dispatchEvent(
                                  new CustomEvent('inkit-satellite-highlight', { detail: { index: idx } })
                                );
                                window.dispatchEvent(
                                  new CustomEvent('inkit-constellation-node', {
                                    detail: { type: 'families', index: sIdx, familyIndex: idx },
                                  })
                                );
                              }
                            }}
                            className={`p-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                              isSvcActive
                                ? 'bg-white/[0.12] border-[#22A9A2]/80 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_0_14px_rgba(34,169,162,0.22)] opacity-100'
                                : 'bg-white/[0.03] border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.07] opacity-70 hover:opacity-100'
                            }`}
                          >
                            <div className="text-xs font-semibold truncate flex items-center justify-between">
                              <span className="truncate">{svc.name}</span>
                              {isSvcActive && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shrink-0 ml-1 shadow-[0_0_6px_#22A9A2]" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Action Link: View all services */}
            <div className="chapter-actions pt-2 flex items-center justify-between border-t border-white/10">
              <Link
                href="/services"
                data-cursor="VIEW"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#21C9BE] hover:text-[#65DCD0] hover:underline uppercase tracking-wider transition-colors"
              >
                <span>View all services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 4: PACKAGED SOLUTIONS
          Range: [0.58, 0.70)
          Planet: Right (cx: 0.76, cy: 0.58, ⌀: 0.52, yaw: -40°)
          Text: Left (x: 0.06 - 0.48)
          Hover-expand showing live facts
          ============================================================ */}
      <section
        id="slide-ch4-transformation-engine"
        aria-label="Chapter 4: Premium Packaged Solutions"
        data-chapter="3"
        data-state={chapterStates[3]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[3] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-start"
          style={{
            transform:
              'scale(var(--fit, 1)) translate3d(0, calc(var(--parallax-y, 0vh) * 0.25), 0) skewY(calc(var(--velocity-skew, 0deg) * 0.45))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[46%] xl:w-[44%] space-y-4 p-4 sm:p-6 rounded-2xl"
          >
            <div className="space-y-1">
              <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0]">
                <span>Special Services</span>
              </div>
              <SplitTitle text="PREMIUM PACKAGED SOLUTIONS" size="display-l" />
            </div>

            <p className="slide-desc chapter-lead">
              Our packaged solutions are certified, innovative solutions which not only allow customers to have a simple, cost effective answer to their problem but also helps them collaborate effectively with their respective employees and clients.
            </p>

            {/* Two Confirmed Products with Smooth Grid-Row Hover/Focus Accordion */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Link
                href="/services/premium-packaged-solutions/peoplesoft-test-framework"
                data-cursor="VIEW"
                onPointerMove={handleSpotlightMove}
                onMouseEnter={() => setHoveredProduct('peoplesoft')}
                onMouseLeave={() => setHoveredProduct(null)}
                onFocus={() => setHoveredProduct('peoplesoft')}
                onBlur={() => setHoveredProduct(null)}
                className="linear-spotlight chapter-item-row p-4 rounded-xl border border-white/[0.10] hover:border-[#38BDF8]/55 focus-visible:border-[#38BDF8]/55 bg-[#081322]/65 hover:bg-[#0B192B]/80 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_12px_32px_rgba(56,189,248,0.18)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group block"
                style={{ '--item-delay': '0.04s' } as React.CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-sans tracking-wider px-2 py-0.5 rounded-md bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 uppercase">
                    PeopleSoft Accelerator
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#38BDF8] group-hover:translate-x-1 transition-transform" />
                </div>
                <h4 className="chapter-row-title text-xs sm:text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors mt-2">
                  PeopleSoft Pre-built Tools
                </h4>
                <p className="chapter-row-desc text-xs text-slate-300 leading-snug mt-1 font-light line-clamp-2">
                  Automated testing framework (PTF) and pre-configured accelerators to ensure rapid time-to-value and low TCO.
                </p>
                {/* Live Expanded Facts on Hover (Smooth Grid-Row Accordion) */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    hoveredProduct === 'peoplesoft' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-2.5 pt-2.5 border-t border-white/10 text-xs text-[#7DD3FC] space-y-1">
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                        <span>Execute tests with greater accuracy in less time</span>
                      </div>
                      <div className="text-slate-400 font-light">
                        Automated PTF scenarios for zero human errors
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              <Link
                href="/services/premium-packaged-solutions/hr-imprint"
                data-cursor="VIEW"
                onPointerMove={handleSpotlightMove}
                onMouseEnter={() => setHoveredProduct('hr-imprint')}
                onMouseLeave={() => setHoveredProduct(null)}
                onFocus={() => setHoveredProduct('hr-imprint')}
                onBlur={() => setHoveredProduct(null)}
                className="linear-spotlight chapter-item-row p-4 rounded-xl border border-white/[0.10] hover:border-[#22A9A2]/55 focus-visible:border-[#22A9A2]/55 bg-[#081322]/65 hover:bg-[#0B192B]/80 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_12px_32px_rgba(34,169,162,0.18)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group block"
                style={{ '--item-delay': '0.08s' } as React.CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-sans tracking-wider px-2 py-0.5 rounded-md bg-[#22A9A2]/10 text-[#65DCD0] border border-[#22A9A2]/20 uppercase">
                    SAP Qualified Package
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#65DCD0] group-hover:translate-x-1 transition-transform" />
                </div>
                <h4 className="chapter-row-title text-xs sm:text-sm font-bold text-white group-hover:text-[#65DCD0] transition-colors mt-2">
                  HR Imprint
                </h4>
                <p className="chapter-row-desc text-xs text-slate-300 leading-snug mt-1 font-light line-clamp-2">
                  Ink-built SAP qualified packaged solution for human experience and end-to-end workforce payroll transformation.
                </p>
                {/* Live Expanded Facts on Hover (Smooth Grid-Row Accordion) */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    hoveredProduct === 'hr-imprint' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-2.5 pt-2.5 border-t border-white/10 text-xs text-[#65DCD0] space-y-1">
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
                        <span>SAP Qualified Partner-Packaged Solution</span>
                      </div>
                      <div className="text-slate-400 font-light">
                        Go live in just 14 weeks with quality &amp; confidence
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Sentence-Case Button System §A6 */}
            <div className="chapter-actions pt-2">
              <Link
                href="/services/premium-packaged-solutions"
                data-cursor="VIEW"
                className="magnetic-cta apple-cta-secondary inline-flex items-center gap-2 h-[48px] px-7 rounded-full text-[#F4F7FA] font-semibold text-[15px] tracking-tight cursor-pointer"
              >
                <span>View all</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 5: WHY CHOOSE US?
          Range: [0.70, 0.80)
          Planet: Top Right (cx: 0.80, cy: 0.30, ⌀: 0.34)
          Text: Title (top left), 4 Live Values across bottom
          Hover/focus on 4 values animates icon and pulses mapped satellite
          ============================================================ */}
      <section
        id="slide-ch5-trusted-enterprise"
        aria-label="Chapter 5: Why Choose Us"
        data-chapter="4"
        data-state={chapterStates[4]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[4] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full space-y-6"
          style={{
            transform:
              'scale(var(--fit, 1)) translate3d(0, calc(var(--parallax-y, 0vh) * 0.25), 0) skewY(calc(var(--velocity-skew, 0deg) * 0.45))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="max-w-2xl space-y-2.5 p-3 sm:p-4 rounded-xl"
          >
            {/* Verified Accreditation Badges */}
            <div className="chapter-eyebrow flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0]">
                <Award className="w-3.5 h-3.5 text-[#65DCD0]" />
                SAP Gold Partner &amp; Award Winner
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                ISO 27001 Certified ISMS
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 border border-blue-500/20 text-sky-300">
                SAP PCoE &amp; Direct Vendor Status
              </span>
            </div>

            <SplitTitle text="Why Choose Us?" size="display-l" />
            <p className="slide-desc chapter-lead text-xs sm:text-sm text-slate-300 font-normal">
              Experience unparalleled quality and commitment across mission-critical enterprise transformations.
            </p>

            {/* Verified Live Enterprise Scale Counters */}
            <div
              className="chapter-item-row flex flex-wrap items-center gap-4 sm:gap-6 pt-1 text-left"
              style={{ '--item-delay': '0.02s' } as React.CSSProperties}
            >
              <div className="flex items-baseline gap-1.5">
                <span data-numeric="true" className="text-base sm:text-lg font-bold text-white font-mono">300+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider">Consultants</span>
              </div>
              <div className="w-px h-3.5 bg-white/20 hidden sm:block" />
              <div className="flex items-baseline gap-1.5">
                <span data-numeric="true" className="text-base sm:text-lg font-bold text-[#65DCD0] font-mono">50+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider">Clients</span>
              </div>
              <div className="w-px h-3.5 bg-white/20 hidden sm:block" />
              <div className="flex items-baseline gap-1.5">
                <span data-numeric="true" className="text-base sm:text-lg font-bold text-[#38BDF8] font-mono">30+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider">Packaged Solutions</span>
              </div>
              <div className="w-px h-3.5 bg-white/20 hidden sm:block" />
              <div className="flex items-baseline gap-1.5">
                <span data-numeric="true" className="text-base sm:text-lg font-bold text-[#FFB547] font-mono">2</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider">Global Delivery Centres</span>
              </div>
            </div>
          </div>

          {/* 4 Architectural Value Pillar Cards with Mapped Satellite Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 py-2">
            {/* 0: Around the Clock Support */}
            <div
              tabIndex={0}
              onMouseEnter={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 0 } })
                  );
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              onFocus={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 0 } })
                  );
                }
              }}
              onPointerMove={handleSpotlightMove}
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className="linear-spotlight chapter-item-row p-4 sm:p-5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-2xl bg-[#081322]/65 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-teal-500/40 hover:bg-[#0B192B]/80 hover:-translate-y-0.5"
              style={{ '--item-delay': '0.04s' } as React.CSSProperties}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-[#65DCD0] flex items-center justify-center border border-teal-500/20 shrink-0 group-hover:scale-105 group-hover:border-[#22A9A2] transition-all duration-300 shadow-sm shadow-teal-500/10">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span data-numeric="true" className="text-xs font-mono tracking-wider uppercase text-teal-300/90 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                    24/7/365 Ops
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-sm sm:text-base font-semibold text-white tracking-wide group-hover:text-[#65DCD0] transition-colors">
                    Around the Clock Support
                  </h4>
                  <p className="text-xs font-sans font-medium text-teal-400/85 uppercase tracking-wider mt-0.5">
                    Continuous Operations
                  </p>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed font-light">
                  Continuous technical and functional operational support to safeguard critical enterprise processes.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/[0.08] space-y-1.5 text-xs text-slate-400">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                  <span>2 GDCs (India &amp; Malaysia) + AU onshore</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                  <span>Follow-the-sun L1–L3 SLA-backed coverage</span>
                </div>
              </div>
            </div>

            {/* 1: Swift Implementation */}
            <div
              tabIndex={0}
              onMouseEnter={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 1 } })
                  );
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              onFocus={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 1 } })
                  );
                }
              }}
              onPointerMove={handleSpotlightMove}
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className="linear-spotlight chapter-item-row p-4 sm:p-5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-2xl bg-[#081322]/65 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-blue-500/40 hover:bg-[#0B192B]/80 hover:-translate-y-0.5"
              style={{ '--item-delay': '0.08s' } as React.CSSProperties}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#38BDF8] flex items-center justify-center border border-blue-500/20 shrink-0 group-hover:scale-105 group-hover:border-[#38BDF8] transition-all duration-300 shadow-sm shadow-blue-500/10">
                    <Zap className="w-5 h-5" />
                  </div>
                  <span data-numeric="true" className="text-xs font-mono tracking-wider uppercase text-sky-300/90 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                    30+ Accelerators
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-sm sm:text-base font-semibold text-white tracking-wide group-hover:text-[#38BDF8] transition-colors">
                    Swift Implementation
                  </h4>
                  <p className="text-xs font-sans font-medium text-sky-400/85 uppercase tracking-wider mt-0.5">
                    Agile Accelerators
                  </p>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed font-light">
                  Agile implementation methodologies and pre-configured accelerators to ensure rapid time-to-value.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/[0.08] space-y-1.5 text-xs text-slate-400">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>HR Imprint &amp; Peoplesoft Test Framework</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>Fast-track pathways for S/4HANA &amp; BTP</span>
                </div>
              </div>
            </div>

            {/* 2: ROI Driven Strategy */}
            <div
              tabIndex={0}
              onMouseEnter={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 2 } })
                  );
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              onFocus={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 2 } })
                  );
                }
              }}
              onPointerMove={handleSpotlightMove}
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className="linear-spotlight chapter-item-row p-4 sm:p-5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-2xl bg-[#081322]/65 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-amber-500/40 hover:bg-[#0B192B]/80 hover:-translate-y-0.5"
              style={{ '--item-delay': '0.12s' } as React.CSSProperties}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#FFB547] flex items-center justify-center border border-amber-500/20 shrink-0 group-hover:scale-105 group-hover:border-[#FFB547] transition-all duration-300 shadow-sm shadow-amber-500/10">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-sans font-medium tracking-wider uppercase text-amber-300/90 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    Clean Core &amp; ALM
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-sm sm:text-base font-semibold text-white tracking-wide group-hover:text-[#FFB547] transition-colors">
                    ROI Driven Strategy
                  </h4>
                  <p className="text-xs font-sans font-medium text-amber-400/85 uppercase tracking-wider mt-0.5">
                    TCO Reduction
                  </p>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed font-light">
                  Measurable business outcomes focused on total cost of ownership reduction and operational efficiency.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/[0.08] space-y-1.5 text-xs text-slate-400">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#FFB547] shrink-0 mt-0.5" />
                  <span>Demonstrated TCO reduction across 50+ clients</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#FFB547] shrink-0 mt-0.5" />
                  <span>Clean Core architecture for agility</span>
                </div>
              </div>
            </div>

            {/* 3: Customer Driven Focus */}
            <div
              tabIndex={0}
              onMouseEnter={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 3 } })
                  );
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              onFocus={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 3 } })
                  );
                }
              }}
              onPointerMove={handleSpotlightMove}
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className="linear-spotlight chapter-item-row p-4 sm:p-5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-2xl bg-[#081322]/65 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-violet-500/40 hover:bg-[#0B192B]/80 hover:-translate-y-0.5"
              style={{ '--item-delay': '0.16s' } as React.CSSProperties}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-[#9B6BFF] flex items-center justify-center border border-violet-500/20 shrink-0 group-hover:scale-105 group-hover:border-[#9B6BFF] transition-all duration-300 shadow-sm shadow-violet-500/10">
                    <Users2 className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-sans font-medium tracking-wider uppercase text-purple-300/90 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                    Award Winner
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-sm sm:text-base font-semibold text-white tracking-wide group-hover:text-[#9B6BFF] transition-colors">
                    Customer Driven Focus
                  </h4>
                  <p className="text-xs font-sans font-medium text-purple-400/85 uppercase tracking-wider mt-0.5">
                    Embedded Culture
                  </p>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed font-light">
                  Dedicated collaborative consulting culture embedding our experts directly into client transformation teams.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/[0.08] space-y-1.5 text-xs text-slate-400">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#9B6BFF] shrink-0 mt-0.5" />
                  <span>Winner: SAP ANZ Partner Maturity Award 2025</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#9B6BFF] shrink-0 mt-0.5" />
                  <span>SAP Direct Vendor &amp; PCoE Certified Partner</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footprint & Trust Strip */}
          <div
            className="chapter-item-row flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-400"
            style={{ '--item-delay': '0.20s' } as React.CSSProperties}
          >
            <div className="flex items-center gap-2">
              <Globe2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
              <span className="text-xs">
                <strong className="text-slate-200 font-medium">Global Delivery Footprint:</strong> Melbourne (HQ), Sydney, Brisbane, Canberra, Adelaide, Perth · India &amp; Malaysia GDCs · Singapore &amp; UAE
              </span>
            </div>
            <Link
              href="/about-us"
              className="inline-flex items-center gap-1.5 text-xs text-[#65DCD0] hover:text-white transition-colors ml-auto sm:ml-0"
            >
              <span>Explore our story</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 6: PROOF (SCALE METRICS + TESTIMONIALS)
          Range: [0.80, 0.92)
          Planet: Center Top (cx: 0.50, cy: 0.22, ⌀: 0.30)
          Testimonial: 9-item logo selector row, 7s auto-advance + progress bar,
          arrows, drag/swipe, aria-live switching
          ============================================================ */}
      <section
        id="slide-ch6-verified-scale"
        aria-label="Chapter 6: Enterprise Proof"
        data-chapter="5"
        data-state={chapterStates[5]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[5] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch"
          style={{
            transform:
              'scale(var(--fit, 1)) translate3d(0, calc(var(--parallax-y, 0vh) * 0.25), 0) skewY(calc(var(--velocity-skew, 0deg) * 0.45))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          {/* Left: 4 Verified Stats separated by hairlines (lg:col-span-5) */}
          <div
            className="chapter-item-row lg:col-span-5 flex flex-col justify-between space-y-4 p-5 sm:p-6 rounded-2xl bg-[#081322]/55 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
            style={{ '--item-delay': '0.04s' } as React.CSSProperties}
          >
            <div className="space-y-1">
              <p className="chapter-eyebrow text-[#21C9BE]">
                we deliver proof of value solutions
              </p>
              <SplitTitle text="The Inside Scoop" size="display-l" />
              <p className="chapter-row-desc italic">Hear it from our clients</p>
              <div className="kinetic-rule h-px w-full bg-white/10 pt-2" aria-hidden="true" />
            </div>

            {/* 4 Stats Rows with Geist Mono tabular figures */}
            <StatTiles active={chapterStates[5] !== 'idle'} />
          </div>

          {/* Right: Testimonial Plate (data-surface, ONE allowed surface §A4) */}
          <TestimonialPlate active={chapterStates[5] !== 'idle'} />
        </div>
      </section>

      {/* ============================================================
          CHAPTER 7: CLIENTS (LOGO WALL) (§4.3)
          Range: [CHAPTER_STARTS[6], CHAPTER_STARTS[7])
          Planet: Center Bottom (cx: 0.50, cy: 1.12, ⌀: 0.95, yaw: 0°, dim: 0.5)
          Text Zone: heading x 0.06 - 0.50 at top; full-bleed logo marquee at y 0.46 - 0.74
          Two opposing marquees with drag inertia, testimonial buttons -> Ch6
          ============================================================ */}
      <section
        id="slide-ch7-clients-wall"
        aria-label="Chapter 7: Our clients"
        data-chapter="6"
        data-state={chapterStates[6]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[6] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full space-y-4 sm:space-y-5"
          style={{
            transform:
              'scale(var(--fit, 1)) translate3d(0, calc(var(--parallax-y, 0vh) * 0.25), 0) skewY(calc(var(--velocity-skew, 0deg) * 0.45))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          {/* Header Row: Title & Pause Toggle (No eyebrow, no Ch6 proof line §4.3) */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 max-w-full">
            <div
              className="max-w-xl space-y-1 p-3 sm:p-4 rounded-xl"
            >
              <SplitTitle text="Our clients" size="display-l" />
              <p className="slide-desc chapter-lead">
                Trusted by enterprise leaders across Australia, New Zealand, and global markets.
              </p>
            </div>

            {/* Single a11y Pause / Play toggle button (WCAG 2.2 AA) */}
            <div className="chapter-actions flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMarqueePaused((prev) => !prev)}
                aria-label={marqueePaused ? 'Resume client marquee motion' : 'Pause client marquee motion'}
                title={marqueePaused ? 'Resume marquee' : 'Pause marquee'}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-xs font-sans text-slate-300 hover:text-white hover:border-[#22A9A2] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all cursor-pointer"
              >
                {marqueePaused ? <Play className="w-3.5 h-3.5 text-[#65DCD0]" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{marqueePaused ? 'Resume motion' : 'Pause motion'}</span>
              </button>
            </div>
          </div>

          {/* Two Opposing Full-Bleed Marquees with Edge Fade Mask & Drag Inertia (§4.3) */}
          <div className="chapter-item-row space-y-3 py-1 marquee-edge-mask" style={{ '--item-delay': '0.08s' } as React.CSSProperties}>
            <DraggableMarquee
              clients={CLIENTS_ROW_1}
              direction="left"
              speedSec={60}
              paused={marqueePaused || chapterStates[6] === 'idle'}
              onSelectTestimonial={handleSelectTestimonialClient}
              isReducedMotion={isReducedMotion}
            />
            <DraggableMarquee
              clients={CLIENTS_ROW_2}
              direction="right"
              speedSec={72}
              paused={marqueePaused || chapterStates[6] === 'idle'}
              onSelectTestimonial={handleSelectTestimonialClient}
              isReducedMotion={isReducedMotion}
            />
          </div>

          {/* Testimonial Cue hint */}
          <div className="chapter-bottom-cue flex items-center justify-between text-xs text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
              <span>Click highlighted client logos to read their verified testimonials</span>
            </span>
            <span className="text-slate-400 hidden sm:inline">Drag marquee horizontally to inspect</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 8: CONSULTATION CTA (§4.2)
          Range: [CHAPTER_STARTS[7], 1.00]
          Planet: Left (cx: 0.26, cy: 0.54, ⌀: 0.58) — Bookend with Hero
          Text: Right (x: 0.52 - 0.94), Satellites converge
          Magnetic CTA, satellite nudge on hover, email copy + toast, quick links
          ============================================================ */}
      <section
        id="slide-ch8-final-cta"
        aria-label="Chapter 8: Experience Premium and Personalised Consultations"
        data-chapter="7"
        data-state={chapterStates[7]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[7] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-end"
          style={{
            transform:
              'scale(var(--fit, 1)) translate3d(0, calc(var(--parallax-y, 0vh) * 0.25), 0) skewY(calc(var(--velocity-skew, 0deg) * 0.45))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[48%] xl:w-[46%] space-y-4 sm:space-y-4 p-4 sm:p-6 rounded-2xl text-left"
          >
            <div className="space-y-1">
              <div className="chapter-eyebrow inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0]">
                <span>Next Steps</span>
              </div>
              <SplitTitle text="Experience Premium and Personalised Consultations" mobileText="Personalised Consultations" size="display-m" />
            </div>

            <p className="slide-desc chapter-lead">
              Benefit from expert advice and tailored consultations to enhance your business outcomes.
            </p>

            {/* Quick Links Row (§E: Email click-to-copy, Phone, LinkedIn) */}
            <div className="kinetic-rule h-px w-full bg-white/10" aria-hidden="true" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                onPointerMove={handleSpotlightMove}
                data-cursor="VIEW"
                aria-label="Copy email address"
                style={{ '--item-delay': '0.04s' } as React.CSSProperties}
                className="chapter-item-row linear-spotlight flex items-center gap-2.5 p-2.5 rounded-xl bg-[#081322]/65 hover:bg-[#0B192B]/85 backdrop-blur-xl border border-white/[0.10] hover:border-[#22A9A2]/45 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-all text-left cursor-pointer group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#22A9A2]/20 text-[#65DCD0] flex items-center justify-center shrink-0">
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 uppercase font-sans">Email (Copy)</div>
                  <div className="text-xs text-white font-medium truncate">info@inkitsolutions.com.au</div>
                </div>
              </button>

              <a
                href="tel:+61423297917"
                onPointerMove={handleSpotlightMove}
                data-cursor="OPEN"
                aria-label="Call INK IT Solutions"
                style={{ '--item-delay': '0.08s' } as React.CSSProperties}
                className="chapter-item-row linear-spotlight flex items-center gap-2.5 p-2.5 rounded-xl bg-[#081322]/65 hover:bg-[#0B192B]/85 backdrop-blur-xl border border-white/[0.10] hover:border-[#38BDF8]/45 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-all text-left group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#38BDF8]/20 text-[#38BDF8] flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 uppercase font-sans">Phone</div>
                  <div data-numeric="true" className="text-xs text-white font-medium truncate">04 23297917</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/company/ink-it-solutions/?originalSubdomain=in"
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={handleSpotlightMove}
                data-cursor="OPEN"
                aria-label="Visit LinkedIn profile"
                style={{ '--item-delay': '0.12s' } as React.CSSProperties}
                className="chapter-item-row linear-spotlight flex items-center gap-2.5 p-2.5 rounded-xl bg-[#081322]/65 hover:bg-[#0B192B]/85 backdrop-blur-xl border border-white/[0.10] hover:border-[#9B6BFF]/45 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-all text-left group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#9B6BFF]/20 text-[#9B6BFF] flex items-center justify-center shrink-0">
                  <LinkedinIcon className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 uppercase font-sans">LinkedIn</div>
                  <div className="text-xs text-white font-medium truncate">Connect</div>
                </div>
              </a>
            </div>

            {/* Address */}
            <div
              className="chapter-item-row flex items-center gap-2 text-xs text-slate-400 pt-1"
              style={{ '--item-delay': '0.16s' } as React.CSSProperties}
            >
              <MapPin className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
              <span>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004</span>
            </div>

            {/* Magnetic CTA with Satellite Proximity Nudge on Hover */}
            <div className="chapter-actions pt-2">
              <Link
                href="/contact-us"
                data-cursor="EXPLORE"
                onMouseEnter={() => {
                  scrollDirector.setSatellitesNudged(true);
                }}
                onMouseLeave={() => {
                  scrollDirector.setSatellitesNudged(false);
                }}
                className="magnetic-cta apple-cta-primary inline-flex items-center gap-2.5 h-[48px] px-7 rounded-full text-[#041817] font-semibold text-[15px] tracking-tight cursor-pointer"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
