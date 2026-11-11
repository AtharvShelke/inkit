'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Cloud, 
  Workflow, 
  Boxes, 
  Layers, 
  Cpu, 
  Sparkles, 
  MessageSquare, 
  Wrench, 
  Activity, 
  Users,
  Database,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  PackageCheck
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';
import { FingerprintMark } from '@/components/brand/FingerprintMark';
import { FingerprintRidgeArt } from '@/components/brand/FingerprintRidgeArt';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { MaskLines, InkButton } from '@/components/motion';
import { CapabilityVisualizer } from '@/components/rail/RailVisualizations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServiceCard {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}

const RAIL_SERVICES: ServiceCard[] = [
  {
    id: 'rail-cloud-alm',
    slug: 'sap-cloud-alm-service',
    name: 'SAP Cloud ALM',
    tagline: 'Streamlined application lifecycle management for implementation, operations, and services.',
    category: 'Cloud Operations',
    icon: Cloud,
  },
  {
    id: 'rail-signavio',
    slug: 'sap-signavio',
    name: 'SAP Signavio',
    tagline: 'End-to-end business process intelligence, process mining, and automated journey modeling.',
    category: 'Process Intelligence',
    icon: Workflow,
  },
  {
    id: 'rail-ariba',
    slug: 'sap-ariba-service',
    name: 'SAP Ariba & Fieldglass',
    tagline: 'Intelligent procurement, contingent workforce management, and supply network orchestration.',
    category: 'Procurement & Spend',
    icon: Boxes,
  },
  {
    id: 'rail-btp',
    slug: 'sap-btp-service',
    name: 'SAP Integration Suite (BTP)',
    tagline: 'Decoupled event mesh, API management, and side-by-side cloud microservice runtime.',
    category: 'Clean Core BTP',
    icon: Layers,
  },
  {
    id: 'rail-s4hana',
    slug: 'sap-s-4-hana',
    name: 'SAP S/4HANA Cloud',
    tagline: 'Next-generation ERP suite on in-memory HANA with zero-debt Clean Core architecture.',
    category: 'Clean Core ERP',
    icon: Cpu,
  },
  {
    id: 'rail-joule',
    slug: 'sap-joule-service',
    name: 'SAP Joule & Business AI',
    tagline: 'Grounded enterprise copilot orchestrating conversational workflows and autonomous agents.',
    category: 'Cognitive AI',
    icon: Sparkles,
  },
  {
    id: 'rail-sales-service',
    slug: 'sap-sales-service-cloud',
    name: 'SAP Sales & Service Cloud',
    tagline: 'Unified customer engagement, field technician dispatching, and omnichannel CX.',
    category: 'Customer Experience',
    icon: MessageSquare,
  },
  {
    id: 'rail-fsm',
    slug: 'sap-fsm',
    name: 'SAP Field Service (FSM)',
    tagline: 'Real-time mobile technician routing, IoT telematics, and automated warranty dispatch.',
    category: 'Field Operations',
    icon: Wrench,
  },
  {
    id: 'rail-ibp',
    slug: 'sap-ibp',
    name: 'SAP Integrated Business Planning',
    tagline: 'Synchronized demand-supply balancing, inventory optimization, and sales forecasting.',
    category: 'Supply Chain',
    icon: Activity,
  },
  {
    id: 'rail-successfactors',
    slug: 'successfactors',
    name: 'SAP SuccessFactors HXM',
    tagline: 'Total workforce experience management, core HR payroll, and talent development.',
    category: 'People Experience',
    icon: Users,
  },
  {
    id: 'rail-oracle-peoplesoft',
    slug: 'peoplesoft',
    name: 'Oracle PeopleSoft HCM & Campus',
    tagline: 'Dedicated Centre of Excellence services for enterprise PeopleSoft, STP Phase 2, and student lifecycles.',
    category: 'Oracle Partner CoE',
    icon: GraduationCap,
  },
  {
    id: 'rail-oracle-ebs',
    slug: 'peoplesoft',
    name: 'Oracle E-Business Suite',
    tagline: 'Deliver enterprise business faster, better, and to highest standards with seasoned global EBS expertise.',
    category: 'Oracle Enterprise',
    icon: Database,
  },
];

