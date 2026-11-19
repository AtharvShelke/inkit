'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Zap,
  TrendingUp,
  Users2,
  ShieldCheck,
  Award,
  ExternalLink,
} from 'lucide-react';
import { scrollDirector, CHAPTER_RANGES } from './ScrollDirector';
import { SplitTitle } from './SplitTitle';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { TESTIMONIALS } from '@/data/testimonials';
import { VERIFIED_CREDENTIALS } from '@/data/partners';

export function Slides() {
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [activeFamilyIdx, setActiveFamilyIdx] = useState<number>(0);
  const [testimonialIdx, setTestimonialIdx] = useState<number>(0);
  const [counts, setCounts] = useState<{ consultants: number; packaged: number; pocs: number; clients: number }>({
    consultants: 300,
    packaged: 30,
    pocs: 45,
    clients: 50,
  });

  const countedUpRef = useRef(false);

  // Subscribe to ScrollDirector
  useEffect(() => {
    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;

      // Determine active chapter
      let found = 0;
      for (let i = 0; i < CHAPTER_RANGES.length; i++) {
        const { min, max } = CHAPTER_RANGES[i];
        if (scroll >= min && scroll <= max) {
          found = i;
          break;
        }
      }
      setActiveChapter(found);

      // Chapter 3 sub-beat synchronization
      if (scroll >= 0.31 && scroll <= 0.58) {
        const beatProgress = (scroll - 0.31) / (0.58 - 0.31);
        const beat = Math.min(3, Math.max(0, Math.floor(beatProgress * 4)));
        setActiveFamilyIdx(beat);
      }

      // Count up trigger for Chapter 6 (index 5)
      if (found === 5 && !countedUpRef.current) {
        countedUpRef.current = true;
        const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (isReduced) {
          setCounts({ consultants: 300, packaged: 30, pocs: 45, clients: 50 });
        } else {
          const duration = 1200;
          const startTime = performance.now();
          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const ease = 1 - Math.pow(1 - progress, 3);
            setCounts({
              consultants: Math.round(ease * 300),
              packaged: Math.round(ease * 30),
              pocs: Math.round(ease * 45),
              clients: Math.round(ease * 50),
            });
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Testimonials auto-advance every 7s with pause on hover
  const [carouselPaused, setCarouselPaused] = useState(false);
  useEffect(() => {
    if (carouselPaused) return;
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [carouselPaused]);

  // Handle capability family tab click
  const handleFamilySelect = useCallback((idx: number) => {
    setActiveFamilyIdx(idx);
    const target = 0.31 + (idx + 0.5) * ((0.58 - 0.31) / 4);
    scrollDirector.scrollToPosition(target);
  }, []);

  return (
    <div className="slides-container absolute inset-0 pointer-events-none overflow-hidden">
      {/* ============================================================
          CHAPTER 1: HERO
          Range: [-0.10, 0.12]
          Composition: 2-Zone Balanced Layout. Left 45% = 3D Planet Safe Zone.
                       Right 55% = Editorial Content Zone with soft radial scrim.
          ============================================================ */}
      <section
        id="slide-ch1-hero-left"
        aria-label="Chapter 1: Let’s do it Together"
        className={`slide chapter-1 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[8vh] sm:pb-[10vh] px-5 sm:px-12 lg:px-20 ${
          activeChapter === 0 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full flex justify-end">
          <div className="w-full lg:w-[54%] space-y-5 sm:space-y-6 pointer-events-auto bg-[radial-gradient(ellipse_at_left,_rgba(5,11,23,0.40)_0%,_transparent_80%)] p-4 sm:p-8 rounded-3xl">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] animate-pulse" />
              <span>Your Customers &amp; Employees Deserve Better</span>
            </div>

            {/* Split Title H1 */}
            <SplitTitle text="Let’s do it Together" as="h1" size="hero" />

            {/* Editorial Description */}
            <p className="slide-desc text-sm sm:text-base lg:text-lg text-[#CBD5E1] font-light leading-relaxed max-w-xl">
              Join us in redefining service excellence. Together, we can create a lasting impact and build loyal, satisfied customers.
            </p>

            {/* Primary & Secondary Dual CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/services"
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-xs sm:text-sm tracking-wide shadow-[0_0_24px_rgba(34,169,162,0.35)] transition-all duration-300 hover:shadow-[0_0_36px_rgba(34,169,162,0.55)] hover:scale-[1.02] cursor-pointer"
              >
                <span>Our services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact-us"
                data-cursor="VIEW"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium text-xs sm:text-sm tracking-wide border border-white/15 transition-all duration-300 backdrop-blur-md cursor-pointer"
              >
                <span>Get in touch</span>
              </Link>
            </div>

            {/* Enterprise Trust Indicators Row */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-400">
              <a
                href="https://partnerfinder.sap.com/profile/0001722919"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <Award className="w-3.5 h-3.5 text-[#FFB547]" />
                <span className="font-medium">SAP Gold Partner</span>
              </a>
              <span className="text-white/20">·</span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2]" />
                <span className="font-medium">ISO 27001 Certified</span>
              </span>
              <span className="text-white/20">·</span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                <span className="font-medium">Oracle Partner CoE</span>
              </span>
            </div>

            {/* Scroll Discovery Cue */}
            <div className="pt-2 flex items-center gap-2 text-[11px] font-mono tracking-widest text-slate-400 uppercase opacity-75">
              <span className="inline-block w-4 h-[1px] bg-[#22A9A2]" />
              <span>Scroll or drag planet to orbit</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 2: WELCOME (ABOUT & HERITAGE)
          Range: [0.16, 0.27]
          Composition: 12-Column Editorial Spread. Integrated layout,
                       avoiding competing heavy opaque cards.
          ============================================================ */}
      <section
        id="slide-ch2-clean-core"
        aria-label="Chapter 2: INK IT SOLUTIONS"
        className={`slide chapter-2 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[10vh] px-5 sm:px-12 lg:px-20 ${
          activeChapter === 1 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pointer-events-auto">
          {/* Col 1-7: Editorial Title & Heritage Metadata */}
          <div className="lg:col-span-7 space-y-4 bg-[#050B17]/45 backdrop-blur-md p-5 sm:p-8 rounded-3xl border border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
                <span>Hello, Welcome to</span>
              </div>
              <span className="text-xs font-mono tracking-wider text-slate-400 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                EST. 2014 · MELBOURNE, AUSTRALIA
              </span>
            </div>
            <SplitTitle text="INK IT SOLUTIONS" tealPrefix="INK IT" whiteSuffix="SOLUTIONS" size="display" />
          </div>

          {/* Col 8-12: Company Narrative Statement */}
          <div className="lg:col-span-5 bg-[#050B17]/45 backdrop-blur-md p-5 sm:p-8 rounded-3xl border border-white/[0.08] space-y-4">
            <p className="slide-desc text-sm sm:text-base text-[#CBD5E1] font-light leading-relaxed">
              We are a global IT consulting company that specialises in cutting-edge cloud and enterprise applications with a primary focus on SAP solutions. Established in 2014, we offer end-to-end Customer and People experiences through our SAP solutions, seamlessly integrating with other platforms.
            </p>
            <div className="pt-1">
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
          CHAPTER 3: DISCOVER WHAT WE DO (CAPABILITIES & 25 SERVICES)
          Range: [0.31, 0.58]
          Composition: Capability family selector tabs + interactive 3D satellites
                       + 2-column service discovery grid with real route links.
          ============================================================ */}
      <section
        id="slide-ch3-capability-constellation"
        aria-label="Chapter 3: Discover What We Do"
        className={`slide chapter-3 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[8vh] px-5 sm:px-12 lg:px-20 ${
          activeChapter === 2 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-3xl bg-[#050B17]/70 backdrop-blur-xl p-5 sm:p-8 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
                <span>Enterprise Capabilities</span>
              </div>
              <SplitTitle text="Discover What We Do" size="h2" />
            </div>

            <span className="text-xs font-mono text-slate-400">
              {CAPABILITY_FAMILIES.reduce((acc, f) => acc + f.services.length, 0)} Real Services
            </span>
          </div>

          {/* Interactive Capability Family Tabs */}
          <div
            role="tablist"
            aria-label="Capability Families"
            className="flex flex-wrap gap-2 pb-2 border-b border-white/10"
          >
            {CAPABILITY_FAMILIES.map((fam, idx) => {
              const isActive = activeFamilyIdx === idx;
              return (
                <button
                  key={fam.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`family-panel-${fam.id}`}
                  onClick={() => handleFamilySelect(idx)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white/15 text-white border shadow-sm'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-transparent'
                  }`}
                  style={{
                    borderColor: isActive ? fam.color : 'transparent',
                    boxShadow: isActive ? `0 0 12px ${fam.color}40` : 'none',
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: fam.color }}
                  />
                  <span>{fam.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Family Service Grid */}
          {CAPABILITY_FAMILIES.map((family, idx) => {
            const isCurrent = activeFamilyIdx === idx;
            return (
              <div
                key={family.id}
                id={`family-panel-${family.id}`}
                role="tabpanel"
                aria-label={family.name}
                className={`transition-all duration-300 ease-in-out ${
                  isCurrent ? 'block opacity-100' : 'hidden opacity-0'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[34vh] overflow-y-auto pr-1">
                  {family.services.map((svc) => (
                    <Link
                      key={svc.name}
                      href={svc.href}
                      data-cursor="VIEW"
                      className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.10] border border-white/10 hover:border-[#22A9A2]/50 transition-all duration-200 group block"
                    >
                      <div className="text-xs font-semibold text-white group-hover:text-[#65DCD0] transition-colors flex items-center justify-between">
                        <span>{svc.name}</span>
                        <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-[#65DCD0] group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <p className="text-[12px] text-slate-400 leading-snug mt-1 font-light">
                        {svc.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          CHAPTER 4: PREMIUM PACKAGED SOLUTIONS
          Range: [0.61, 0.70]
          Composition: Split Feature Showcase for confirmed solutions:
                       PeopleSoft Pre-built Tools & HR Imprint.
          ============================================================ */}
      <section
        id="slide-ch4-transformation-engine"
        aria-label="Chapter 4: Premium Packaged Solutions"
        className={`slide chapter-4 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[10vh] px-5 sm:px-12 lg:px-20 ${
          activeChapter === 3 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-3xl bg-[#050B17]/70 backdrop-blur-xl p-5 sm:p-8 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
              <span>Special Services</span>
            </div>
            <SplitTitle text="PREMIUM PACKAGED SOLUTIONS" size="h2" />
          </div>

          <p className="slide-desc text-sm sm:text-base text-[#CBD5E1] font-light leading-relaxed">
            Our packaged solutions are certified, innovative solutions which not only allow customers to have a simple, cost effective answer to their problem but also helps them collaborate effectively with their respective employees and clients.
          </p>

          {/* Two Verified Confirmed Product Showcases */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <Link
              href="/services/premium-packaged-solutions/peoplesoft-test-framework"
              data-cursor="VIEW"
              className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#38BDF8]/50 transition-all duration-300 group block"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 uppercase">
                  PeopleSoft Accelerator
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#38BDF8] group-hover:translate-x-1 transition-transform" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors mt-2">
                PeopleSoft Pre-built Tools
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mt-1 font-light">
                Automated testing framework (PTF) and pre-configured accelerators to ensure rapid time-to-value and low TCO.
              </p>
            </Link>

            <Link
              href="/services/premium-packaged-solutions/hr-imprint"
              data-cursor="VIEW"
              className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#22A9A2]/50 transition-all duration-300 group block"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-[#22A9A2]/10 text-[#65DCD0] border border-[#22A9A2]/20 uppercase">
                  SAP Qualified Package
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#65DCD0] group-hover:translate-x-1 transition-transform" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-[#65DCD0] transition-colors mt-2">
                HR Imprint
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mt-1 font-light">
                Ink-built SAP qualified packaged solution for human experience and end-to-end workforce payroll transformation.
              </p>
            </Link>
          </div>

          <div className="pt-1">
            <Link
              href="/services/premium-packaged-solutions"
              data-cursor="VIEW"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-xs uppercase tracking-wider shadow-md transition-colors"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 5: WHY CHOOSE US?
          Range: [0.72, 0.79]
          Composition: 4 Value Propositions in a structured architectural grid
                       with thin hairline separators (zero nested cards).
          ============================================================ */}
      <section
        id="slide-ch5-trusted-enterprise"
        aria-label="Chapter 5: Why Choose Us"
        className={`slide chapter-5 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[9vh] px-5 sm:px-12 lg:px-20 ${
          activeChapter === 4 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full bg-[#050B17]/70 backdrop-blur-xl p-5 sm:p-8 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-6">
          <div className="space-y-1 max-w-xl">
            <SplitTitle text="Why Choose Us?" size="h2" />
            <p className="slide-desc text-xs sm:text-sm text-slate-300 font-light">
              Experience unparalleled quality and commitment
            </p>
          </div>

          {/* 4 Value Props Flat with Hairline Dividers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-white/10">
            <div className="space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-[#65DCD0] flex items-center justify-center border border-teal-500/20">
                <Clock className="w-4 h-4" />
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Around the Clock Support
              </h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Continuous technical and functional operational support to safeguard critical enterprise processes.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-[#38BDF8] flex items-center justify-center border border-blue-500/20">
                <Zap className="w-4 h-4" />
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Swift Implementation
              </h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Agile implementation methodologies and pre-configured accelerators to ensure rapid time-to-value.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-[#FFB547] flex items-center justify-center border border-amber-500/20">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                ROI Driven Strategy
              </h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Measurable business outcomes focused on total cost of ownership reduction and operational efficiency.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-[#9B6BFF] flex items-center justify-center border border-violet-500/20">
                <Users2 className="w-4 h-4" />
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Customer Driven Focus
              </h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Dedicated collaborative consulting culture embedding our experts directly into client transformation teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 6: PROOF (SCALE METRICS + VERIFIED TESTIMONIALS)
          Range: [0.81, 0.92]
          Composition: Left: 4 Verified Scale Stats in Geist Mono tabular numbers.
                       Right: Interactive Testimonial Carousel with client logos & navigation.
          ============================================================ */}
      <section
        id="slide-ch6-verified-scale"
        aria-label="Chapter 6: Enterprise Proof"
        className={`slide chapter-6 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[7vh] px-5 sm:px-12 lg:px-20 ${
          activeChapter === 5 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pointer-events-auto">
          {/* Stats on Left (Col 1-5) */}
          <div className="lg:col-span-5 bg-[#050B17]/70 backdrop-blur-xl p-5 sm:p-7 rounded-3xl border border-white/10 shadow-2xl space-y-5">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-widest text-[#21C9BE] font-semibold">
                Enterprise Credibility
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Proof of Value
              </h3>
              <p className="text-xs text-slate-400 italic">
                we deliver proof of value solutions
              </p>
            </div>

            {/* 4 Stats in Geist Mono tabular */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#65DCD0]">
                  {counts.consultants}
                </div>
                <div className="text-xs text-slate-300 font-medium mt-1">Consultants</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#65DCD0]">
                  {counts.packaged}+
                </div>
                <div className="text-xs text-slate-300 font-medium mt-1">Packaged Solutions</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#65DCD0]">
                  {counts.pocs}
                </div>
                <div className="text-xs text-slate-300 font-medium mt-1">POCs</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#65DCD0]">
                  {counts.clients}+
                </div>
                <div className="text-xs text-slate-300 font-medium mt-1">Clients</div>
              </div>
            </div>
          </div>

          {/* Testimonials on Right (Col 6-12) */}
          <div
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            className="lg:col-span-7 bg-[#050B17]/70 backdrop-blur-xl p-5 sm:p-7 rounded-3xl border border-white/10 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-white">The Inside Scoop</h4>
                <p className="text-xs text-slate-400 italic">Hear it from our clients</p>
              </div>

              {/* Navigation arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] transition-colors cursor-pointer"
                  aria-label="Previous client testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-400">
                  {testimonialIdx + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] transition-colors cursor-pointer"
                  aria-label="Next client testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Testimonial Quote Body */}
            {(() => {
              const item = TESTIMONIALS[testimonialIdx];
              return (
                <div className="space-y-3 min-h-[130px] flex flex-col justify-between">
                  <div>
                    <h5 className="text-sm sm:text-base font-bold text-[#65DCD0] mb-1">
                      {item.quoteTitle}
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-white block">{item.client}</span>
                      <span className="text-[11px] text-slate-400">{item.role}</span>
                    </div>
                    {item.logoSrc && (
                      <div className="w-20 h-7 relative shrink-0">
                        <Image
                          src={item.logoSrc}
                          alt={item.client}
                          fill
                          className="object-contain brightness-110 filter"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Screen reader full transcript of all 9 verified testimonials */}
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
        </div>
      </section>

      {/* ============================================================
          CHAPTER 7: PARTNERSHIPS & ACCREDITATIONS
          Range: [0.90, 0.955]
          Composition: 4 Verified Global Ecosystem Credentials
                       (SAP Gold, SAP Maturity Award, Oracle CoE, ISO 27001).
          ============================================================ */}
      <section
        id="slide-ch7-partnerships"
        aria-label="Chapter 7: Global Ecosystem & Industry Certifications"
        className={`slide chapter-7 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[7vh] sm:pb-[9vh] px-5 sm:px-12 lg:px-20 ${
          activeChapter === 6 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full bg-[#050B17]/70 backdrop-blur-xl p-5 sm:p-8 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-white/10">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
                <span>Verified Enterprise Trust</span>
              </div>
              <SplitTitle text="Global Ecosystem & Industry Certifications" size="h2" />
              <p className="slide-desc text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Our enterprise delivery standards are certified and governed by global software leaders and accredited auditing bodies.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#22A9A2] animate-pulse" />
              <span>Active Certifications · 2026 Audit Complete</span>
            </div>
          </div>

          {/* 4 Credentials Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VERIFIED_CREDENTIALS.map((cred) => (
              <div
                key={cred.id}
                className="group relative flex flex-col justify-between p-5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#22A9A2]/50 transition-all duration-300"
              >
                <div className="space-y-3">
                  {/* Badge & Short Label */}
                  <div className="flex items-center justify-between">
                    <div className="h-10 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                      <Image
                        src={cred.logoSrc}
                        alt={cred.title}
                        width={90}
                        height={32}
                        className="max-h-7 w-auto object-contain brightness-110"
                      />
                    </div>
                    <span className="text-xs font-mono tracking-wider px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#65DCD0] uppercase">
                      {cred.shortLabel}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#65DCD0] transition-colors flex items-center gap-1.5">
                      {cred.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-light mt-1.5">
                      {cred.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-slate-400">{cred.verifiedStatus}</span>
                  {cred.officialUrl && (
                    <a
                      href={cred.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cred.title} on official registry`}
                      className="inline-flex items-center gap-1 text-[#21C9BE] hover:underline font-semibold"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 8: CONSULTATION CTA
          Range: [0.965, 1.05]
          Composition: Planetary convergence anchor + prominent consultation CTA.
          ============================================================ */}
      <section
        id="slide-ch8-final-imprint"
        aria-label="Chapter 8: Experience Premium and Personalised Consultations"
        className={`slide chapter-8 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[12vh] px-5 sm:px-12 lg:px-20 ${
          activeChapter === 7 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-2xl bg-[#050B17]/70 backdrop-blur-xl p-5 sm:p-8 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-5 mx-auto text-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
              <span>Next Steps</span>
            </div>
            <SplitTitle text="Experience Premium and Personalised Consultations" size="h2" />
          </div>

          <p className="slide-desc text-sm sm:text-base text-[#CBD5E1] font-light leading-relaxed max-w-lg mx-auto">
            Benefit from expert advice and tailored consultations to enhance your business outcomes
          </p>

          <div className="pt-2 flex justify-center">
            <Link
              href="/contact-us"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-xs sm:text-sm tracking-wide shadow-[0_0_28px_rgba(34,169,162,0.45)] transition-all duration-300 hover:scale-[1.03] cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
}
