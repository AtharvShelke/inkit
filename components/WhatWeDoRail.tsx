'use client';

import React, { useRef, useState } from 'react';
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

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServiceCard {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}

const RAIL_SERVICES: ServiceCard[] = [
  {
    slug: 'sap-cloud-alm-service',
    name: 'SAP Cloud ALM',
    tagline: 'Streamlined application lifecycle management for implementation, operations, and services.',
    category: 'Cloud Operations',
    icon: Cloud,
  },
  {
    slug: 'sap-signavio',
    name: 'SAP Signavio',
    tagline: 'End-to-end business process intelligence, process mining, and automated journey modeling.',
    category: 'Process Intelligence',
    icon: Workflow,
  },
  {
    slug: 'sap-ariba-service',
    name: 'SAP Ariba & Fieldglass',
    tagline: 'Intelligent procurement, contingent workforce management, and supply network orchestration.',
    category: 'Procurement & Spend',
    icon: Boxes,
  },
  {
    slug: 'sap-btp-service',
    name: 'SAP Integration Suite (BTP)',
    tagline: 'Decoupled event mesh, API management, and side-by-side cloud microservice runtime.',
    category: 'Clean Core BTP',
    icon: Layers,
  },
  {
    slug: 'sap-s-4-hana',
    name: 'SAP S/4HANA Cloud',
    tagline: 'Next-generation ERP suite on in-memory HANA with zero-debt Clean Core architecture.',
    category: 'Clean Core ERP',
    icon: Cpu,
  },
  {
    slug: 'sap-joule-service',
    name: 'SAP Joule & Business AI',
    tagline: 'Grounded enterprise copilot orchestrating conversational workflows and autonomous agents.',
    category: 'Cognitive AI',
    icon: Sparkles,
  },
  {
    slug: 'sap-sales-service-cloud',
    name: 'SAP Sales & Service Cloud',
    tagline: 'Unified customer engagement, field technician dispatching, and omnichannel CX.',
    category: 'Customer Experience',
    icon: MessageSquare,
  },
  {
    slug: 'sap-fsm',
    name: 'SAP Field Service (FSM)',
    tagline: 'Real-time mobile technician routing, IoT telematics, and automated warranty dispatch.',
    category: 'Field Operations',
    icon: Wrench,
  },
  {
    slug: 'sap-ibp',
    name: 'SAP Integrated Business Planning',
    tagline: 'Synchronized demand-supply balancing, inventory optimization, and sales forecasting.',
    category: 'Supply Chain',
    icon: Activity,
  },
  {
    slug: 'successfactors',
    name: 'SAP SuccessFactors HXM',
    tagline: 'Total workforce experience management, core HR payroll, and talent development.',
    category: 'People Experience',
    icon: Users,
  },
];