interface ServiceMeta {
  code: string;
  badge: string;
  highlights: string[];
  accent: {
    primary: string;
    secondary: string;
    glow: string;
  };
}

const SERVICE_META: Record<string, ServiceMeta> = {
  'rail-cloud-alm': {
    code: 'SYS-ALM',
    badge: 'LIFECYCLE OPS',
    highlights: ['Zero-Infra', 'Automated Health', 'Continuous Delivery'],
    accent: { primary: '#22A9A2', secondary: '#2dd4bf', glow: 'rgba(34,169,162,0.25)' },
  },
  'rail-signavio': {
    code: 'BPI-SIG',
    badge: 'PROCESS MINING',
    highlights: ['Process Mining', 'BPMN Simulation', 'Journey Modeling'],
    accent: { primary: '#5b9a6f', secondary: '#22A9A2', glow: 'rgba(91,154,111,0.25)' },
  },
  'rail-ariba': {
    code: 'SCM-ARI',
    badge: 'SUPPLY NETWORK',
    highlights: ['Contingent Matrix', 'Spend Visibility', 'Global Sourcing'],
    accent: { primary: '#f7bf6c', secondary: '#22A9A2', glow: 'rgba(247,191,108,0.25)' },
  },
  'rail-btp': {
    code: 'BTP-INT',
    badge: 'CLEAN CORE BUS',
    highlights: ['Decoupled Event Mesh', 'Side-by-Side Runtime', 'REST/OData APIs'],
    accent: { primary: '#7f95d8', secondary: '#2dd4bf', glow: 'rgba(127,149,216,0.25)' },
  },
  'rail-s4hana': {
    code: 'ERP-S4H',
    badge: 'IN-MEMORY HANA',
    highlights: ['Zero-Debt Core', 'In-Memory HANA', 'Instant Close'],
    accent: { primary: '#22A9A2', secondary: '#6ee7b7', glow: 'rgba(34,169,162,0.28)' },
  },
  'rail-joule': {
    code: 'AI-JOU',
    badge: 'AUTONOMOUS AI',
    highlights: ['Autonomous Agents', 'Semantic Business Data', 'Zero Leakage'],
    accent: { primary: '#818cf8', secondary: '#22A9A2', glow: 'rgba(129,140,248,0.25)' },
  },
  'rail-sales-service': {
    code: 'CX-ENG',
    badge: 'OMNICHANNEL CX',
    highlights: ['Unified 360° CX', 'Real-Time Dispatch', 'Omnichannel'],
    accent: { primary: '#f7bf6c', secondary: '#ee6f6c', glow: 'rgba(238,111,108,0.22)' },
  },
  'rail-fsm': {
    code: 'FSM-GEO',
    badge: 'IOT TELEMATICS',
    highlights: ['GPS Dynamic Routing', 'IoT Telematics', 'SLA 45m Dispatch'],
    accent: { primary: '#34d399', secondary: '#22A9A2', glow: 'rgba(52,211,153,0.25)' },
  },
  'rail-ibp': {
    code: 'IBP-BAL',
    badge: 'S&OP EQUILIBRIUM',
    highlights: ['Demand-Supply Sync', 'Predictive S&OP', 'Inventory Balancing'],
    accent: { primary: '#38bdf8', secondary: '#7f95d8', glow: 'rgba(56,189,248,0.25)' },
  },
  'rail-successfactors': {
    code: 'HXM-TAL',
    badge: 'TOTAL WORKFORCE',
    highlights: ['Total Workforce', 'STP Phase 2', 'Skills Constellation'],
    accent: { primary: '#ee6f6c', secondary: '#22A9A2', glow: 'rgba(238,111,108,0.22)' },
  },
  'rail-oracle-peoplesoft': {
    code: 'COE-PS',
    badge: 'AU CoE VERIFIED',
    highlights: ['Australian CoE', 'Campus Lifecycle', 'Compliance Shield'],
    accent: { primary: '#fbbf24', secondary: '#22A9A2', glow: 'rgba(251,191,36,0.25)' },
  },
  'rail-oracle-ebs': {
    code: 'EBS-TRX',
    badge: 'HIGH THROUGHPUT',
    highlights: ['High-Throughput DB', '99.99% Availability', 'Zero-Downtime'],
    accent: { primary: '#22A9A2', secondary: '#818cf8', glow: 'rgba(34,169,162,0.25)' },
  },
};

