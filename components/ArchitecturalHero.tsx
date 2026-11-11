'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';
import { InkButton } from '@/components/motion';
import { Eyebrow } from '@/components/brand';
import { setHeroProgress } from '@/components/three/heroProgress';

const HeroOrbit = dynamic(() => import('@/components/three/HeroOrbit'), {
  ssr: false,
  loading: () => null,
});

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ArchitecturalHero() {
  const containerRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const bgGridRef = useRef<HTMLDivElement>(null);
  const bgSpaceRef = useRef<HTMLDivElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);

  // T4 mask-line reveal on H1, subcopy/CTAs fade-up 16px, visual scale-in from .92
  // Gracefully handles JS-disabled or reduced-motion by leaving HTML 100% visible by default
  useGSAP(() => {
    if (getReducedMotion() || !containerRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 0. Background depth layers entrance: soft cinematic fade-in
    tl.fromTo(
      ['.hero-bg-grid', '.hero-bg-space', '.hero-bg-glow'],
      { opacity: 0 },
      { opacity: 1, duration: 1.0, stagger: 0.08 },
      0
    );

    // 1. Eyebrow fade
    tl.fromTo(
      '.hero-eyebrow',
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45 },
      0.1
    );

    // 2. T4 Mask-line reveal on H1 (stagger .08)
    tl.fromTo(
      '.hero-h1-inner',
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
      '-=0.25'
    );

    // 3. Subcopy visible immediately for sub-2.5s LCP; CTAs & Trust fade-up 16px
    tl.fromTo(
      ['.hero-ctas', '.hero-trust'],
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
      '-=0.45'
    );

    // 4. Hero Visual container scales in from .92
    tl.fromTo(
      '#hero-visual',
      { scale: 0.92, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.6'
    );

    // 5. ScrollTrigger progress tracking for 3D camera dolly, orbit scrub & background parallax
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        setHeroProgress(self.progress);
        const p = self.progress;
        if (bgGridRef.current) gsap.set(bgGridRef.current, { y: p * -35 });
        if (bgSpaceRef.current) gsap.set(bgSpaceRef.current, { y: p * -65 });
        if (bgGlowRef.current) gsap.set(bgGlowRef.current, { y: p * -45 });
      },
    });

    // 6. Pointer parallax for high-immersion depth (GSAP quickTo 60fps tracking)
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      bgGridRef.current &&
      bgSpaceRef.current &&
      bgGlowRef.current
    ) {
      const gridX = gsap.quickTo(bgGridRef.current, 'x', { duration: 0.8, ease: 'power2.out' });
      const gridY = gsap.quickTo(bgGridRef.current, 'y', { duration: 0.8, ease: 'power2.out' });
      const spaceX = gsap.quickTo(bgSpaceRef.current, 'x', { duration: 1.2, ease: 'power2.out' });
      const spaceY = gsap.quickTo(bgSpaceRef.current, 'y', { duration: 1.2, ease: 'power2.out' });
      const glowX = gsap.quickTo(bgGlowRef.current, 'x', { duration: 1.6, ease: 'power2.out' });
      const glowY = gsap.quickTo(bgGlowRef.current, 'y', { duration: 1.6, ease: 'power2.out' });

      const onPointerMove = (e: PointerEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;

        gridX(relX * 10);
        gridY(relY * 10);
        spaceX(relX * 22);
        spaceY(relY * 22);
        glowX(relX * 36);
        glowY(relY * 36);
      };

      const onPointerLeave = () => {
        gridX(0);
        gridY(0);
        spaceX(0);
        spaceY(0);
        glowX(0);
        glowY(0);
      };

      const el = containerRef.current;
      el.addEventListener('pointermove', onPointerMove, { passive: true });
      el.addEventListener('pointerleave', onPointerLeave, { passive: true });

      return () => {
        el.removeEventListener('pointermove', onPointerMove);
        el.removeEventListener('pointerleave', onPointerLeave);
      };
    }
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      id="hero"
      aria-label="Enterprise Architecture Introduction" 
      className="-mt-20 sm:-mt-24 relative min-h-[100svh] flex flex-col justify-center bg-transparent text-slate-900 overflow-hidden"
      style={{
        paddingTop: 'calc(80px + clamp(16px, 3dvh, 48px))',
        paddingBottom: 'clamp(24px, 4dvh, 56px)',
      }}
    >
      {/* ============================================================
          IMMERSIVE BACKGROUND DEPTH: LIGHT ARCHITECTURAL GRID & CELESTIAL SPACE
          - Crisp 56px hairline architectural grid with coordinate junctions
          - Subtle space constellation depth nodes in distant parallax
          - Soft, cohesive celestial atmospheric aura behind 3D core
          ============================================================ */}
      <div 
        className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" 
        aria-hidden="true"
      >
        {/* Layer 1: Soft Atmospheric Celestial Glow */}
        <div
          ref={bgGlowRef}
          className="hero-bg-glow absolute inset-0 pointer-events-none will-change-transform"
        >
          {/* Subtle luminous aura behind 3D planet & satellites */}
          <div
            className="absolute top-[8%] right-[-6%] sm:right-[2%] lg:right-[6%] w-[480px] sm:w-[620px] lg:w-[760px] aspect-square rounded-full blur-[80px] sm:blur-[100px] opacity-60 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(207, 230, 211, 0.45) 0%, rgba(34, 169, 162, 0.15) 40%, transparent 70%)',
            }}
          />

          {/* Gentle directional light on upper-left */}
          <div
            className="absolute top-[-10%] left-[-5%] sm:left-[5%] w-[450px] sm:w-[600px] h-[450px] rounded-full blur-[90px] opacity-40 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 30% 20%, rgba(230, 246, 244, 0.7) 0%, rgba(207, 230, 211, 0.2) 45%, transparent 70%)',
            }}
          />
        </div>

        {/* Layer 2: Clean Architectural Light Grid */}
        <div
          ref={bgGridRef}
          className="hero-bg-grid absolute inset-0 pointer-events-none will-change-transform"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 75% at 55% 45%, black 20%, rgba(0, 0, 0, 0.4) 60%, transparent 85%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 55% 45%, black 20%, rgba(0, 0, 0, 0.4) 60%, transparent 85%)',
          }}
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* 56px Architectural Hairline Grid */}
              <pattern id="hero-architectural-grid" width="56" height="56" patternUnits="userSpaceOnUse">
                <path d="M 56 0 L 0 0 0 56" fill="none" stroke="rgba(24, 24, 27, 0.035)" strokeWidth="1" />
              </pattern>
              {/* Subtle Coordinate Crosshairs every 168px (3x3 grid) */}
              <pattern id="hero-coordinate-marks" width="168" height="168" patternUnits="userSpaceOnUse">
                <path d="M -4 0 L 4 0 M 0 -4 L 0 4" stroke="rgba(0, 163, 151, 0.18)" strokeWidth="1" />
                <circle cx="84" cy="84" r="1" fill="rgba(0, 163, 151, 0.12)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-architectural-grid)" />
            <rect width="100%" height="100%" fill="url(#hero-coordinate-marks)" />
          </svg>
        </div>

        {/* Layer 3: Deep Space Constellation & Telemetry Depth Nodes */}
        <div
          ref={bgSpaceRef}
          className="hero-bg-space absolute inset-0 pointer-events-none will-change-transform"
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            {/* Faint constellation connecting vectors */}
            <g stroke="rgba(0, 163, 151, 0.09)" strokeWidth="1" strokeDasharray="3 6">
              <line x1="68%" y1="22%" x2="78%" y2="28%" />
              <line x1="78%" y1="28%" x2="86%" y2="20%" />
              <line x1="78%" y1="28%" x2="74%" y2="44%" />
              <line x1="74%" y1="44%" x2="88%" y2="52%" />
              <line x1="88%" y1="52%" x2="82%" y2="68%" />
              <line x1="74%" y1="44%" x2="62%" y2="56%" />
              <line x1="62%" y1="56%" x2="55%" y2="48%" />
              <line x1="62%" y1="56%" x2="66%" y2="72%" />
            </g>

            {/* Micro star/telemetry nodes */}
            {[
              { cx: '68%', cy: '22%', r: 1.5, opacity: 0.35, color: '#00a397' },
              { cx: '78%', cy: '28%', r: 2.0, opacity: 0.45, color: '#00a397' },
              { cx: '86%', cy: '20%', r: 1.2, opacity: 0.25, color: '#7f95d8' },
              { cx: '92%', cy: '36%', r: 1.5, opacity: 0.30, color: '#00a397' },
              { cx: '74%', cy: '44%', r: 2.2, opacity: 0.50, color: '#00a397' },
              { cx: '88%', cy: '52%', r: 1.8, opacity: 0.40, color: '#7f95d8' },
              { cx: '82%', cy: '68%', r: 1.5, opacity: 0.35, color: '#00a397' },
              { cx: '62%', cy: '56%', r: 2.0, opacity: 0.45, color: '#00a397' },
              { cx: '55%', cy: '48%', r: 1.2, opacity: 0.25, color: '#7f95d8' },
              { cx: '66%', cy: '72%', r: 1.6, opacity: 0.30, color: '#00a397' },
              { cx: '58%', cy: '30%', r: 1.2, opacity: 0.25, color: '#00a397' },
              { cx: '84%', cy: '78%', r: 1.4, opacity: 0.30, color: '#7f95d8' },
              { cx: '48%', cy: '62%', r: 1.0, opacity: 0.20, color: '#00a397' },
              { cx: '72%', cy: '14%', r: 1.2, opacity: 0.25, color: '#00a397' },
            ].map((pt, i) => (
              <g key={i}>
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r={pt.r * 2.5}
                  fill={pt.color}
                  opacity={pt.opacity * 0.3}
                />
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r={pt.r}
                  fill={pt.color}
                  opacity={pt.opacity}
                />
              </g>
            ))}
          </svg>
        </div>
      </div>
      <div className="container-ink relative z-10 w-full flex-1 flex flex-col justify-center">
        {/* Grid: text cols 1–7, visual cols 8–12 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column (cols 1–7): Eyebrow, H1, Subcopy, CTAs, Trust row */}
          <div className="hero-copy lg:col-span-7 flex flex-col justify-center text-left z-10">
            {/* Eyebrow: Geist Sans 600, 13px, teal dot, sentence case: "Precision enterprise architecture" */}
            <Eyebrow className="hero-eyebrow mb-4 sm:mb-5">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00a397] animate-pulse" />
                <span>Precision enterprise architecture · Clean Core Pioneers</span>
              </span>
            </Eyebrow>

            {/* H1: "Your customers and employees deserve better." + "Let’s do it together." */}
            <h1 className="hero-h1 text-display-xl font-extrabold tracking-[-0.03em] leading-[1.02] text-[#18181b] text-balance">
              <span className="hero-h1-mask block overflow-hidden">
                <span className="hero-h1-inner block">
                  Your customers and employees
                </span>
              </span>
              <span className="hero-h1-mask block overflow-hidden mt-0.5 sm:mt-1">
                <span className="hero-h1-inner block">
                  deserve better.
                </span>
              </span>
              <span className="hero-h1-mask block overflow-hidden mt-1 sm:mt-2 text-[#00857b]">
                <span className="hero-h1-inner block">
                  Let’s do it together.
                </span>
              </span>
            </h1>

            {/* Subcopy: 2 lines max, text-body-lg size, max 52ch */}
            <p className="hero-subcopy text-[1.125rem] sm:text-[1.2rem] leading-[1.6] text-slate-600 font-normal max-w-[50ch] mt-6 sm:mt-7">
              We architect SAP S/4HANA Clean Core migrations, orchestrate SAP Joule AI, and build side-by-side cloud extensions on SAP BTP.
            </p>

            {/* CTAs: "Explore our offerings" (primary) + "Book a consultation" (secondary, outline) */}
            <div className="hero-ctas flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mt-8">
              <InkButton
                href="/services"
                variant="primary"
                className="group px-7 py-3.5 h-[52px] sm:h-auto min-h-[44px] text-sm tracking-wide shadow-md shadow-teal-500/20"
              >
                <span>Explore our offerings</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </InkButton>

              <InkButton
                href="/contact-us#consultation"
                variant="outline"
                className="px-6 py-3.5 h-[52px] sm:h-auto min-h-[44px] text-sm tracking-wide bg-white/80 backdrop-blur-xs"
              >
                <span>Book a consultation</span>
              </InkButton>
            </div>

            {/* Trust row beneath CTAs: SAP Gold Partner badge + Oracle Partner badge + ISO/IEC 27001 badge */}
            <div className="hero-trust flex flex-wrap items-center gap-4 sm:gap-6 mt-[clamp(24px,4dvh,40px)] pt-4 border-t border-black/[0.06]">
              <div className="h-10 flex items-center">
                <Image
                  src="/brand/sap-gold-logo.png"
                  alt="SAP Gold Partner"
                  width={68}
                  height={40}
                  sizes="68px"
                  className="h-10 w-auto object-contain"
                  style={{ width: 'auto' }}
                  priority
                />
              </div>
              <div className="h-7 w-[1px] bg-slate-300/80" aria-hidden="true" />
              <div className="h-10 flex items-center">
                <Image
                  src="/brand/oracle-partner-logo.png"
                  alt="Oracle Partner"
                  width={105}
                  height={40}
                  sizes="105px"
                  className="h-9 w-auto object-contain"
                  style={{ width: 'auto' }}
                  priority
                />
              </div>
              <div className="h-7 w-[1px] bg-slate-300/80" aria-hidden="true" />
              <div className="h-10 flex items-center">
                <Image
                  src="/brand/iso-27001-badge.svg"
                  alt="ISO/IEC 27001:2022 Certified"
                  width={120}
                  height={40}
                  sizes="120px"
                  className="h-10 w-auto object-contain"
                  style={{ width: 'auto' }}
                  priority
                />
              </div>
              <div className="hidden sm:block text-xs font-sans text-slate-500 font-medium max-w-[24ch] leading-tight">
                Verified SAP Gold, Oracle Partner &amp; ISO 27001 Certified
              </div>
            </div>
          </div>

          {/* Right Column (cols 8–12): 3D visual container with id="hero-visual" + SVG fallback crystal */}
          <div className="lg:col-span-5 flex items-center justify-center relative self-center mt-6 lg:mt-0">
            {/* Ambient soft mint aura behind 3D visual */}
            <div
              className="absolute inset-0 -inset-x-8 -inset-y-8 rounded-full pointer-events-none opacity-80"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(207, 230, 211, 0.45) 0%, rgba(207, 230, 211, 0.15) 50%, transparent 70%)',
                filter: 'blur(32px)',
              }}
              aria-hidden="true"
            />
            <div
              id="hero-visual"
              ref={visualRef}
              className="w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[540px] xl:max-w-[600px] aspect-square relative flex items-center justify-center self-center will-change-transform z-10"
            >
              <HeroOrbit />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
