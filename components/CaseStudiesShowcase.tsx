'use client';

import React, { useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  BarChart3, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { caseStudiesData, CaseStudyItem } from '@/data/case-studies';
import { registerGsapPlugins } from '@/lib/motion';
import { MaskLines, InkButton } from '@/components/motion';
import { Eyebrow } from '@/components/brand';

registerGsapPlugins();

export function CaseStudiesShowcase() {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  // 3 featured case studies
  const featuredStudies: CaseStudyItem[] = caseStudiesData.filter((c) => c.featured).slice(0, 3);

  // T7: Depth Parallax Stack (-8 / 0 / +12) + Velocity Skew (<= 2 deg via quickSetter)
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const container = containerRef.current;
    const cardsEl = cardsContainerRef.current;
    if (!container || !cardsEl) return;

    const ctx = gsap.context(() => {
      const cards = cardsEl.querySelectorAll('.case-editorial-card');
      const bgLayers = cardsEl.querySelectorAll('.layer-bg');
      const fgLayers = cardsEl.querySelectorAll('.layer-fg');

      // T7 Skew Setter clamped to <= 2 degrees
      const setSkew = gsap.quickSetter(cards, 'skewY', 'deg');
      const clampSkew = gsap.utils.clamp(-2, 2);

      // Depth Parallax Layers
      gsap.to(bgLayers, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(fgLayers, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Velocity Skew Tracker
      ScrollTrigger.create({
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const skewVal = clampSkew(velocity / -600);
          setSkew(skewVal);
          gsap.to(cards, {
            skewY: 0,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  if (caseStudiesData.length === 0) return null;

  // T6: Shared-Element Route Transition via View Transitions API
  const handleCardClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    const targetUrl = `/case-study/${slug}`;

    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      document.startViewTransition(() => {
        router.push(targetUrl);
      });
    } else {
      router.push(targetUrl);
    }
  };

  return (
    <section 
      ref={containerRef}
      id="case-studies"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none"
      aria-label="Featured Client Case Studies"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="space-y-2">
          <Eyebrow variant="dark" icon={<BarChart3 className="w-3.5 h-3.5 text-teal-300" />}>
            Verified enterprise dossiers
          </Eyebrow>
          <MaskLines as="h2" className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F4F7FA] text-balance">
            Proven Transformation Dossiers
          </MaskLines>
          <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-[62ch]">
            Real implementations delivered for leading universities, healthcare networks, and industrial manufacturers with velocity-reactive depth planes.
          </p>
        </div>

        <InkButton
          href="/case-study"
          variant="outline"
          className="group px-5 py-2.5 text-sm font-semibold tracking-wide shrink-0"
        >
          <span>View case studies</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </InkButton>
      </div>

      {/* 3 Featured Large Editorial Cards */}
      <div ref={cardsContainerRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {featuredStudies.map((study, idx) => (
          <div
            key={study.slug}
            data-cursor="View"
            onClick={(e) => handleCardClick(e, study.slug)}
            className="case-editorial-card card-hover group relative rounded-3xl bg-[#0B1928]/85 backdrop-blur-xl border border-white/[0.08] hover:border-[#22A9A2]/40 p-7 sm:p-8 flex flex-col justify-between shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6)] hover:shadow-[0_16px_48px_-10px_rgba(0,0,0,0.7),0_0_24px_rgba(34,169,162,0.15)] cursor-pointer will-change-transform overflow-hidden text-white transition-all duration-300"
          >
            {/* Top rim highlight */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
            />

            {/* T7 Background Layer: Ambient Glow & Sector Aura */}
            <div 
              aria-hidden="true"
              className="layer-bg absolute -top-12 -right-12 w-44 h-44 rounded-full bg-gradient-to-br from-[#22A9A2]/20 via-transparent to-transparent pointer-events-none will-change-transform"
            />

            {/* Main Editorial Body (Layer 2: Base) */}
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-500/15 border border-teal-500/25 text-teal-300">
                    {study.industry}
                  </span>
                  <span className="text-xs font-semibold text-slate-300 font-sans">
                    {study.client}
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-400 font-semibold">
                  CASE 0{idx + 1}
                </span>
              </div>

              <h3 
                style={{ viewTransitionName: `study-title-${study.slug}` }}
                className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-teal-200 transition-colors leading-snug"
              >
                {study.title}
              </h3>

              <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                {study.summary}
              </p>
            </div>

            {/* T7 Foreground Layer: Quantified Outcome Metrics & Action (Layer 3: +12 yPercent) */}
            <div className="layer-fg relative z-10 mt-8 pt-6 border-t border-white/10 space-y-5 will-change-transform">
              <div className="grid grid-cols-2 gap-3">
                {study.results.slice(0, 2).map((res, rIdx) => (
                  <div key={rIdx} className="space-y-0.5">
                    <span className="font-display text-xl sm:text-2xl font-extrabold text-[#22A9A2] block">
                      {res.metric}
                    </span>
                    <span className="font-sans text-[12px] text-slate-300 leading-tight block">
                      {res.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Trigger */}
              <div className="flex items-center justify-between text-xs font-bold text-teal-300 group-hover:text-teal-100 pt-2">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Read Full Architecture Blueprint
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
