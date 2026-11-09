'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  BarChart3, 
  ArrowRight,
  TrendingUp,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { caseStudiesData, CaseStudyItem } from '@/data/case-studies';
import { MOTION, getReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function CaseStudiesShowcase() {
  const featured = caseStudiesData.filter((c) => c.featured).slice(0, 4);
  const [activeStudy, setActiveStudy] = useState<CaseStudyItem>(featured[0] || caseStudiesData[0]);

  const containerRef = useRef<HTMLElement>(null);
  const cardsRailRef = useRef<HTMLDivElement>(null);

  // Velocity-based dynamic scroll skew
  useGSAP(() => {
    if (getReducedMotion() || !cardsRailRef.current) return;

    const cards = cardsRailRef.current.querySelectorAll('.case-card');
    const setSkew = gsap.quickSetter(cards, 'skewY', 'deg');
    const clampSkew = gsap.utils.clamp(-4, 4);

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const skew = clampSkew(self.getVelocity() / -400);
        setSkew(skew);
        gsap.to(cards, {
          skewY: 0,
          duration: 0.8,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      },
    });
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      id="proof"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Verified Client Case Studies"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-[#00a397]" />
            <span className="text-[11px] font-mono tracking-widest text-[#00a397] uppercase font-bold">
              Quantified Enterprise Outcomes
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18181b]">
            Proven Transformation Dossiers
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-xl">
            Real implementations delivered for leading higher education universities, healthcare networks, and industrial manufacturers with velocity-reactive planes.
          </p>
        </div>

        <Link
          href="/case-study"
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-black/[0.1] text-xs font-semibold text-slate-800 hover:text-black transition-all shadow-xs shrink-0 cursor-pointer hover:border-[#00a397]/40"
        >
          <span>View All 10 Case Studies</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Interactive Dossier Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Dossier Switcher with Scroll-Velocity Skew */}
        <div ref={cardsRailRef} className="lg:col-span-5 space-y-3">
          {featured.map((study) => {
            const isSelected = activeStudy.slug === study.slug;
            return (
              <button
                key={study.slug}
                onClick={() => setActiveStudy(study)}
                onFocus={() => setActiveStudy(study)}
                className={`case-card w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer will-change-transform ${
                  isSelected
                    ? 'bg-white border-[#00a397] shadow-[0_8px_24px_-6px_rgba(0,163,151,0.18)] ring-1 ring-[#00a397]/30'
                    : 'bg-white/60 border-black/[0.06] hover:bg-white hover:border-black/15'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                    isSelected ? 'bg-[#00a397]/10 text-[#00a397]' : 'bg-black/[0.04] text-slate-500'
                  }`}>
                    {study.industry}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {study.location}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                    {study.client}
                  </span>
                  <div className={`w-2 h-2 rounded-full transition-colors ${isSelected ? 'bg-[#00a397] ring-4 ring-[#00a397]/20' : 'bg-slate-300'}`} />
                </div>

                <h3 className={`text-sm sm:text-base font-bold mt-0.5 transition-colors ${
                  isSelected ? 'text-[#00a397]' : 'text-slate-900'
                }`}>
                  {study.title}
                </h3>

                <div className="flex items-center gap-2 mt-2 pt-2 border-t border-black/[0.04] text-[11px] font-mono">
                  <TrendingUp className="w-3.5 h-3.5 text-[#00a397]" />
                  <span className="text-slate-500">Key Outcome:</span>
                  <span className="font-bold text-[#00a397]">
                    {study.results[0]?.metric} {study.results[0]?.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Dossier Detail Inspector with Motion AnimatePresence */}
        <div className="lg:col-span-7 lg:sticky lg:top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStudy.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                <div>
                  <span className="text-[10px] font-mono text-[#00a397] font-bold uppercase tracking-wider block">
                    Enterprise Client Case Dossier
                  </span>
                  <span className="text-xl font-bold text-slate-900">
                    {activeStudy.client}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-[#f8f7f4] border border-black/[0.06] text-slate-700 font-semibold">
                  {activeStudy.duration}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900">
                  {activeStudy.tagline}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeStudy.summary}
                </p>
              </div>

              {/* Problem vs Solution Split */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#faf9f6] border border-black/[0.05] space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-rose-700 font-bold block">
                    Operational Challenge
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {activeStudy.challenge}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#f0f9f8] border border-[#00a397]/25 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#00a397] font-bold block">
                    Architectural Solution
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeStudy.solution}
                  </p>
                </div>
              </div>

              {/* Quantified Metrics Grid */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block">
                  Quantified Performance Metrics
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {activeStudy.results.map((r, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-white border border-black/[0.06] text-center shadow-2xs">
                      <span className="text-xl font-extrabold font-mono text-[#00a397] block">
                        {r.metric}
                      </span>
                      <span className="text-[10px] text-slate-600 block mt-0.5 leading-snug font-medium">
                        {r.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                <span className="text-xs text-slate-500 font-medium mr-1 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-[#00a397]" />
                  Stack:
                </span>
                {activeStudy.technologies.map((t, i) => (
                  <span key={i} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#f5f4f0] border border-black/[0.04] text-slate-700 shadow-2xs">
                    {t}
                  </span>
                ))}
              </div>

              {/* Deep Dive Action Link */}
              <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">
                  Verified client outcome
                </span>
                <Link
                  href={`/case-study/${activeStudy.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a397] hover:bg-[#00857b] text-white text-xs font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
