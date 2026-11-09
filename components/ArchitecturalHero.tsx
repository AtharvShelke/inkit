'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';
import { InkButton, InkWipe } from '@/components/motion';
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

  // T4 mask-line reveal on H1, subcopy/CTAs fade-up 16px, visual scale-in from .92
  // Gracefully handles JS-disabled or reduced-motion by leaving HTML 100% visible by default
  useGSAP(() => {
    if (getReducedMotion() || !containerRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 1. Eyebrow fade
    tl.fromTo(
      '.hero-eyebrow',
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45 }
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

    // 5. ScrollTrigger progress tracking for 3D camera dolly and orbit scrub
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        setHeroProgress(self.progress);
      },
    });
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
      {/* 3D Fingerprint Planet & Services Satellites Scene */}
      <HeroOrbit />

      <div className="container-ink w-full flex-1 flex flex-col justify-center">
        {/* Grid: text cols 1–7, visual cols 8–12 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column (cols 1–7): Eyebrow, H1, Subcopy, CTAs, Trust row */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left z-10">
            {/* Eyebrow: Geist Sans 600, 13px, teal dot, sentence case: "Precision enterprise architecture" */}
            <Eyebrow className="hero-eyebrow mb-4">
              Precision enterprise architecture
            </Eyebrow>

            {/* H1: "Your customers and employees deserve better." + "Let’s do it together." */}
            <h1 className="hero-h1 text-display-xl text-balance tracking-tight text-[#18181b]">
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
              <span className="hero-h1-mask block overflow-hidden mt-1 sm:mt-2 text-teal-700">
                <span className="hero-h1-inner block">
                  Let’s do it together.
                </span>
              </span>
            </h1>

            {/* Subcopy: 2 lines max, text-body-lg size, max 52ch */}
            <p className="hero-subcopy text-[1.125rem] leading-[1.6] text-slate-600 font-normal max-w-[52ch] mt-6">
              We architect SAP S/4HANA Clean Core migrations, orchestrate SAP Joule AI, and build side-by-side cloud extensions on SAP BTP.
            </p>

            {/* CTAs: "Explore our offerings" (primary) + "Book a consultation" (secondary, outline) */}
            <div className="hero-ctas flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mt-8">
              <InkButton
                href="/services"
                variant="primary"
                className="group px-7 py-3.5 h-[52px] sm:h-auto min-h-[44px] text-sm tracking-wide"
              >
                <span>Explore our offerings</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </InkButton>

              <InkButton
                href="/contact-us#consultation"
                variant="outline"
                className="px-6 py-3.5 h-[52px] sm:h-auto min-h-[44px] text-sm tracking-wide"
              >
                <span>Book a consultation</span>
              </InkButton>
            </div>

            {/* Trust row beneath CTAs: SAP Gold Partner badge + ISO/IEC 27001 badge */}
            <div className="hero-trust flex items-center gap-4 sm:gap-5 mt-[clamp(24px,4dvh,40px)]">
              <div className="h-10 flex items-center">
                <Image
                  src="/brand/sap-gold-logo.png"
                  alt="SAP Gold Partner"
                  width={68}
                  height={40}
                  sizes="68px"
                  className="h-10 w-auto object-contain"
                  style={{ width: 'auto', height: 'auto' }}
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
                  style={{ width: 'auto', height: 'auto' }}
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column (cols 8–12): 3D visual container with id="hero-visual" + SVG fallback crystal */}
          <div className="lg:col-span-5 flex items-center justify-center relative self-center mt-6 lg:mt-0 overflow-hidden">
            {/* Soft radial mint glow (~700px, 35% opacity, centred behind #hero-visual only) */}
            <div
              className="absolute pointer-events-none rounded-full -z-10 max-w-full"
              style={{
                width: 'min(500px, 100%)',
                height: 'min(500px, 100%)',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(167, 243, 208, 0.35) 0%, rgba(167, 243, 208, 0.12) 45%, rgba(167, 243, 208, 0) 70%)',
              }}
              aria-hidden="true"
            />

            <div
              id="hero-visual"
              ref={visualRef}
              className="w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[min(40vw,560px)] aspect-square relative flex items-center justify-center self-center will-change-transform"
            >
            </div>
          </div>
        </div>
      </div>

      {/* Mint InkWipe (T1) boundary at the bottom of the hero */}
      <InkWipe
        from="light"
        to="forest"
        variant="a"
        className="absolute bottom-0 left-0 right-0 w-full z-20 pointer-events-none"
      />
    </section>
  );
}