function TactileServiceCard({ service, index }: { service: ServiceCard; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const meta = SERVICE_META[service.id] || {
    code: `CAP-0${index + 1}`,
    badge: 'ENTERPRISE TECH',
    highlights: ['Enterprise Core', 'Cloud Native', 'Verified SLA'],
    accent: { primary: '#22A9A2', secondary: '#2dd4bf', glow: 'rgba(34,169,162,0.25)' },
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (getReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width - 0.5) * 2;
    const py = (y / rect.height - 0.5) * 2;
    
    // Direct hardware-accelerated CSS custom property injection
    cardRef.current.style.setProperty('--rx', `${-py * 6}deg`);
    cardRef.current.style.setProperty('--ry', `${px * 6}deg`);
    cardRef.current.style.setProperty('--gx', `${(x / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--gy', `${(y / rect.height) * 100}%`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.setProperty('--rx', '0deg');
      cardRef.current.style.setProperty('--ry', '0deg');
      cardRef.current.style.setProperty('--gx', '50%');
      cardRef.current.style.setProperty('--gy', '50%');
    }
  };

  const Icon = service.icon;

  return (
    <Link
      ref={cardRef}
      href={`/services/${service.slug}`}
      data-cursor="View"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="service-card group relative flex-none w-[320px] sm:w-[350px] lg:w-[380px] h-[500px] sm:h-[520px] lg:h-[530px] p-5 sm:p-6 rounded-[22px] bg-gradient-to-b from-[#132820]/95 via-[#0e1f18]/95 to-[#091510]/98 backdrop-blur-md text-white border border-white/[0.12] hover:border-teal-400/50 shadow-2xl snap-start flex flex-col justify-between transition-all duration-300 will-change-transform overflow-hidden cursor-pointer"
      style={{
        transformStyle: 'preserve-3d',
        transform: isHovered && !getReducedMotion()
          ? 'perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-6px)'
          : 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Specular Glare & Atmospheric Spotlight Overlay */}
      <div
        suppressHydrationWarning
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        style={{
          backgroundImage: `radial-gradient(circle 360px at var(--gx, 50%) var(--gy, 50%), ${meta.accent.glow} 0%, rgba(255, 255, 255, 0.06) 40%, transparent 70%)`,
        }}
      />

      {/* Subtle Directional Top Rim Light */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none z-10"
      />

      {/* 1. TITLE UP: Category Eyebrow, System Code, and Capability Title */}
      <div style={{ transform: 'translateZ(30px)' }} className="z-10 flex flex-col">
        <div className="flex items-center justify-between text-[11px] font-mono text-white/50 mb-1.5">
          <span className="tracking-wider uppercase text-[11px] text-teal-300 font-semibold">{service.category}</span>
          <span className="tracking-widest text-[10px] text-teal-400/80 font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10">{meta.code}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 group-hover:border-teal-400/40 group-hover:bg-teal-500/20 transition-colors">
            <Icon className="w-3.5 h-3.5 text-teal-300" />
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-teal-200 transition-colors tracking-tight line-clamp-1">
            {service.name}
          </h3>
        </div>
      </div>

      {/* 2. THEN VISUAL: High-Visibility Architectural Visualizer Viewport */}
      <div 
        style={{ transform: 'translateZ(24px)' }} 
        className="w-full h-[165px] sm:h-[175px] lg:h-[185px] my-2.5 rounded-xl bg-[#03140c]/90 border border-teal-500/25 group-hover:border-teal-400/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_8px_24px_rgba(0,0,0,0.4)] overflow-hidden relative flex items-center justify-center p-2 transition-all duration-300 shrink-0"
      >
        {/* Engineering blueprint grid */}
        <div 
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(45,212,191,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,212,191,0.06)_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" 
        />
        {/* Ambient accent glow */}
        <div 
          aria-hidden="true" 
          className="absolute inset-0 pointer-events-none opacity-25 group-hover:opacity-45 transition-opacity" 
          style={{ background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${meta.accent.primary}35 0%, transparent 80%)` }} 
        />
        {/* Top rim highlight */}
        <div 
          aria-hidden="true" 
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent pointer-events-none" 
        />
        <CapabilityVisualizer serviceId={service.id} isHovered={isHovered} accent={meta.accent} />
      </div>

      {/* 3. THEN INFO AND REST: Tagline, Highlights Badges, and Action CTA */}
      <div style={{ transform: 'translateZ(28px)' }} className="z-10 flex-1 flex flex-col justify-between pt-1">
        <div>
          <p className="text-xs sm:text-[13px] text-slate-200/90 font-sans leading-relaxed line-clamp-2">
            {service.tagline}
          </p>

          {/* Tangible Key Capability Highlights */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
            {meta.highlights.map((h) => (
              <span
                key={h}
                className="text-[10.5px] font-mono px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-slate-200 group-hover:border-teal-400/40 group-hover:text-teal-200 transition-colors"
              >
                {h}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Command Bar & CTA Action */}
        <div
          className="pt-3 mt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-teal-300 group-hover:text-teal-100 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <span>Explore Architecture</span>
          </span>
          <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white group-hover:border-teal-400 transition-all duration-200">
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export function WhatWeDoRail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railWrapperRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // Jump to specific capability card smoothly
  const jumpToCard = (index: number) => {
    if (window.innerWidth >= 1024 && scrollTriggerRef.current) {
      const st = scrollTriggerRef.current;
      const progressFraction = index / (RAIL_SERVICES.length - 1);
      const targetScroll = st.start + progressFraction * (st.end - st.start);
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
    } else if (trackRef.current) {
      const cards = trackRef.current.children;
      if (cards[index]) {
        (cards[index] as HTMLElement).scrollIntoView({
          behavior: 'smooth',
          inline: 'start',
          block: 'nearest',
        });
      }
    }
  };

  // Keyboard and arrow button navigation handler
  const handleScroll = (direction: 'left' | 'right') => {
    if (window.innerWidth >= 1024 && scrollTriggerRef.current) {
      const targetIndex = direction === 'left' 
        ? Math.max(0, activeIndex - 1)
        : Math.min(RAIL_SERVICES.length - 1, activeIndex + 1);
      jumpToCard(targetIndex);
    } else if (trackRef.current) {
      const cardWidth = 350;
      trackRef.current.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
        behavior: 'smooth',
      });
    }
  };

  // T3: Pinned Horizontal Rail ScrollTrigger (Desktop)
  useGSAP(
    () => {
      if (getReducedMotion() || !containerRef.current || !trackRef.current || !railWrapperRef.current) return;

      const mm = gsap.matchMedia();

      // Desktop >= 1024px: Pin container and translate rail horizontally on scroll
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current!;
        const totalScroll = track.scrollWidth - railWrapperRef.current!.clientWidth;

        const tween = gsap.to(track, {
          x: () => -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${totalScroll}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setProgress(self.progress);
              const cardIdx = Math.round(self.progress * (RAIL_SERVICES.length - 1));
              setActiveIndex(Math.min(RAIL_SERVICES.length - 1, Math.max(0, cardIdx)));
            },
          },
        });

        scrollTriggerRef.current = tween.scrollTrigger || null;

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          scrollTriggerRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  // Mobile Touch Scroll Synchronization
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleMobileScroll = () => {
      if (window.innerWidth >= 1024) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;
      const currentScroll = track.scrollLeft;
      const currentProgress = currentScroll / maxScroll;
      setProgress(currentProgress);
      const cardIdx = Math.round(currentProgress * (RAIL_SERVICES.length - 1));
      setActiveIndex(Math.min(RAIL_SERVICES.length - 1, Math.max(0, cardIdx)));
    };

    track.addEventListener('scroll', handleMobileScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleMobileScroll);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleScroll('left');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleScroll('right');
    }
  };

  return (
    <div
      ref={containerRef}
      id="discover-what-we-do"
      className="relative w-full py-8 sm:py-10 lg:py-12 text-white overflow-hidden bg-[#1f3d2b]"
    >
      {/* Background Fingerprint Ridge Artwork across Parallax Layers */}
      <FingerprintRidgeArt containerTrigger={containerRef} />

      {/* Atmospheric High-Tech Grid & Precision Coordinates */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
        <div
          suppressHydrationWarning
          className="absolute -top-[20%] left-1/4 w-[600px] lg:w-[800px] h-[600px] lg:h-[800px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(34, 169, 162, 0.3) 0%, rgba(31, 61, 43, 0.1) 60%, transparent 80%)',
          }}
        />
        <div className="absolute top-6 right-8 text-[11px] font-mono text-white/20 hidden lg:block tracking-widest text-right">
          <span>SYS.GRID // 33.8688° S, 151.2093° E</span>
          <br />
          <span className="text-teal-400/40">ENTERPRISE CLUSTER // ACTIVE</span>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 sm:mb-6">
        {/* Header with Fingerprint mark on the left and H2 */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="shrink-0 p-2.5 rounded-2xl bg-teal-500/10 border border-teal-500/20 shadow-lg shadow-teal-500/5">
              <FingerprintMark size={52} glow={true} />
            </div>
            <div>
              <div className="mb-1.5 flex items-center gap-3">
                <Eyebrow variant="forest">
                  Full-stack enterprise modernization
                </Eyebrow>
                <span className="text-xs font-mono text-teal-300/80 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 hidden sm:inline-block">
                  {RAIL_SERVICES.length} CAPABILITIES
                </span>
              </div>
              <MaskLines as="h2" className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight text-balance">
                Discover what we do
              </MaskLines>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-[62ch]">
                From modular S/4HANA Clean Core to generative AI copilots and decoupled integration mesh architectures.
              </p>
            </div>
          </div>

          {/* Desktop & Mobile Navigation Controls */}
          <div className="flex items-center gap-2 self-end md:self-center shrink-0">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Scroll services left"
              disabled={activeIndex === 0}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Scroll services right"
              disabled={activeIndex === RAIL_SERVICES.length - 1}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Telemetry HUD & Interactive Scrub Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-4 pt-3 border-t border-white/10 text-xs font-mono">
          {/* Active Capability Telemetry Pill */}
          <div className="flex items-center gap-2.5">
            <span className="text-teal-300/80 uppercase tracking-widest text-[11px]">
              NODE [{String(activeIndex + 1).padStart(2, '0')} / {String(RAIL_SERVICES.length).padStart(2, '0')}]
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-teal-400" />
            <span className="text-white font-semibold tracking-normal font-sans text-xs sm:text-sm">
              {RAIL_SERVICES[activeIndex]?.name}
            </span>
          </div>

          {/* Interactive Scrubber Ticks (Jump to Capability) */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 border border-white/10">
            {RAIL_SERVICES.map((srv, idx) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => jumpToCard(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-teal-400 shadow-[0_0_8px_rgba(34,169,162,0.8)]'
                    : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
                aria-label={`Jump to ${srv.name}`}
                title={`${idx + 1}. ${srv.name}`}
              />
            ))}
          </div>

          {/* Scrub Telemetry Percentage */}
          <div className="flex items-center gap-2 text-white/50 self-end sm:self-auto text-[11px]">
            <span>ECOSYSTEM COVERAGE</span>
            <span className="text-teal-400 font-bold">{Math.round(progress * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Pinned Horizontal Rail on Desktop / Native Scroll-Snap Carousel on Mobile */}
      <div ref={railWrapperRef} className="w-full relative z-10 px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          data-cursor="Drag"
          onKeyDown={handleKeyDown}
          className="flex gap-5 sm:gap-6 lg:will-change-transform overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none scrollbar-none pb-4 lg:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/50 rounded-2xl"
          tabIndex={0}
          role="region"
          aria-label="Horizontal Services Rail"
        >
          {RAIL_SERVICES.map((service, index) => (
            <TactileServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>

      {/* Premium Packaged Solutions Blurb & View All Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10 pt-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-teal-400/10 text-teal-300 border border-teal-400/20 flex items-center justify-center shrink-0 mt-0.5">
              <PackageCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-display font-bold text-white">
                Premium packaged solutions ready for rapid deployment
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5 max-w-[62ch]">
                Fixed-scope accelerators including HR Imprint, Council Management Software, and ChatINK delivering production go-lives in weeks.
              </p>
            </div>
          </div>

          <InkButton
            href="/services"
            variant="primary"
            className="shrink-0 px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide"
          >
            <span>View all 45 capabilities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </InkButton>
        </div>
      </div>
    </div>
  );
}
