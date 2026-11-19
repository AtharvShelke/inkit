'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Zap, 
  TrendingUp, 
  Users2 
} from 'lucide-react';
import { scrollDirector, CHAPTER_RANGES } from './ScrollDirector';
import { SplitTitle } from './SplitTitle';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { TESTIMONIALS } from '@/data/testimonials';

export function Slides() {
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [ch3Beat, setCh3Beat] = useState<number>(0);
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

      // Determine Chapter 3 sub-beat
      if (scroll >= 0.31 && scroll <= 0.58) {
        const beatProgress = (scroll - 0.31) / (0.58 - 0.31);
        const beat = Math.min(3, Math.max(0, Math.floor(beatProgress * 4)));
        setCh3Beat(beat);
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

  // Testimonials auto-advance every 6s
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slides-container absolute inset-0 pointer-events-none overflow-hidden">
      {/* ============================================================
          CHAPTER 1: HERO
          Range: [-0.10, 0.12]
          Layout: Text in right 56% (DESIGN.md protection zone 44-100% X)
          ============================================================ */}
      <section
        id="slide-ch1-hero-left"
        aria-label="Chapter 1: Let’s do it Together"
        className={`slide chapter-1 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[10vh] px-6 sm:px-14 lg:px-20 ${
          activeChapter === 0 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full flex justify-end">
          <div className="w-full lg:w-[56%] space-y-6 pointer-events-auto bg-[radial-gradient(ellipse_at_center,_rgba(5,11,23,0.25)_0%,_transparent_75%)] p-6 sm:p-10 rounded-3xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
              <span>Your Customers &amp; Employees Deserve Better</span>
            </div>

            {/* Split Title */}
            <SplitTitle text="Let’s do it Together" />

            {/* Description */}
            <p className="slide-desc text-base sm:text-lg text-[#CBD5E1] font-light leading-relaxed max-w-xl">
              Join us in redefining service excellence. Together, we can create a lasting impact and build loyal, satisfied customers.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/services"
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(34,169,162,0.35)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,169,162,0.50)] hover:scale-[1.02]"
              >
                <span>Our services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact-us"
                data-cursor="VIEW"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium text-sm tracking-wide border border-white/15 transition-all duration-300"
              >
                <span>Get in touch</span>
              </Link>
            </div>

            {/* Small Trust Row */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
                SAP Gold Partner
              </span>
              <span className="text-white/20">·</span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
                ISO 27001
              </span>
              <span className="text-white/20">·</span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
                Oracle Partner
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 2: WELCOME (ABOUT)
          Range: [0.16, 0.27]
          Layout: Staggered columns
          ============================================================ */}
      <section
        id="slide-ch2-welcome"
        aria-label="Chapter 2: INK IT SOLUTIONS"
        className={`slide chapter-2 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[12vh] px-6 sm:px-14 lg:px-20 ${
          activeChapter === 1 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pointer-events-auto">
          {/* Title in Col 1-7 */}
          <div className="lg:col-span-7 space-y-4 bg-[#050B17]/60 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-white/5 shadow-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
              <span>Hello, Welcome to</span>
            </div>
            <SplitTitle text="INK IT SOLUTIONS" tealPrefix="INK IT" whiteSuffix="SOLUTIONS" />
          </div>

          {/* Description in Col 8-12 */}
          <div className="lg:col-span-5 bg-[#050B17]/60 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/5 shadow-2xl space-y-4">
            <p className="slide-desc text-base text-[#CBD5E1] font-light leading-relaxed">
              We are a global IT consulting company that specialises in cutting-edge cloud and enterprise applications with a primary focus on SAP solutions. Established in 2014, we offer end-to-end Customer and People experiences through our SAP solutions, seamlessly integrating with other platforms.
            </p>
            <div className="pt-2">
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
          CHAPTER 3: DISCOVER WHAT WE DO (CAPABILITIES)
          Range: [0.31, 0.58]
          Layout: 4 sub-beats swapping family blocks with real service chips
          ============================================================ */}
      <section
        id="slide-ch3-capability-constellation"
        aria-label="Chapter 3: Discover What We Do"
        className={`slide chapter-3 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[10vh] px-6 sm:px-14 lg:px-20 ${
          activeChapter === 2 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-2xl bg-[#050B17]/75 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
              <span>Enterprise Capabilities</span>
            </div>
            <SplitTitle text="Discover What We Do" />
          </div>

          {/* Sub-beat Swappable Block (crossfade transition) */}
          {CAPABILITY_FAMILIES.map((family, idx) => {
            const isCurrent = ch3Beat === idx;
            return (
              <div
                key={family.id}
                className={`transition-all duration-400 ease-in-out ${
                  isCurrent ? 'block opacity-100 translate-y-0' : 'hidden opacity-0 translate-y-4'
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: family.color, boxShadow: `0 0 10px ${family.color}` }}
                    />
                    <h3 className="text-xl font-bold text-white tracking-wide">{family.name}</h3>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">Satellite {idx + 1} of 4</span>
                </div>

                {/* Service Chips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 max-h-[38vh] overflow-y-auto pr-2">
                  {family.services.map((svc) => (
                    <Link
                      key={svc.name}
                      href={svc.href}
                      data-cursor="VIEW"
                      className="p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#22A9A2]/40 transition-all duration-200 group block"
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
          ============================================================ */}
      <section
        id="slide-ch4-transformation-engine"
        aria-label="Chapter 4: Premium Packaged Solutions"
        className={`slide chapter-4 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[12vh] px-6 sm:px-14 lg:px-20 ${
          activeChapter === 3 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-3xl bg-[#050B17]/75 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
              <span>Special Services</span>
            </div>
            <SplitTitle text="PREMIUM PACKAGED SOLUTIONS" />
          </div>

          <p className="slide-desc text-base text-[#CBD5E1] font-light leading-relaxed">
            Our packaged solutions are certified, innovative solutions which not only allow customers to have a simple, cost effective answer to their problem but also helps them collaborate effectively with their respective employees and clients.
          </p>

          {/* Two Real Confirmed Product Tiles per §2.3 */}
          <div className="flex flex-wrap gap-3 pt-2">
            {[
              {
                name: 'PeopleSoft Pre-built Tools',
                href: '/services/premium-packaged-solutions/peoplesoft-test-framework',
              },
              {
                name: 'HR Imprint',
                href: '/services/premium-packaged-solutions/hr-imprint',
              },
            ].map((p) => (
              <Link
                key={p.name}
                href={p.href}
                data-cursor="VIEW"
                className="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-semibold text-white hover:text-[#65DCD0] transition-colors"
              >
                {p.name}
              </Link>
            ))}
          </div>

          <div className="pt-2">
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
          CHAPTER 5: WHY CHOOSE US
          Range: [0.72, 0.79]
          Layout: 4 value props flat with hairline separators
          ============================================================ */}
      <section
        id="slide-ch5-trusted-enterprise"
        aria-label="Chapter 5: Why Choose Us"
        className={`slide chapter-5 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[10vh] px-6 sm:px-14 lg:px-20 ${
          activeChapter === 4 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full bg-[#050B17]/75 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-8">
          <div className="space-y-2 max-w-xl">
            <SplitTitle text="Why Choose Us?" />
            <p className="slide-desc text-sm sm:text-base text-slate-300 font-light">
              Experience unparalleled quality and commitment
            </p>
          </div>

          {/* 4 Value Props Flat with Hairline Separators (No Nested Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-white/10">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-[#65DCD0] flex items-center justify-center border border-teal-500/20">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-wide">
                Around the Clock Support
              </h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Continuous technical and functional operational support to safeguard critical enterprise processes.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#38BDF8] flex items-center justify-center border border-blue-500/20">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-wide">
                Swift Implementation
              </h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Agile implementation methodologies and pre-configured accelerators to ensure rapid time-to-value.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#FFB547] flex items-center justify-center border border-amber-500/20">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-wide">
                ROI Driven Strategy
              </h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Measurable business outcomes focused on total cost of ownership reduction and operational efficiency.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-[#9B6BFF] flex items-center justify-center border border-violet-500/20">
                <Users2 className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-wide">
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
          CHAPTER 6: PROOF (STATS + TESTIMONIALS)
          Range: [0.81, 0.92]
          Layout: Stats on left, Testimonials on right
          ============================================================ */}
      <section
        id="slide-ch6-verified-scale"
        aria-label="Chapter 6: Enterprise Proof"
        className={`slide chapter-6 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[8vh] px-6 sm:px-14 lg:px-20 ${
          activeChapter === 5 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pointer-events-auto">
          {/* Stats on Left (Col 1-5) */}
          <div className="lg:col-span-5 bg-[#050B17]/75 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-widest text-[#21C9BE] font-semibold">
                Enterprise Credibility
              </p>
              <h3 className="text-2xl font-bold text-white">
                Proof of Value
              </h3>
              <p className="text-xs text-slate-400 italic">
                we deliver proof of value solutions
              </p>
            </div>

            {/* 4 Stats in Geist Mono tabular */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/8">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#65DCD0]">
                  {counts.consultants}
                </div>
                <div className="text-xs text-slate-300 font-medium mt-1">Consultants</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/8">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#65DCD0]">
                  {counts.packaged}+
                </div>
                <div className="text-xs text-slate-300 font-medium mt-1">Packaged Solutions</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/8">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#65DCD0]">
                  {counts.pocs}
                </div>
                <div className="text-xs text-slate-300 font-medium mt-1">POCs</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/8">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#65DCD0]">
                  {counts.clients}+
                </div>
                <div className="text-xs text-slate-300 font-medium mt-1">Clients</div>
              </div>
            </div>
          </div>

          {/* Testimonials on Right (Col 6-12) */}
          <div className="lg:col-span-7 bg-[#050B17]/75 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-bold text-white">The Inside Scoop</h4>
                <p className="text-xs text-slate-400 italic">Hear it from our clients</p>
              </div>

              {/* Navigation arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] transition-colors"
                  aria-label="Previous client testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-400">
                  {testimonialIdx + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] transition-colors"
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
                <div className="space-y-4 min-h-[140px] flex flex-col justify-between">
                  <div>
                    <h5 className="text-base font-bold text-[#65DCD0] mb-1.5">
                      {item.quoteTitle}
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <div>
                      <span className="text-sm font-bold text-white block">{item.client}</span>
                      <span className="text-xs text-slate-400">{item.role}</span>
                    </div>
                    {item.logoSrc && (
                      <div className="w-20 h-8 relative shrink-0">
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
          CHAPTER 7: CONSULTATION CTA
          Range: [0.94, 1.05]
          ============================================================ */}
      <section
        id="slide-ch7-final-imprint"
        aria-label="Chapter 7: Experience Premium and Personalised Consultations"
        className={`slide chapter-7 absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out flex flex-col justify-end pb-[14vh] px-6 sm:px-14 lg:px-20 ${
          activeChapter === 6 ? 'active opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-2xl bg-[#050B17]/75 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl pointer-events-auto space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
              <span>Next Steps</span>
            </div>
            <SplitTitle text="Experience Premium and Personalised Consultations" />
          </div>

          <p className="slide-desc text-base sm:text-lg text-[#CBD5E1] font-light leading-relaxed">
            Benefit from expert advice and tailored consultations to enhance your business outcomes
          </p>

          <div className="pt-2">
            <Link
              href="/contact-us"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-bold text-sm tracking-wide shadow-[0_0_24px_rgba(34,169,162,0.4)] transition-all duration-300 hover:scale-[1.03]"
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
