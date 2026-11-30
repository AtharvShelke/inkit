'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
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
} from 'lucide-react';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
import { scrollDirector, CHAPTER_TITLES, CHAPTER_STARTS, CHAPTER_RAIL_NAMES, SCROLL_STEPS } from './ScrollDirector';
import { SplitTitle } from './SplitTitle';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { TESTIMONIALS } from '@/data/testimonials';
import { AnimatedCounter } from '@/components/system/AnimatedCounter';
import type {
  HomepagePayload,
  SapActivateStage,
  ServiceDTO,
  TestimonialDTO,
} from '@/lib/cms-types';

const FALLBACK_ACTIVATE_STAGES: SapActivateStage[] = [
  {
    step: 1,
    phase: 'Discover',
    headline: 'Value Discovery & Cloud Readiness',
    description: 'Assess ERP landscape complexity, custom code footprint, and business value drivers.',
    deliverables: ['Landscape Assessment', 'Clean-Core Baseline', 'Architecture Blueprint'],
  },
  {
    step: 2,
    phase: 'Prepare',
    headline: 'Governance & BTP Provisioning',
    description: 'Establish program charter, SAP Cloud ALM, and align measurable transformation KPIs.',
    deliverables: ['Program Charter', 'BTP Environment', 'Migration Strategy'],
  },
  {
    step: 3,
    phase: 'Explore',
    headline: 'Fit-to-Standard Workshops',
    description: 'Validate SAP Best Practices and scope upgrade-safe side-by-side BTP extensions.',
    deliverables: ['Fit-to-Standard Backlog', 'Integration Spec', 'Security Matrix'],
  },
  {
    step: 4,
    phase: 'Realize',
    headline: 'Agile Sprints & Side-by-Side Build',
    description: 'Configure core modules, build CAP/RAP extensions, and automate regression testing.',
    deliverables: ['Sprint Releases', 'CPI / Event Mesh Flows', 'UAT Verification'],
  },
  {
    step: 5,
    phase: 'Deploy',
    headline: 'Mock Cutovers & Controlled Go-Live',
    description: 'Execute dress-rehearsal data loads, cutover verification, and hypercare command.',
    deliverables: ['Mock Cutover Sign-Off', 'Role Enablement', 'Production Cutover'],
  },
  {
    step: 6,
    phase: 'Run',
    headline: '24x7 Managed AMS Operations',
    description: 'Operate global workloads under ISO/IEC 27001 controls across APAC, India, US, and EMEA.',
    deliverables: ['L1-L3 SLA Support', 'Release Regression', 'Compliance Audits'],
  },
  {
    step: 7,
    phase: 'Innovate',
    headline: 'Continuous AI & Process Automation',
    description: 'Adopt quarterly SAP BTP, Signavio, Datasphere, and Joule AI innovations continuously.',
    deliverables: ['Process Mining', 'Joule AI Skills', 'Composable Roadmap'],
  },
];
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
  const [counts, setCounts] = useState({
    consultants: 300,
    packaged: 30,
    pocs: 45,
    clients: 50,
  });

  useEffect(() => {
    if (!active) return;
    const isReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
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
      setCounts({
        consultants: Math.round(ease * 300),
        packaged: Math.round(ease * 30),
        pocs: Math.round(ease * 45),
        clients: Math.round(ease * 50),
      });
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
        className="chapter-item-row stat-tile p-3.5 rounded-xl linear-surface"
        style={{ '--item-delay': '0.04s' } as React.CSSProperties}
      >
        <div data-numeric className="text-2xl sm:text-3xl font-extrabold text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)]">
          {counts.consultants}
        </div>
        <div className="text-[11px] font-sans uppercase tracking-wider text-slate-300 font-medium mt-1">Consultants</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-3.5 rounded-xl linear-surface"
        style={{ '--item-delay': '0.08s' } as React.CSSProperties}
      >
        <div data-numeric className="text-2xl sm:text-3xl font-extrabold text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)]">
          {counts.packaged}+
        </div>
        <div className="text-[11px] font-sans uppercase tracking-wider text-slate-300 font-medium mt-1">Packaged Solutions</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-3.5 rounded-xl linear-surface"
        style={{ '--item-delay': '0.12s' } as React.CSSProperties}
      >
        <div data-numeric className="text-2xl sm:text-3xl font-extrabold text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)]">
          {counts.pocs}
        </div>
        <div className="text-[11px] font-sans uppercase tracking-wider text-slate-300 font-medium mt-1">Delivered POCs</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-3.5 rounded-xl linear-surface"
        style={{ '--item-delay': '0.16s' } as React.CSSProperties}
      >
        <div data-numeric className="text-2xl sm:text-3xl font-extrabold text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)]">
          {counts.clients}+
        </div>
        <div className="text-[11px] font-sans uppercase tracking-wider text-slate-300 font-medium mt-1">Enterprise Clients</div>
      </div>
    </div>
  );
});