function TactileServiceCard({ service }: { service: ServiceCard }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number; glareX: number; glareY: number }>({
    x: 0,
    y: 0,
    glareX: 50,
    glareY: 50,
  });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (getReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width - 0.5) * 2;
    const py = (y / rect.height - 0.5) * 2;
    setTilt({
      x: -py * 7,
      y: px * 7,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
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
      className="service-card group relative flex-none w-[280px] sm:w-[320px] lg:w-[360px] p-6 sm:p-7 rounded-[22px] bg-white text-slate-900 border border-black/[0.08] shadow-lg snap-start flex flex-col justify-between transition-transform duration-200 will-change-transform overflow-hidden cursor-pointer"
      style={{
        transformStyle: 'preserve-3d',
        transform: isHovered && !getReducedMotion()
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-6px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
    >
      {/* Moving Glare Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(0, 163, 151, 0.15) 0%, rgba(255, 255, 255, 0.5) 35%, transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* Layered Content */}
      <div style={{ transform: 'translateZ(20px)' }}>
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200/80 text-teal-700 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#00a397] group-hover:text-white shadow-xs">
            <Icon className="w-6 h-6 transition-all duration-300 group-hover:stroke-[2.5]" />
          </div>
          <span className="text-xs font-sans font-semibold tracking-normal px-2.5 py-1 rounded bg-black/[0.04] text-slate-600 border border-black/[0.04]">
            {service.category}
          </span>
        </div>

        <h3 className="font-display text-h3 font-bold text-slate-900 group-hover:text-[#00857b] transition-colors">
          {service.name}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed mt-2 line-clamp-3">
          {service.tagline}
        </p>
      </div>

      <div
        className="pt-5 mt-5 border-t border-black/[0.06] flex items-center justify-between text-xs font-semibold text-[#00857b] group-hover:text-[#005f58]"
        style={{ transform: 'translateZ(14px)' }}
      >
        <span>Explore Architecture</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

export function WhatWeDoRail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railWrapperRef = useRef<HTMLDivElement>(null);

  // T3: Pinned Horizontal Rail ScrollTrigger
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
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  // Keyboard and arrow button navigation handler
  const handleScroll = (direction: 'left' | 'right') => {
    if (window.innerWidth >= 1024) {
      const scrollStep = window.innerHeight * 0.75;
      window.scrollBy({
        top: direction === 'left' ? -scrollStep : scrollStep,
        behavior: 'smooth',
      });
    } else if (trackRef.current) {
      const cardWidth = 320;
      trackRef.current.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div
      ref={containerRef}
      id="discover-what-we-do"
      className="relative w-full py-16 sm:py-20 lg:py-24 text-white overflow-hidden bg-[#1f3d2b]"
    >
      {/* Background Fingerprint Ridge Artwork across 3 Parallax Layers */}
      <FingerprintRidgeArt containerTrigger={containerRef} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
        {/* Header with Fingerprint mark on the left and H2 */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="shrink-0 p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 shadow-lg shadow-teal-500/5">
              <FingerprintMark size={64} glow={true} />
            </div>
            <div>
              <div className="mb-2 flex items-center gap-3">
                <Eyebrow variant="forest">
                  Full-stack enterprise modernization
                </Eyebrow>
                <span className="text-xs font-mono text-teal-300/80 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 hidden sm:inline-block">
                  10 CAPABILITIES
                </span>
              </div>
              <MaskLines as="h2" className="font-display text-h2 font-extrabold text-white tracking-tight text-balance">
                Discover what we do
              </MaskLines>
              <p className="text-sm sm:text-base text-slate-300 mt-1 max-w-[62ch]">
                From modular S/4HANA Clean Core to generative AI copilots and decoupled integration mesh architectures.
              </p>
            </div>
          </div>

          {/* Desktop & Mobile Arrow Controls */}
          <div className="flex items-center gap-2 self-end md:self-center shrink-0">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              aria-label="Scroll services left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              aria-label="Scroll services right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Pinned Horizontal Rail (T3) on Desktop / Native Scroll-Snap Carousel on Mobile */}
      <div ref={railWrapperRef} className="w-full relative z-10 px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          data-cursor="Drag"
          className="flex gap-5 sm:gap-6 lg:will-change-transform overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none scrollbar-none pb-4 lg:pb-0"
          tabIndex={0}
          role="region"
          aria-label="Horizontal Services Rail"
        >
          {RAIL_SERVICES.map((service) => (
            <TactileServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>

      {/* Premium Packaged Solutions Blurb & View All Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 pt-8 border-t border-white/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-teal-400/10 text-teal-300 border border-teal-400/20 flex items-center justify-center shrink-0 mt-0.5">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-display font-bold text-white">
                Premium packaged solutions ready for rapid deployment
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-[62ch]">
                Fixed-scope accelerators including HR Imprint, Council Management Software, and ChatINK delivering production go-lives in weeks.
              </p>
            </div>
          </div>

          <InkButton
            href="/services"
            variant="primary"
            className="shrink-0 px-6 py-3 text-sm font-semibold tracking-wide"
          >
            <span>View all 45 capabilities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </InkButton>
        </div>
      </div>
    </div>
  );
}
