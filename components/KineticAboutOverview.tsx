'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Globe2, 
  ArrowRight 
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';
import { Eyebrow } from '@/components/brand';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface KineticWord {
  text: string;
  highlight?: boolean;
}

const STATEMENT_WORDS: KineticWord[] = [
  { text: "Established" },
  { text: "in" },
  { text: "Melbourne," },
  { text: "INK", highlight: true },
  { text: "IT", highlight: true },
  { text: "Solutions", highlight: true },
  { text: "replaces" },
  { text: "corporate" },
  { text: "stiffness" },
  { text: "with" },
  { text: "authentic" },
  { text: "engineering." },
  { text: "Delivering" },
  { text: "Clean", highlight: true },
  { text: "Core", highlight: true },
  { text: "modernization,", highlight: false },
  { text: "enterprise", highlight: false },
  { text: "AI,", highlight: true },
  { text: "and", highlight: false },
  { text: "zero-debt", highlight: true },
  { text: "cloud", highlight: false },
  { text: "governance.", highlight: false },
];

export function KineticAboutOverview() {
  const containerRef = useRef<HTMLElement>(null);
  const wordsContainerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (getReducedMotion() || !wordsContainerRef.current) return;

    const words = wordsContainerRef.current.querySelectorAll<HTMLElement>('.kinetic-word');
    const highlights = wordsContainerRef.current.querySelectorAll<HTMLElement>('.kinetic-highlight');
    const progressLine = progressLineRef.current;

    // 1. Kinetic Typography Scrubbed Cascade
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
        end: 'bottom 45%',
        scrub: 0.7,
      },
    });

    // Animate vertical progress tracking line
    if (progressLine) {
      tl.fromTo(
        progressLine,
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, ease: 'none' },
        0
      );
    }

    // Kinetic words: physical lift, scale, and progressive illumination into pure white
    tl.fromTo(
      words,
      {
        opacity: 0.28,
        y: 12,
        scale: 0.96,
        color: 'rgba(255, 255, 255, 0.35)',
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        color: '#ffffff',
        stagger: {
          each: 0.035,
          from: 'start',
        },
        ease: 'power2.out',
      },
      0
    );

    // Highlighted key words ignite into luminous mint-teal (#2dd4bf)
    tl.to(
      highlights,
      {
        color: '#2dd4bf',
        stagger: {
          each: 0.04,
          from: 'start',
        },
        ease: 'power2.out',
      },
      0.05
    );

    // 2. Cascade in the 4 interactive pillars
    if (cardsRef.current) {
      const cards = cardsRef.current.children;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 36, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 82%',
          },
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      id="about"
      aria-label="Why Ink IT Solutions"
      className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden text-white"
    >
      {/* Subtle ambient spatial teal glow */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -left-20 top-1/3 w-80 h-80 rounded-full bg-[#22A9A2]/15 blur-3xl" 
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column: Kinetic statement and journey link */}
        <div className="lg:col-span-5 space-y-6">
          <Eyebrow variant="dark" icon={<Building2 className="w-3.5 h-3.5 text-teal-300" />}>
            Founded in Melbourne (2014)
          </Eyebrow>

          {/* Kinetic Statement Container with Scrub Indicator */}
          <div className="relative pl-5 sm:pl-6">
            {/* Kinetic Progress Tracking Line */}
            <div 
              aria-hidden="true"
              className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-white/10 rounded-full overflow-hidden"
            >
              <div 
                ref={progressLineRef} 
                className="w-full h-full bg-gradient-to-b from-[#22A9A2] to-teal-300 rounded-full origin-top will-change-transform" 
              />
            </div>

            <h2 
              ref={wordsContainerRef} 
              className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-tight leading-[1.25] text-white flex flex-wrap gap-x-2 gap-y-1.5 select-none"
            >
              {STATEMENT_WORDS.map((w, i) => (
                <span 
                  key={i} 
                  className={`kinetic-word inline-block will-change-[transform,opacity,color] transition-transform duration-150 hover:-translate-y-0.5 cursor-default ${
                    w.highlight ? 'kinetic-highlight font-black text-[#22A9A2]' : ''
                  }`}
                >
                  {w.text}
                </span>
              ))}
            </h2>
          </div>

          <div className="space-y-3 pt-1">
            <p className="text-xs sm:text-sm text-slate-300 font-medium tracking-wide flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              <strong className="text-white font-semibold">SAP Gold Partner</strong> · <strong className="text-white font-semibold">ISO 27001 certified</strong>
            </p>

            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-teal-200 transition-colors group cursor-pointer"
            >
              <span>Read our full journey from 2014 to 2026</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: 4 Interactive Pillars */}
        <div ref={cardsRef} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-[#0B1928]/85 backdrop-blur-xl border border-white/[0.08] hover:border-[#22A9A2]/40 hover:bg-[#0B1928] shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] transition-all space-y-2.5 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-teal-400/20 text-teal-300 flex items-center justify-center group-hover:scale-105 transition-all">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-teal-300 transition-colors">
              Clean Core Methodology
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Decoupling customizations to SAP BTP to safeguard upgrades and eliminate technical debt.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0B1928]/85 backdrop-blur-xl border border-white/[0.08] hover:border-[#38BDF8]/40 hover:bg-[#0B1928] shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] transition-all space-y-2.5 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/20 text-sky-300 flex items-center justify-center group-hover:scale-105 transition-all">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
              SAP Joule &amp; Enterprise AI
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Process-aware AI copilots grounded natively in business data with enterprise ISO governance.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0B1928]/85 backdrop-blur-xl border border-white/[0.08] hover:border-emerald-400/40 hover:bg-[#0B1928] shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] transition-all space-y-2.5 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center group-hover:scale-105 transition-all">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
              ISO/IEC 27001 Certified
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Rigorous ISMS protecting client intellectual property, data residency, and transactional integrity.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0B1928]/85 backdrop-blur-xl border border-white/[0.08] hover:border-[#22A9A2]/40 hover:bg-[#0B1928] shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] transition-all space-y-2.5 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-teal-400/20 text-teal-300 flex items-center justify-center group-hover:scale-105 transition-all">
              <Globe2 className="w-5 h-5" />
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-teal-300 transition-colors">
              Follow-The-Sun GDC
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Global delivery centers across Melbourne, Adelaide, USA, Middle East, and India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