const TestimonialPlate = React.memo(function TestimonialPlate({
  active,
  testimonials,
}: {
  active: boolean;
  testimonials?: TestimonialDTO[];
}) {
  const items = testimonials && testimonials.length > 0 ? testimonials : TESTIMONIALS;
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const safeTestimonialIdx = testimonialIdx % Math.max(1, items.length);
  const [testimonialProgress, setTestimonialProgress] = useState(0);
  const [isManualNav, setIsManualNav] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const testimonialTouchStartXRef = useRef(0);

  // Sync active testimonial with 3D constellation star
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-constellation-node', {
          detail: { type: 'testimonials', index: safeTestimonialIdx },
        })
      );
    }
  }, [safeTestimonialIdx]);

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
      const foundIdx = items.findIndex(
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
  }, [items]);

  useEffect(() => {
    if (carouselPaused || !active || items.length <= 1) return;

    const tickMs = 50;
    const totalMs = 7000;
    const interval = setInterval(() => {
      setTestimonialProgress((prev) => {
        const next = prev + (tickMs / totalMs) * 100;
        if (next >= 100) {
          setIsManualNav(false);
          setTestimonialIdx((curr) => (curr + 1) % items.length);
          return 0;
        }
        return next;
      });
    }, tickMs);

    return () => clearInterval(interval);
  }, [carouselPaused, active, items.length]);

  const handleTestimonialChange = useCallback((newIdx: number) => {
    setIsManualNav(true);
    setTestimonialIdx(newIdx);
    setTestimonialProgress(0);
  }, []);

  const item = items[safeTestimonialIdx] || items[0];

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
          handleTestimonialChange((safeTestimonialIdx - 1 + items.length) % items.length);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleTestimonialChange((safeTestimonialIdx + 1) % items.length);
        }
      }}
      onTouchStart={(e) => {
        testimonialTouchStartXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].clientX - testimonialTouchStartXRef.current;
        if (diff > 40) {
          handleTestimonialChange((safeTestimonialIdx - 1 + items.length) % items.length);
        } else if (diff < -40) {
          handleTestimonialChange((safeTestimonialIdx + 1) % items.length);
        }
      }}
      className="chapter-item-row lg:col-span-7 linear-surface-elevated p-5 sm:p-6 rounded-2xl border border-white/10 flex flex-col justify-between space-y-3.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2]"
      style={{ '--item-delay': '0.15s' } as React.CSSProperties}
    >
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <span className="chapter-eyebrow text-[#65DCD0] flex items-center gap-1.5 font-medium text-xs tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
          Verified Client Testimonials
        </span>

        {/* Navigation arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleTestimonialChange((safeTestimonialIdx - 1 + items.length) % items.length)}
            className="w-8 h-8 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Previous client testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-slate-400">
            {safeTestimonialIdx + 1}/{items.length}
          </span>
          <button
            type="button"
            onClick={() => handleTestimonialChange((safeTestimonialIdx + 1) % items.length)}
            className="w-8 h-8 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Next client testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Logo Selector Row */}
      <div
        role="tablist"
        aria-label="Testimonial clients"
        className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none"
      >
        {items.map((t, idx) => {
          const isActive = safeTestimonialIdx === idx;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Select testimonial from ${t.client}`}
              onClick={() => handleTestimonialChange(idx)}
              className={`px-3 py-1 rounded-full text-xs font-sans font-medium whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 border ${
                isActive
                  ? 'bg-[#22A9A2]/25 text-white border-[#22A9A2] shadow-[0_0_12px_rgba(34,169,162,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border-white/5'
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
          className="h-full bg-gradient-to-r from-[#22A9A2] via-[#65DCD0] to-[#A2FFF7] shadow-[0_0_8px_rgba(34,169,162,0.6)] transition-all duration-75"
          style={{ width: `${testimonialProgress}%` }}
        />
      </div>

      {/* Testimonial Quote with Aria-Live Switching */}
      <div
        aria-live={isManualNav ? 'polite' : 'off'}
        className="space-y-3 min-h-[115px] flex flex-col justify-between"
      >
        <div>
          <h5 className="text-sm sm:text-base font-bold text-[#65DCD0] mb-1.5 flex items-center gap-1.5">
            <span className="text-[#22A9A2] font-serif text-lg leading-none">“</span>
            <span>{item.quoteTitle}</span>
          </h5>
          <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed pl-3 border-l border-[#22A9A2]/40">
            “{item.quote}”
          </p>
        </div>

        <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
          <div>
            <span className="text-xs sm:text-sm font-bold text-white block">{item.client}</span>
            <span className="text-xs text-slate-400 font-light">{item.role}</span>
          </div>
          {'logoSrc' in item && item.logoSrc && (
            <div className="w-22 h-8 relative shrink-0 p-1 rounded-md bg-white/[0.04] border border-white/10 flex items-center justify-center">
              <Image
                src={item.logoSrc as string}
                alt={item.client}
                fill
                sizes="88px"
                className="object-contain brightness-110 filter p-1"
              />
            </div>
          )}
        </div>
      </div>

      {/* Screen reader full transcript */}
      <div className="sr-only" aria-label="All Client Testimonials">
        {items.map((t) => (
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
              className={`group relative flex items-center justify-center rounded-full border-2 border-[#22A9A2]/80 hover:border-[#65DCD0] bg-white/[0.05] hover:bg-[#22A9A2]/15 backdrop-blur-md transition-all duration-300 cursor-pointer shadow-[0_0_16px_rgba(34,169,162,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_0_24px_rgba(34,169,162,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] shrink-0 hover:scale-105 ${
                c.logoSrc ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square' : 'h-16 sm:h-20 px-5 sm:px-6'
              }`}
              aria-label={`View ${c.name} testimonial quote`}
            >
              {c.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-2">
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
              className={`flex items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.045] backdrop-blur-md hover:bg-white/[0.08] hover:border-white/35 transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_16px_rgba(0,0,0,0.35)] shrink-0 hover:scale-105 ${
                c.logoSrc ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square' : 'h-16 sm:h-20 px-5 sm:px-6'
              }`}
              title={c.name}
            >
              {c.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-2">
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

export function Slides({ initialData }: { initialData?: HomepagePayload }) {
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [activeProofTab, setActiveProofTab] = useState<'testimonials' | 'cases' | 'insights'>('testimonials');
  const [activeActivateStep, setActiveActivateStep] = useState<number>(0);

  const serviceBySlug = React.useMemo(() => {
    const map = new Map<string, ServiceDTO>();
    for (const svc of initialData?.services || []) {
      map.set(svc.slug, svc);
    }
    return map;
  }, [initialData?.services]);

  const activateStages = initialData?.sapActivateStages?.length
    ? initialData.sapActivateStages
    : FALLBACK_ACTIVATE_STAGES;
  const activeStage = activateStages[activeActivateStep] || activateStages[0];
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
  const [activePackagedIdx, setActivePackagedIdx] = useState<number>(0);
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);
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

      // Synchronize sequential step sub-element states
      if (state.currentStepData) {
        const step = state.currentStepData;
        if (step.subType === 'milestone' && typeof step.subIndex === 'number') {
          setMilestoneIdx(step.subIndex);
        } else if (step.subType === 'family' && typeof step.subIndex === 'number') {
          if (activeFamilyIdxRef.current !== step.subIndex) {
            activeFamilyIdxRef.current = step.subIndex;
            setActiveFamilyIdx(step.subIndex);
            if (typeof window !== 'undefined') {
              window.dispatchEvent(
                new CustomEvent('inkit-satellite-highlight', { detail: { index: step.subIndex } })
              );
            }
          }
        } else if (step.subType === 'packaged' && typeof step.subIndex === 'number') {
          setActivePackagedIdx(step.subIndex);
        } else if (step.subType === 'pillar' && typeof step.subIndex === 'number') {
          setActivePillarIdx(step.subIndex);
          if (typeof window !== 'undefined') {
            window.dispatchEvent(
              new CustomEvent('inkit-satellite-highlight', { detail: { index: step.subIndex } })
            );
          }
        } else if (step.subType === 'proofTab' && typeof step.subValue === 'string') {
          setActiveProofTab(step.subValue as 'testimonials' | 'cases' | 'insights');
        }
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

      // Restrained chapter progress opacity (no scroll-tied skew or wave parallax)
      const isReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!isReduced && typeof document !== 'undefined') {
        const range = CHAPTER_RANGES[ch] || CHAPTER_RANGES[0];
        const span = Math.max(0.001, range.end - range.start);
        const p = Math.max(0, Math.min(1, (scroll - range.start) / span));

        // Opacity 1 until 88%, then fades cleanly to 0 by 100%
        const progressOpacity = p < 0.88 ? 1 : Math.max(0, 1 - (p - 0.88) / 0.12);

        let activeEl = chapterWrapperCacheRef.current.get(ch);
        if (activeEl === undefined) {
          activeEl = document.querySelector<HTMLElement>(
            `.chapter-safe-wrapper[data-chapter="${ch}"]`
          );
          chapterWrapperCacheRef.current.set(ch, activeEl);
        }
        if (activeEl) {
          activeEl.style.setProperty('--progress-opacity', `${progressOpacity.toFixed(3)}`);
        }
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

      const key = e.key;

      // Digits 1-9 jump directly to chapters 0-8 (§4.1)
      if (/^[1-9]$/.test(key)) {
        e.preventDefault();
        const chTarget = parseInt(key, 10) - 1;
        scrollDirector.scrollToChapter(chTarget);
        return;
      }

      // Next step: ArrowDown, PageDown, j, J, Space (without Shift)
      if (
        key === 'ArrowDown' ||
        key === 'PageDown' ||
        key === 'j' ||
        key === 'J' ||
        (key === ' ' && !e.shiftKey)
      ) {
        e.preventDefault();
        scrollDirector.stepNext();
        return;
      }

      // Previous step: ArrowUp, PageUp, k, K, Shift+Space
      if (
        key === 'ArrowUp' ||
        key === 'PageUp' ||
        key === 'k' ||
        key === 'K' ||
        (key === ' ' && e.shiftKey)
      ) {
        e.preventDefault();
        scrollDirector.stepPrev();
        return;
      }

      // Home: First step (Hero)
      if (key === 'Home') {
        e.preventDefault();
        scrollDirector.goToStep(0);
        return;
      }

      // End: Last step (Footer)
      if (key === 'End') {
        e.preventDefault();
        scrollDirector.goToStep(scrollDirector.totalSteps - 1);
        return;
      }

      // Digits 1-8 jump directly to that chapter's primary step
      if (/^[1-8]$/.test(key)) {
        e.preventDefault();
        const chTarget = parseInt(key, 10) - 1;
        scrollDirector.goToChapterStep(chTarget);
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

    // 2. Start entering when previous chapter reaches >= 70% of exit (≈ 180ms)
    const enterTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === activeChapter ? 'entering' : s))
      );
    }, 180);

    // 3. Complete exit for previous chapter (250ms)
    const exitTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === prev ? 'idle' : s))
      );
    }, 250);

    // 4. Complete entrance -> active state (650ms, filter guaranteed 'none')
    const activeTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === activeChapter ? 'active' : s))
      );
    }, 650);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(exitTimer);
      clearTimeout(activeTimer);
    };
  }, [activeChapter]);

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

      {/* Global Bottom-Left Interactive Chapter Wayfinder */}
      <nav
        aria-label="Chapter step navigation"
        className="chapter-counter fixed bottom-5 left-[var(--safe-x,24px)] z-20 pointer-events-auto flex items-center gap-1.5 rounded-full bg-[#050B17]/80 border border-white/15 backdrop-blur-md px-2 py-1 text-xs font-sans text-slate-300 shadow-lg select-none"
      >
        <button
          type="button"
          onClick={() => scrollDirector.scrollToChapter(Math.max(0, activeChapter - 1))}
          disabled={activeChapter === 0}
          aria-label="Previous chapter"
          className="w-6 h-6 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronUp className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-1.5 px-1.5">
          <span data-numeric className="font-semibold text-white tabular-nums tracking-wider text-xs">
            {activeChapter + 1}/8
          </span>
          <span className="text-white/25">·</span>
          <span className="text-xs font-medium text-[#65DCD0] max-w-[110px] sm:max-w-none truncate">
            {CHAPTER_RAIL_NAMES[activeChapter] || `Chapter ${activeChapter + 1}`}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            scrollDirector.scrollToChapter(activeChapter < 7 ? activeChapter + 1 : 0)
          }
          aria-label={
            activeChapter < 7
              ? `Next chapter: ${CHAPTER_RAIL_NAMES[activeChapter + 1]}`
              : 'Back to top'
          }
          className="inline-flex items-center gap-1 h-6 pl-2 pr-2.5 rounded-full bg-[#22A9A2]/15 hover:bg-[#22A9A2]/25 border border-[#22A9A2]/30 text-[#54F0E4] hover:text-white text-xs font-medium transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline">
            {activeChapter < 7 ? `Next: ${CHAPTER_RAIL_NAMES[activeChapter + 1]}` : 'Top'}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${
              activeChapter === 7 ? 'rotate-180' : ''
            }`}
          />
        </button>
      </nav>

      {/* Chapter 1 Interactive Scroll Cue (Bottom-Center) */}
      {activeChapter === 0 && (
        <button
          type="button"
          onClick={() => scrollDirector.scrollToChapter(1)}
          aria-label="Scroll to Who We Are section"
          className={`scroll-cue fixed bottom-5 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 transition-opacity duration-500 z-20 pointer-events-auto cursor-pointer group ${
            showScrollCue ? 'opacity-90 hover:opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          data-cursor="SCROLL"
        >
          <span className="text-xs font-sans font-semibold tracking-widest uppercase text-slate-300 group-hover:text-[#65DCD0] transition-colors drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            Explore Story
          </span>
          <ChevronDown className="w-4 h-4 text-[#54F0E4] animate-bounce" />
        </button>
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
              'scale(var(--fit, 1))',
            transformOrigin: 'right center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[52%] xl:w-[50%] space-y-3 sm:space-y-3.5 py-2 px-3 sm:py-3 sm:px-5 rounded-2xl pointer-events-auto"
          >
            {/* Eyebrow Pill: Linear-grade with concentric radar beacon */}
            <div className="chapter-eyebrow inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full linear-pill border-[#22A9A2]/35 text-[#65DCD0] !text-[12px] sm:!text-[13px] shadow-[0_0_20px_rgba(34,169,162,0.12)]">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="radar-ping-ring absolute inline-flex h-full w-full rounded-full bg-[#22A9A2]/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22A9A2]" />
              </span>
              <span className="font-medium tracking-tight">SAP Gold Partner · Clean-Core &amp; Enterprise AI</span>
            </div>

            {/* Title: Display XL (§B3) */}
            <SplitTitle
              text="Enterprise SAP & Cloud Transformation"
              as="h1"
              size="display-xl"
              style={{ fontSize: 'clamp(2.75rem, min(4.8vw, 11.5cqh), 5.75rem)' }}
            />

            {/* Lead: Clear Positioning (What, Who, Value) */}
            <p className="slide-desc chapter-lead leading-relaxed !max-w-[48ch] !text-[16px] sm:!text-[18px] lg:!text-[19px]">
              We help global enterprises modernize SAP S/4HANA, SuccessFactors, CX, PeopleSoft, and BTP—faster, upgrade-safe, and backed by ISO/IEC 27001 governance.
            </p>

            {/* CTAs: Staggered entrance (§B4) with High-End Linear × Apple tactile buttons */}
            <div className="chapter-actions flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/services"
                data-cursor="EXPLORE"
                className="magnetic-cta group inline-flex items-center gap-2.5 h-[50px] sm:h-[54px] px-7 rounded-full specular-primary-btn text-[#04201E] font-semibold text-[15px] sm:text-base tracking-normal cursor-pointer"
              >
                <span>Explore capabilities</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact-us?mode=consultation"
                data-cursor="VIEW"
                className="magnetic-cta inline-flex items-center gap-2 h-[50px] sm:h-[54px] px-7 rounded-full specular-glass-btn text-[#F4F7FA] font-semibold text-[15px] sm:text-base tracking-normal cursor-pointer"
              >
                <span>Book consultation</span>
              </Link>
            </div>

            {/* Accreditations & Partnerships Strip (Full-Color Badges on Frosted Chips) */}
            <div className="chapter-item-row pt-3 border-t border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs sm:text-[13px] font-sans">
                <span className="font-semibold text-[#65DCD0] uppercase tracking-wider">
                  Partners &amp; Accreditations
                </span>
                <span className="text-slate-400 font-light hidden sm:inline text-xs">
                  {VENDOR_STATUS_NOTE.text}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {ACCREDITATIONS.map((item) => (
                  <a
                    key={item.id}
                    href={item.destinationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    title={`${item.title} — ${item.factLine}`}
                    className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-b from-white/[0.05] to-white/[0.015] hover:from-white/[0.08] hover:to-white/[0.03] border border-white/[0.09] hover:border-[#22A9A2]/40 backdrop-blur-md flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_-6px_rgba(34,169,162,0.22),inset_0_1px_0_rgba(255,255,255,0.12)]"
                  >
                    <div className="h-9 sm:h-11 w-full flex items-center justify-center bg-white/[0.97] rounded-lg px-2.5 py-1.5 mb-2 shadow-[inset_0_1px_0_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.15)] group-hover:bg-white transition-all duration-300 group-hover:scale-[1.02]">
                      <Image
                        src={item.badgeSrc}
                        alt={item.badgeAlt}
                        width={item.badgeWidth}
                        height={item.badgeHeight}
                        className="max-h-6 sm:max-h-7 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs sm:text-[13px] font-bold text-white group-hover:text-[#65DCD0] transition-colors truncate">
                          {item.title}
                        </span>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#65DCD0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-200" />
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-300 font-light truncate mt-0.5">
                        {item.factLine}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Sourced status note for mobile */}
              <div className="flex sm:hidden items-center gap-1.5 text-[11px] text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shrink-0" />
                <span className="truncate">{VENDOR_STATUS_NOTE.text}</span>
              </div>
            </div>

            {/* Interactive Section Wayfinder & Orbit Hint */}
            <div className="chapter-bottom-cue pt-1.5 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-sans">
                <span className="text-slate-400 mr-1">Jump to:</span>
                {[
                  { label: 'Who we are', chapter: 1 },
                  { label: 'What we do', chapter: 2 },
                  { label: 'Products', chapter: 3 },
                  { label: 'Proof & results', chapter: 5 },
                ].map((jump) => (
                  <button
                    key={jump.chapter}
                    type="button"
                    onClick={() => scrollDirector.scrollToChapter(jump.chapter)}
                    className="px-3 py-1.5 rounded-full linear-pill text-slate-200 hover:text-[#65DCD0] transition-all cursor-pointer text-xs"
                  >
                    {jump.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollDirector.scrollToChapter(1)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans tracking-wide text-slate-300 hover:text-[#65DCD0] transition-colors cursor-pointer group"
              >
                <span className="inline-block w-4 h-[1px] bg-[#22A9A2] group-hover:w-6 transition-all" />
                <span>Next: Who We Are — or drag planet to orbit</span>
                <ChevronDown className="w-4 h-4 text-[#54F0E4] group-hover:translate-y-0.5 transition-transform" />
              </button>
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
              'scale(var(--fit, 1))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[46%] xl:w-[44%] space-y-3.5 p-4 sm:p-6 rounded-2xl"
          >
            <div className="flex flex-wrap items-center gap-2">
              <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0]">
                <span>Hello, Welcome to</span>
              </div>
              <span className="text-xs font-sans tracking-wider text-slate-300 px-3 py-1 rounded-full linear-pill uppercase">
                EST. 2014 · MELBOURNE, AUSTRALIA
              </span>
            </div>

            {/* Title: Display L (§B3) */}
            <SplitTitle text="INK IT SOLUTIONS" tealPrefix="INK IT" whiteSuffix="SOLUTIONS" size="display-l" />

            <p className="text-xs sm:text-sm font-medium text-[#65DCD0] tracking-tight">
              We don’t just implement software — we architect clean-core enterprise foundations that scale.
            </p>

            <p className="slide-desc chapter-lead leading-relaxed line-clamp-3">
              Founded in Melbourne in 2014, we are an SAP Gold Partner, SAP PCOE Partner, Oracle Partner, and ISO/IEC 27001:2022 certified consultancy delivering SAP, PeopleSoft, and cloud platforms across APAC, MEA, and the US.
            </p>

            {/* Verified Animated Business Metrics Strip (Linear Telemetry Bar) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/[0.08] border-y border-white/[0.08] bg-gradient-to-r from-white/[0.035] via-white/[0.015] to-white/[0.035] rounded-xl p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-left">
              <div className="pr-3">
                <AnimatedCounter
                  value="300+"
                  active={chapterStates[1] !== 'idle'}
                  className="text-lg sm:text-xl font-extrabold font-mono text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)] block"
                />
                <span className="text-[11px] font-sans tracking-wider uppercase text-slate-400 block mt-0.5">Consultants</span>
              </div>
              <div className="px-3">
                <AnimatedCounter
                  value="50+"
                  active={chapterStates[1] !== 'idle'}
                  className="text-lg sm:text-xl font-extrabold font-mono text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)] block"
                />
                <span className="text-[11px] font-sans tracking-wider uppercase text-slate-400 block mt-0.5">Enterprise Clients</span>
              </div>
              <div className="px-3">
                <AnimatedCounter
                  value="30+"
                  active={chapterStates[1] !== 'idle'}
                  className="text-lg sm:text-xl font-extrabold font-mono text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)] block"
                />
                <span className="text-[11px] font-sans tracking-wider uppercase text-slate-400 block mt-0.5">Packaged Solutions</span>
              </div>
              <div className="pl-3">
                <AnimatedCounter
                  value="45+"
                  active={chapterStates[1] !== 'idle'}
                  className="text-lg sm:text-xl font-extrabold font-mono text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)] block"
                />
                <span className="text-[11px] font-sans tracking-wider uppercase text-slate-400 block mt-0.5">Delivered PoCs</span>
              </div>
            </div>

            {/* Interactive Milestone Year Scrubber (§E: Linear × Apple Timeline) */}
            <div className="space-y-2 pt-1 border-t border-white/10">
              <div className="flex items-center justify-between text-xs font-sans font-medium text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-[#22A9A2]/15 text-[#54F0E4] font-mono text-[11px] font-bold border border-[#22A9A2]/30">
                    {MILESTONES[milestoneIdx].year}
                  </span>
                  <span className="text-white font-semibold tracking-wide">
                    {MILESTONES[milestoneIdx].tag}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous milestone"
                    disabled={milestoneIdx === 0}
                    onClick={() => setMilestoneIdx((prev) => Math.max(0, prev - 1))}
                    className="w-5 h-5 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-mono text-slate-400">
                    {milestoneIdx + 1}/{MILESTONES.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next milestone"
                    disabled={milestoneIdx === MILESTONES.length - 1}
                    onClick={() => setMilestoneIdx((prev) => Math.min(MILESTONES.length - 1, prev + 1))}
                    className="w-5 h-5 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* 12 Ticks Scrubber Slider with Glowing Connected Rail */}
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
                {/* Background Track Line */}
                <div className="absolute inset-x-1 h-[2px] bg-white/15 group-hover:bg-white/25 transition-colors" />

                {/* Active Filled Glowing Track */}
                <div
                  className="absolute left-1 h-[2px] bg-gradient-to-r from-[#22A9A2] to-[#65DCD0] shadow-[0_0_8px_rgba(34,169,162,0.6)] transition-all duration-150"
                  style={{
                    width: `${(milestoneIdx / (MILESTONES.length - 1)) * 100}%`,
                  }}
                />

                {/* 12 Ticks */}
                <div className="relative w-full flex justify-between items-center z-10 pointer-events-none">
                  {MILESTONES.map((m, idx) => {
                    const isSelected = milestoneIdx === idx;
                    const isPassed = idx <= milestoneIdx;
                    return (
                      <div
                        key={m.year}
                        className={`transition-all duration-200 flex flex-col items-center ${
                          isSelected
                            ? 'w-3.5 h-3.5 rounded-full bg-[#54F0E4] ring-4 ring-[#22A9A2]/40 shadow-[0_0_12px_#54F0E4] scale-125'
                            : isPassed
                            ? 'w-2 h-2 rounded-full bg-[#22A9A2] ring-2 ring-[#22A9A2]/20'
                            : 'w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Active Milestone Display Box (Apple Frosted Glass Card) */}
              <div className="p-3.5 rounded-xl linear-surface border-l-2 border-l-[#22A9A2] transition-all duration-200">
                <h4 className="text-xs sm:text-sm font-bold text-white mb-1 flex items-center justify-between">
                  <span>{MILESTONES[milestoneIdx].title}</span>
                  <span className="text-[10px] font-mono text-[#65DCD0] font-normal">{MILESTONES[milestoneIdx].year}</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light line-clamp-3">
                  {MILESTONES[milestoneIdx].description}
                </p>
              </div>
            </div>

            <div className="chapter-actions pt-1 flex items-center justify-between">
              <Link
                href="/our-story"
                data-cursor="VIEW"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#21C9BE] hover:text-[#54F0E4] transition-colors"
              >
                <span>Read our story</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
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
              'scale(var(--fit, 1))',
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
            {/* Header: What We Do Framing + Sub-beat counter */}
            <div className="flex items-center justify-between gap-3 pb-2 border-b border-white/10">
              <div className="space-y-0.5">
                <SplitTitle text="What We Do" size="display-m" />
                <p className="text-xs text-slate-300">
                  Connected SAP &amp; enterprise capabilities across Customer Experience, Core ERP, People &amp; Workforce, Procurement &amp; Supply Chain, and Data, AI &amp; BTP.
                </p>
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

            {/* Interactive Capability Family Tabs (WAI-ARIA Tablist with Arrow Keys: Linear Precision Tabs) */}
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
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2] ${
                      isActive
                        ? 'bg-white/[0.12] text-white border shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                        : 'bg-white/[0.035] text-slate-300 hover:bg-white/[0.07] border border-transparent'
                    }`}
                    style={{
                      borderColor: isActive ? fam.color : 'transparent',
                      boxShadow: isActive ? `0 0 16px ${fam.color}35, inset 0 1px 0 rgba(255,255,255,0.2)` : undefined,
                    }}
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${isActive ? 'shadow-[0_0_8px_currentColor]' : ''}`}
                      style={{ backgroundColor: fam.color, color: fam.color }}
                    />
                    <span>{fam.name}</span>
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
                  {/* Focused Spotlight Card (Current large, high contrast, prominent CTA) */}
                  <div
                    className="p-4 sm:p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden backdrop-blur-2xl group linear-surface-elevated"
                    style={{
                      borderColor: `${family.color}80`,
                      boxShadow: `0 0 32px ${family.color}25, 0 16px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 shadow-[0_0_8px_currentColor]"
                          style={{ backgroundColor: family.color, color: family.color }}
                        />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#65DCD0]">
                          {family.name}
                        </span>
                      </div>
                      {/* Sub-counter & Within-Pillar Prev/Next Arrows */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-slate-300 font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10">
                          {safeSvcIdx + 1}/{family.services.length}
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

                    {(() => {
                      const activeSlug = activeSvc.href.replace(/^\/services\//, '').replace(/\/$/, '');
                      const liveSvc = serviceBySlug.get(activeSlug);
                      return (
                        <>
                          <div className="pt-3 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h3 className="text-lg sm:text-2xl font-bold text-white tracking-tight leading-snug">
                                {liveSvc?.title || activeSvc.name}
                              </h3>
                              {liveSvc?.vendor && (
                                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/15 text-xs font-mono font-medium text-[#65DCD0]">
                                  {liveSvc.vendor}
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal line-clamp-2">
                              {liveSvc?.shortDescription || activeSvc.description}
                            </p>
                            {liveSvc?.integrationPillars && liveSvc.integrationPillars.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                {liveSvc.integrationPillars.slice(0, 3).map((pillar) => (
                                  <span
                                    key={pillar}
                                    className="px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.09] text-xs font-mono text-slate-300"
                                  >
                                    {pillar}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="pt-4 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <Link
                                href={activeSvc.href}
                                data-cursor="EXPLORE"
                                className="group inline-flex items-center gap-2 px-4.5 py-2 rounded-xl specular-primary-btn text-[#050B17] font-semibold text-xs tracking-wide cursor-pointer"
                              >
                                <span>Explore architecture</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                              </Link>
                              <Link
                                href={`/contact-us?service=${encodeURIComponent(activeSlug)}`}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl specular-glass-btn text-xs font-semibold text-white cursor-pointer"
                              >
                                <span>Enquire</span>
                              </Link>
                            </div>

                            <span className="text-xs text-slate-400 font-sans hidden sm:inline">
                              Use ↑ / ↓ keys to step
                            </span>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  {/* Surrounding Services Track (Neighbours dimmed, clickable to spotlight) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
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
                                ? 'bg-white/15 border-[#22A9A2] text-white shadow-[0_0_14px_rgba(34,169,162,0.3),inset_0_1px_0_rgba(255,255,255,0.18)] opacity-100 scale-[1.01]'
                                : 'bg-white/[0.03] border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.07] opacity-65 hover:opacity-100'
                            }`}
                          >
                            <div className="text-[11px] sm:text-xs font-semibold truncate flex items-center justify-between">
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
              'scale(var(--fit, 1))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[46%] xl:w-[44%] space-y-4 p-4 sm:p-6 rounded-2xl"
          >
            <div className="space-y-1">
              <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shadow-[0_0_6px_#22A9A2]" />
                <span>Products &amp; Packaged Solutions</span>
              </div>
              <SplitTitle text="ACCELERATORS & PROPRIETARY IP" size="display-l" />
            </div>

            <p className="slide-desc chapter-lead line-clamp-2">
              SAP-certified partner packages and proprietary enterprise apps engineered to compress go-live timelines and automate manual workflows.
            </p>

            {/* Sequential Step Indicator for Chapter 4 */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#65DCD0] flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] animate-pulse" />
                <span>Packaged Solution {activePackagedIdx + 1} of 4</span>
              </span>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      const sIdx = SCROLL_STEPS.findIndex(
                        (s) => s.chapterIndex === 3 && s.subIndex === idx
                      );
                      if (sIdx !== -1) scrollDirector.goToStep(sIdx);
                    }}
                    aria-label={`View packaged solution ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activePackagedIdx === idx
                        ? 'w-6 bg-[#22A9A2] shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Four Flagship Packaged Solutions & Proprietary IP (2x2 Editorial Grid: Linear Craft) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Link
                href="/services/premium-packaged-solutions/hr-imprint"
                data-cursor="VIEW"
                aria-current={activePackagedIdx === 0 ? 'true' : undefined}
                onMouseEnter={() => setHoveredProduct('hr-imprint')}
                onMouseLeave={() => setHoveredProduct(null)}
                className={`chapter-item-row p-4 rounded-xl linear-surface transition-all duration-300 group block ${
                  activePackagedIdx === 0
                    ? 'border-[#22A9A2] ring-1 ring-[#22A9A2]/60 -translate-y-1 shadow-[0_16px_36px_-8px_rgba(34,169,162,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] bg-white/[0.08]'
                    : 'hover:border-[#22A9A2]/60 hover:-translate-y-1 hover:shadow-[0_16px_36px_-8px_rgba(34,169,162,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] opacity-85 hover:opacity-100'
                }`}
                style={{ '--item-delay': '0.04s' } as React.CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-[#22A9A2]/15 text-[#65DCD0] border border-[#22A9A2]/25 uppercase font-medium flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#22A9A2]" />
                    <span>14-Week SAP Package</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#65DCD0] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>
                <h4 className="chapter-row-title text-sm sm:text-base font-bold text-white group-hover:text-[#65DCD0] transition-colors mt-2">
                  HR Imprint
                </h4>
                <p className="chapter-row-desc text-xs text-slate-300 leading-relaxed mt-1 font-light line-clamp-2">
                  SAP-qualified partner-packaged solution for SuccessFactors Employee Central &amp; payroll transformation.
                </p>
                {(activePackagedIdx === 0 || hoveredProduct === 'hr-imprint') && (
                  <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[11px] text-[#65DCD0] font-medium flex items-center gap-1.5 animate-in fade-in duration-150">
                    <Check className="w-3 h-3 text-[#22A9A2] shrink-0" />
                    <span>Fixed-scope go-live in 14 weeks with ANZ &amp; global compliance</span>
                  </div>
                )}
              </Link>

              <Link
                href="/services/premium-packaged-solutions/peoplesoft-test-framework"
                data-cursor="VIEW"
                aria-current={activePackagedIdx === 1 ? 'true' : undefined}
                onMouseEnter={() => setHoveredProduct('peoplesoft')}
                onMouseLeave={() => setHoveredProduct(null)}
                className={`chapter-item-row p-4 rounded-xl linear-surface transition-all duration-300 group block ${
                  activePackagedIdx === 1
                    ? 'border-[#38BDF8] ring-1 ring-[#38BDF8]/60 -translate-y-1 shadow-[0_16px_36px_-8px_rgba(56,189,248,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] bg-white/[0.08]'
                    : 'hover:border-[#38BDF8]/60 hover:-translate-y-1 hover:shadow-[0_16px_36px_-8px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] opacity-85 hover:opacity-100'
                }`}
                style={{ '--item-delay': '0.08s' } as React.CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/25 uppercase font-medium flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#38BDF8]" />
                    <span>PeopleSoft Accelerator</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#38BDF8] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>
                <h4 className="chapter-row-title text-sm sm:text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors mt-2">
                  PeopleSoft Test Framework
                </h4>
                <p className="chapter-row-desc text-xs text-slate-300 leading-relaxed mt-1 font-light line-clamp-2">
                  Automated PTF regression suites and pre-configured tools for rapid PUM updates and low TCO.
                </p>
                {(activePackagedIdx === 1 || hoveredProduct === 'peoplesoft') && (
                  <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[11px] text-[#7DD3FC] font-medium flex items-center gap-1.5 animate-in fade-in duration-150">
                    <Check className="w-3 h-3 text-[#38BDF8] shrink-0" />
                    <span>Automated regression testing with zero manual error</span>
                  </div>
                )}
              </Link>

              <Link
                href="/products/chatink"
                data-cursor="VIEW"
                aria-current={activePackagedIdx === 2 ? 'true' : undefined}
                onMouseEnter={() => setHoveredProduct('chatink')}
                onMouseLeave={() => setHoveredProduct(null)}
                className={`chapter-item-row p-4 rounded-xl linear-surface transition-all duration-300 group block ${
                  activePackagedIdx === 2
                    ? 'border-[#22A9A2] ring-1 ring-[#22A9A2]/60 -translate-y-1 shadow-[0_16px_36px_-8px_rgba(34,169,162,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] bg-white/[0.08]'
                    : 'hover:border-[#22A9A2]/60 hover:-translate-y-1 hover:shadow-[0_16px_36px_-8px_rgba(34,169,162,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] opacity-85 hover:opacity-100'
                }`}
                style={{ '--item-delay': '0.12s' } as React.CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-[#22A9A2]/15 text-[#65DCD0] border border-[#22A9A2]/25 uppercase font-medium flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#22A9A2]" />
                    <span>SAP Store Certified</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#65DCD0] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>
                <h4 className="chapter-row-title text-sm sm:text-base font-bold text-white group-hover:text-[#65DCD0] transition-colors mt-2">
                  ChatINK AI
                </h4>
                <p className="chapter-row-desc text-xs text-slate-300 leading-relaxed mt-1 font-light line-clamp-2">
                  Bi-directional SAP BTP conversational gateway connecting SuccessFactors &amp; ERP to WhatsApp/Teams.
                </p>
                {(activePackagedIdx === 2 || hoveredProduct === 'chatink') && (
                  <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[11px] text-[#65DCD0] font-medium flex items-center gap-1.5 animate-in fade-in duration-150">
                    <Check className="w-3 h-3 text-[#22A9A2] shrink-0" />
                    <span>WhatsApp &amp; Teams direct ERP enterprise chat gateway</span>
                  </div>
                )}
              </Link>

              <Link
                href="/products/sapblox"
                data-cursor="VIEW"
                aria-current={activePackagedIdx === 3 ? 'true' : undefined}
                onMouseEnter={() => setHoveredProduct('sapblox')}
                onMouseLeave={() => setHoveredProduct(null)}
                className={`chapter-item-row p-4 rounded-xl linear-surface transition-all duration-300 group block ${
                  activePackagedIdx === 3
                    ? 'border-[#38BDF8] ring-1 ring-[#38BDF8]/60 -translate-y-1 shadow-[0_16px_36px_-8px_rgba(56,189,248,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] bg-white/[0.08]'
                    : 'hover:border-[#38BDF8]/60 hover:-translate-y-1 hover:shadow-[0_16px_36px_-8px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] opacity-85 hover:opacity-100'
                }`}
                style={{ '--item-delay': '0.16s' } as React.CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/25 uppercase font-medium flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#38BDF8]" />
                    <span>Enterprise Ledger IP</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#38BDF8] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>
                <h4 className="chapter-row-title text-sm sm:text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors mt-2">
                  SAPBlox
                </h4>
                <p className="chapter-row-desc text-xs text-slate-300 leading-relaxed mt-1 font-light line-clamp-2">
                  Tamper-proof distributed audit ledger and multi-party workflow verification built on SAP BTP.
                </p>
              </Link>
            </div>

            {/* Primary CTA */}
            <div className="chapter-actions pt-1 flex flex-wrap items-center gap-3">
              <Link
                href="/services/premium-packaged-solutions"
                data-cursor="VIEW"
                className="magnetic-cta inline-flex items-center gap-2 h-[46px] px-6 rounded-full specular-glass-btn text-[#F4F7FA] font-semibold text-[14px] tracking-normal cursor-pointer"
              >
                <span>Explore all packaged solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 h-[46px] px-5 rounded-full linear-pill text-xs font-semibold text-[#65DCD0] hover:text-white transition-colors"
              >
                <span>Product suite</span>
                <ArrowRight className="w-3.5 h-3.5" />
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
              'scale(var(--fit, 1))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="max-w-2xl space-y-2.5 p-3 sm:p-4 rounded-xl"
          >
            {/* Verified Accreditation Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium linear-pill text-[#65DCD0]">
                <Award className="w-3.5 h-3.5 text-[#54F0E4]" />
                SAP Gold Partner &amp; Award Winner
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium linear-pill text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                ISO 27001 Certified ISMS
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium linear-pill text-sky-300">
                SAP PCoE &amp; Direct Vendor Status
              </span>
            </div>

            <SplitTitle text="Why Choose Us?" size="display-l" />
            <p className="slide-desc chapter-lead text-xs sm:text-sm text-slate-300 font-normal">
              Experience unparalleled quality and commitment across mission-critical enterprise transformations.
            </p>

            {/* Verified Live Enterprise Scale Counters: Linear Telemetry */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1 text-left">
              <div className="flex items-baseline gap-1.5">
                <span className="text-base sm:text-lg font-bold text-white font-mono drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">300+</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-sans">Consultants</span>
              </div>
              <div className="w-px h-3.5 bg-white/20 hidden sm:block" />
              <div className="flex items-baseline gap-1.5">
                <span className="text-base sm:text-lg font-bold text-[#65DCD0] font-mono drop-shadow-[0_0_10px_rgba(101,220,208,0.3)]">50+</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-sans">Clients</span>
              </div>
              <div className="w-px h-3.5 bg-white/20 hidden sm:block" />
              <div className="flex items-baseline gap-1.5">
                <span className="text-base sm:text-lg font-bold text-[#38BDF8] font-mono drop-shadow-[0_0_10px_rgba(56,189,248,0.3)]">30+</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-sans">Packaged Solutions</span>
              </div>
              <div className="w-px h-3.5 bg-white/20 hidden sm:block" />
              <div className="flex items-baseline gap-1.5">
                <span className="text-base sm:text-lg font-bold text-[#FFB547] font-mono drop-shadow-[0_0_10px_rgba(255,181,71,0.3)]">2</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-sans">Global Delivery Centres</span>
              </div>
            </div>
          </div>

          {/* Sequential Step Indicator for Chapter 5 */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#65DCD0] flex items-center gap-1.5 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] animate-pulse" />
              <span>Value Pillar {activePillarIdx + 1} of 4</span>
            </span>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    const sIdx = SCROLL_STEPS.findIndex(
                      (s) => s.chapterIndex === 4 && s.subIndex === idx
                    );
                    if (sIdx !== -1) scrollDirector.goToStep(sIdx);
                  }}
                  aria-label={`View value pillar ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activePillarIdx === idx
                      ? 'w-6 bg-[#22A9A2] shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 4 Architectural Value Pillar Cards with Mapped Satellite Highlights (Linear Craft) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 py-2">
            {/* 0: Around the Clock Support */}
            <div
              tabIndex={0}
              aria-current={activePillarIdx === 0 ? 'true' : undefined}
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
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className={`chapter-item-row p-4 sm:p-5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 rounded-xl linear-surface ${
                activePillarIdx === 0
                  ? 'border-teal-500/80 ring-1 ring-teal-500/50 shadow-[0_16px_40px_-8px_rgba(34,169,162,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-1 bg-white/[0.08]'
                  : 'hover:border-teal-500/50 hover:shadow-[0_16px_40px_-8px_rgba(34,169,162,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:-translate-y-1 opacity-85 hover:opacity-100'
              }`}
              style={{ '--item-delay': '0.04s' } as React.CSSProperties}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-[#65DCD0] flex items-center justify-center border border-teal-500/25 shrink-0 group-hover:scale-110 group-hover:border-[#22A9A2] transition-all duration-300 shadow-sm shadow-teal-500/10">
                    <Clock className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-teal-300/90 bg-teal-500/15 px-2 py-0.5 rounded border border-teal-500/25 font-medium">
                    24/7/365 Ops
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-sm sm:text-base font-semibold text-white tracking-wide group-hover:text-[#65DCD0] transition-colors">
                    Around the Clock Support
                  </h4>
                  <p className="text-[11px] font-mono text-teal-400/80 uppercase tracking-wider mt-0.5">
                    Continuous Operations
                  </p>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed font-light">
                  Continuous technical and functional operational support to safeguard critical enterprise processes.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/5 space-y-1.5 text-[11px] text-slate-400">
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
              aria-current={activePillarIdx === 1 ? 'true' : undefined}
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
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className={`chapter-item-row p-4 sm:p-5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 rounded-xl linear-surface ${
                activePillarIdx === 1
                  ? 'border-sky-500/80 ring-1 ring-sky-500/50 shadow-[0_16px_40px_-8px_rgba(56,189,248,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-1 bg-white/[0.08]'
                  : 'hover:border-blue-500/50 hover:shadow-[0_16px_40px_-8px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:-translate-y-1 opacity-85 hover:opacity-100'
              }`}
              style={{ '--item-delay': '0.08s' } as React.CSSProperties}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#38BDF8] flex items-center justify-center border border-blue-500/25 shrink-0 group-hover:scale-110 group-hover:border-[#38BDF8] transition-all duration-300 shadow-sm shadow-blue-500/10">
                    <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-sky-300/90 bg-sky-500/15 px-2 py-0.5 rounded border border-sky-500/25 font-medium">
                    30+ Accelerators
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-sm sm:text-base font-semibold text-white tracking-wide group-hover:text-[#38BDF8] transition-colors">
                    Swift Implementation
                  </h4>
                  <p className="text-[11px] font-mono text-sky-400/80 uppercase tracking-wider mt-0.5">
                    Agile Accelerators
                  </p>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed font-light">
                  Agile implementation methodologies and pre-configured accelerators to ensure rapid time-to-value.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/5 space-y-1.5 text-[11px] text-slate-400">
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
              aria-current={activePillarIdx === 2 ? 'true' : undefined}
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
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className={`chapter-item-row p-4 sm:p-5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 rounded-xl linear-surface ${
                activePillarIdx === 2
                  ? 'border-amber-500/80 ring-1 ring-amber-500/50 shadow-[0_16px_40px_-8px_rgba(255,181,71,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-1 bg-white/[0.08]'
                  : 'hover:border-amber-500/50 hover:shadow-[0_16px_40px_-8px_rgba(255,181,71,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:-translate-y-1 opacity-85 hover:opacity-100'
              }`}
              style={{ '--item-delay': '0.12s' } as React.CSSProperties}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#FFB547] flex items-center justify-center border border-amber-500/25 shrink-0 group-hover:scale-110 group-hover:border-[#FFB547] transition-all duration-300 shadow-sm shadow-amber-500/10">
                    <TrendingUp className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-amber-300/90 bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/25 font-medium">
                    Clean Core &amp; ALM
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-sm sm:text-base font-semibold text-white tracking-wide group-hover:text-[#FFB547] transition-colors">
                    ROI Driven Strategy
                  </h4>
                  <p className="text-[11px] font-mono text-amber-400/80 uppercase tracking-wider mt-0.5">
                    TCO Reduction
                  </p>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed font-light">
                  Measurable business outcomes focused on total cost of ownership reduction and operational efficiency.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/5 space-y-1.5 text-[11px] text-slate-400">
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
              aria-current={activePillarIdx === 3 ? 'true' : undefined}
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
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className={`chapter-item-row p-4 sm:p-5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 rounded-xl linear-surface ${
                activePillarIdx === 3
                  ? 'border-violet-500/80 ring-1 ring-violet-500/50 shadow-[0_16px_40px_-8px_rgba(155,107,255,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-1 bg-white/[0.08]'
                  : 'hover:border-violet-500/50 hover:shadow-[0_16px_40px_-8px_rgba(155,107,255,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:-translate-y-1 opacity-85 hover:opacity-100'
              }`}
              style={{ '--item-delay': '0.16s' } as React.CSSProperties}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-[#9B6BFF] flex items-center justify-center border border-violet-500/25 shrink-0 group-hover:scale-110 group-hover:border-[#9B6BFF] transition-all duration-300 shadow-sm shadow-violet-500/10">
                    <Users2 className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-purple-300/90 bg-purple-500/15 px-2 py-0.5 rounded border border-purple-500/25 font-medium">
                    Award Winner
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-sm sm:text-base font-semibold text-white tracking-wide group-hover:text-[#9B6BFF] transition-colors">
                    Customer Driven Focus
                  </h4>
                  <p className="text-[11px] font-mono text-purple-400/80 uppercase tracking-wider mt-0.5">
                    Embedded Culture
                  </p>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed font-light">
                  Dedicated collaborative consulting culture embedding our experts directly into client transformation teams.
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/5 space-y-1.5 text-[11px] text-slate-400">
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

          {/* SAP Activate 7-Stage Delivery Strip + Footprint Link */}
          <div className="pt-2 space-y-2 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[#65DCD0] mr-1">
                  SAP Activate:
                </span>
                {activateStages.map((st, idx) => (
                  <button
                    key={st.phase}
                    type="button"
                    onClick={() => setActiveActivateStep(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      activeActivateStep === idx
                        ? 'bg-[#22A9A2] text-[#050B17] border-[#22A9A2] shadow-[0_0_12px_rgba(34,169,162,0.5),inset_0_1px_0_rgba(255,255,255,0.3)]'
                        : 'linear-pill text-slate-300 hover:text-white'
                    }`}
                  >
                    {st.step}. {st.phase}
                  </button>
                ))}
              </div>
              <Link
                href="/about-us"
                className="group inline-flex items-center gap-1.5 text-xs text-[#65DCD0] hover:text-white transition-colors"
              >
                <span>Explore delivery governance</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
            {activeStage && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5 rounded-xl linear-surface text-xs">
                <span className="text-slate-200">
                  <strong className="text-white">{activeStage.headline}:</strong>{' '}
                  {activeStage.description}
                </span>
                <span className="text-xs font-mono text-[#65DCD0] shrink-0">
                  {activeStage.deliverables.slice(0, 2).join(' • ')}
                </span>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>
                <strong className="text-slate-200">Industries:</strong> Higher Education · Manufacturing · Healthcare · Aviation · Utilities
              </span>
              <span className="font-mono text-slate-300">
                SAP S/4HANA · BTP · SuccessFactors · PeopleSoft
              </span>
            </div>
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
              'scale(var(--fit, 1))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 p-5 rounded-2xl border border-white/[0.08]">
            <div className="space-y-2">
              <p className="chapter-eyebrow text-[#21C9BE]">
                we deliver proof of value solutions
              </p>
              <SplitTitle text="The Inside Scoop" size="display-l" />
              <p className="chapter-row-desc italic">
                Verified client testimonials, case studies &amp; technical insights
              </p>

              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 pt-1"
                role="tablist"
                aria-label="Proof showcase view"
              >
                {(
                  [
                    { id: 'testimonials', label: 'Testimonials' },
                    { id: 'cases', label: 'Case Studies' },
                    { id: 'insights', label: 'Insights & Press' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeProofTab === tab.id}
                    onClick={() => setActiveProofTab(tab.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      activeProofTab === tab.id
                        ? 'bg-[#22A9A2] text-[#050B17]'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 Stats Rows with Geist Mono tabular figures */}
            <StatTiles active={chapterStates[5] !== 'idle'} />
          </div>

          {/* Right: Dynamic Proof View (Testimonials | Case Studies | Insights) */}
          {activeProofTab === 'testimonials' && (
            <TestimonialPlate
              active={chapterStates[5] !== 'idle'}
              testimonials={initialData?.testimonials}
            />
          )}

          {activeProofTab === 'cases' && (
            <div
              data-surface="true"
              className="chapter-item-row lg:col-span-7 linear-surface-elevated p-5 sm:p-6 rounded-2xl border border-white/10 flex flex-col justify-between space-y-4"
              style={{ '--item-delay': '0.15s' } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#54F0E4]">
                    Production Case Studies
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    Real Enterprise Transformations
                  </h3>
                </div>
                <Link
                  href="/case-study"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#54F0E4] hover:text-white transition-colors"
                >
                  <span>All Case Studies</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>

              {initialData?.caseStudies && initialData.caseStudies.length > 0 ? (
                <div className="divide-y divide-white/10">
                  {initialData.caseStudies.slice(0, 3).map((cs) => (
                    <Link
                      key={cs.id}
                      href={`/case-study/${cs.slug}`}
                      className="group block py-3 first:pt-1 last:pb-1 hover:bg-white/[0.04] px-2.5 -mx-2.5 rounded-xl transition-all duration-200"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
                        <span className="font-semibold text-[#65DCD0]">
                          {cs.client || cs.category || 'Enterprise Engagement'}
                        </span>
                        <span className="text-slate-400">
                          {[cs.industry, cs.region].filter(Boolean).join(' • ') || 'SAP Cloud'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-1">
                          {cs.title}
                        </span>
                        {cs.results?.[0] ? (
                          <span className="text-xs font-mono text-[#65DCD0] bg-[#22A9A2]/10 border border-[#22A9A2]/20 px-2 py-0.5 rounded-md shrink-0">
                            {cs.results[0].metric} {cs.results[0].label}
                          </span>
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#54F0E4] group-hover:translate-x-0.5 shrink-0 transition-all duration-200" />
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-4 space-y-3">
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    Browse published SAP S/4HANA, SuccessFactors, PeopleSoft, and Field Service Management case studies across global enterprises and universities.
                  </p>
                  <Link
                    href="/case-study"
                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl specular-primary-btn text-[#050B17] text-xs font-semibold cursor-pointer"
                  >
                    <span>Explore Case Studies</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeProofTab === 'insights' && (
            <div
              data-surface="true"
              className="chapter-item-row lg:col-span-7 linear-surface-elevated p-5 sm:p-6 rounded-2xl border border-white/10 flex flex-col justify-between space-y-4"
              style={{ '--item-delay': '0.15s' } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#54F0E4]">
                    Insights &amp; Press Releases
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    Architecture Briefs &amp; Awards
                  </h3>
                </div>
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#54F0E4] hover:text-white transition-colors"
                >
                  <span>Visit Insights Hub</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>

              {initialData?.blogPosts && initialData.blogPosts.length > 0 ? (
                <div className="divide-y divide-white/10">
                  {initialData.blogPosts.slice(0, 3).map((post) => (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      className="group block py-3 first:pt-1 last:pb-1 hover:bg-white/[0.04] px-2 -mx-2 rounded-lg transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
                        <span className="font-semibold text-[#65DCD0]">
                          {post.categoryName || 'Enterprise Insights'}
                        </span>
                        <span className="text-slate-400">
                          {post.readTime || '4 min read'}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-1">
                        {post.title}
                      </h4>
                      {post.excerpt && (
                        <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">{post.excerpt}</p>
                      )}
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-4 space-y-3">
                  <p className="text-xs sm:text-sm text-slate-300">
                    Discover Clean-Core best practices, SAP Joule AI architecture notes, and INK IT recognition announcements.
                  </p>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#22A9A2] text-[#050B17] text-xs font-semibold"
                  >
                    <span>Read All Insights</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}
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
              'scale(var(--fit, 1))',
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
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMarqueePaused((prev) => !prev)}
                aria-label={marqueePaused ? 'Resume client marquee motion' : 'Pause client marquee motion'}
                title={marqueePaused ? 'Resume marquee' : 'Pause marquee'}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-sans text-slate-300 hover:text-white hover:border-[#22A9A2] transition-colors cursor-pointer"
              >
                {marqueePaused ? <Play className="w-3.5 h-3.5 text-[#65DCD0]" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{marqueePaused ? 'Resume motion' : 'Pause motion'}</span>
              </button>
            </div>
          </div>

          {/* Two Opposing Full-Bleed Marquees with Drag Inertia (§4.3) */}
          <div className="space-y-3 py-1">
            <DraggableMarquee
              clients={CLIENTS_ROW_1}
              direction="left"
              speedSec={60}
              paused={marqueePaused || chapterStates[6] === 'idle'}
              onSelectTestimonial={handleSelectTestimonialClient}
              isReducedMotion={Boolean(
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches
              )}
            />
            <DraggableMarquee
              clients={CLIENTS_ROW_2}
              direction="right"
              speedSec={72}
              paused={marqueePaused || chapterStates[6] === 'idle'}
              onSelectTestimonial={handleSelectTestimonialClient}
              isReducedMotion={Boolean(
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches
              )}
            />
          </div>

          {/* Testimonial Cue hint */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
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
              'scale(var(--fit, 1))',
            transformOrigin: 'center center',
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[48%] xl:w-[46%] space-y-4 sm:space-y-4.5 p-5 sm:p-7 rounded-2xl text-left linear-surface-elevated"
          >
            <div className="space-y-1">
              <div className="chapter-eyebrow inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shadow-[0_0_6px_#22A9A2]" />
                <span>Next Steps</span>
              </div>
              <SplitTitle text="Experience Premium and Personalised Consultations" mobileText="Personalised Consultations" size="display-m" />
            </div>

            <p className="slide-desc chapter-lead leading-relaxed">
              Benefit from architecture-first advice and tailored consultations backed by SAP Gold &amp; PCOE and ISO/IEC 27001:2022 governance.
            </p>

            {/* Global Delivery Hubs Strip */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-300">
              <span className="text-[#65DCD0] uppercase tracking-wider mr-1 font-semibold">Delivery Hubs:</span>
              {['Melbourne', 'Adelaide', 'Kuala Lumpur', 'Dubai', 'Riyadh', 'India', 'United States'].map((hub) => (
                <span
                  key={hub}
                  className="px-2.5 py-0.5 rounded-full linear-pill text-slate-200 text-xs"
                >
                  {hub}
                </span>
              ))}
            </div>

            {/* Quick Links Row (§E: Email click-to-copy, Phone, LinkedIn - Linear Glass Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-white/10">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="VIEW"
                aria-label="Copy email address"
                className="flex items-center gap-2.5 p-2.5 rounded-xl linear-surface hover:border-[#22A9A2]/40 transition-all text-left cursor-pointer group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#22A9A2]/20 text-[#65DCD0] flex items-center justify-center shrink-0 border border-[#22A9A2]/30 group-hover:scale-105 transition-transform">
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-slate-400 uppercase font-sans tracking-wider">Email (Copy)</div>
                  <div className="text-xs text-white font-medium truncate">info@inkitsolutions</div>
                </div>
              </button>

              <a
                href="tel:+61423297917"
                data-cursor="OPEN"
                aria-label="Call INK IT Solutions"
                className="flex items-center gap-2.5 p-2.5 rounded-xl linear-surface hover:border-[#38BDF8]/40 transition-all text-left group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#38BDF8]/20 text-[#38BDF8] flex items-center justify-center shrink-0 border border-[#38BDF8]/30 group-hover:scale-105 transition-transform">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-slate-400 uppercase font-sans tracking-wider">Phone</div>
                  <div className="text-xs text-white font-medium truncate">04 23297917</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/company/ink-it-solutions/?originalSubdomain=in"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                aria-label="Visit LinkedIn profile"
                className="flex items-center gap-2.5 p-2.5 rounded-xl linear-surface hover:border-[#9B6BFF]/40 transition-all text-left group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#9B6BFF]/20 text-[#9B6BFF] flex items-center justify-center shrink-0 border border-[#9B6BFF]/30 group-hover:scale-105 transition-transform">
                  <LinkedinIcon className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-slate-400 uppercase font-sans tracking-wider">LinkedIn</div>
                  <div className="text-xs text-white font-medium truncate">Connect</div>
                </div>
              </a>
            </div>

            {/* Address */}
            <div className="flex items-center gap-2 text-xs text-slate-300 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
              <span>{initialData?.siteConfig?.address || 'Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004'}</span>
            </div>

            {/* Magnetic CTA + Consultation Launcher: Linear × Apple Specular Buttons */}
            <div className="chapter-actions pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/contact-us"
                data-cursor="EXPLORE"
                onMouseEnter={() => {
                  scrollDirector.setSatellitesNudged(true);
                }}
                onMouseLeave={() => {
                  scrollDirector.setSatellitesNudged(false);
                }}
                className="magnetic-cta group inline-flex items-center gap-2.5 h-[50px] px-7 rounded-full specular-primary-btn text-[#04201E] font-semibold text-[15px] tracking-normal cursor-pointer"
              >
                <span>Start Project Enquiry</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact-us?mode=consultation"
                className="inline-flex items-center gap-2 h-[50px] px-6 rounded-full specular-glass-btn text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
