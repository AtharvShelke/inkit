'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Building2,
  GraduationCap,
  Truck,
  HeartPulse,
  Plane,
  Zap,
  ArrowRight,
  LucideIcon,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { MOTION } from '@/lib/motion';
import { MaskLines, InkButton } from '@/components/motion';
import { Eyebrow } from '@/components/brand';
import { caseStudiesData } from '@/data/case-studies';

interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  representativeClient: string;
  challengeSolved: string;
  architecturePillars: string[];
  kpi: { metric: string; label: string };
  icon: LucideIcon;
  color: string;
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: 'higher-ed',
    name: 'Higher Education & Research',
    tagline: 'Student lifecycle management, campus solutions, and STP2 compliance.',
    representativeClient: 'Deakin University, UniSC',
    challengeSolved:
      'Eliminated manual regression testing on Campus Solutions images during peak enrollment windows.',
    architecturePillars: [
      'Oracle PeopleSoft CoE',
      'PeopleSoft Test Framework (PTF)',
      'Single Touch Payroll Phase 2',
    ],
    kpi: { metric: '60,000+', label: 'Active Students Supported with Zero Outages' },
    icon: GraduationCap,
    color: '#00a397',
  },
  {
    id: 'manufacturing',
    name: 'Heavy Transport & Manufacturing',
    tagline: 'Unified parts logistics, warranty tracking, and workshop telemetry.',
    representativeClient: 'MaxiTRANS, Bapcor, Electrolux',
    challengeSolved:
      'Synchronized nationwide service hubs with real-time parts inventory and tablet-based warranty dispatch.',
    architecturePillars: ['SAP S/4HANA Cloud', 'SAP Service Cloud', 'SAP Field Service Management'],
    kpi: { metric: '40%', label: 'Faster Workshop Service Turnaround' },
    icon: Truck,
    color: '#1976d2',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Hospital Networks',
    tagline: 'Mission-critical biomedical asset maintenance and clinical engineering.',
    representativeClient: 'Mediclinic Middle East',
    challengeSolved:
      'Automated skill-based dispatching and runtime preventative maintenance for critical hospital equipment.',
    architecturePillars: ['SAP Field Service Management', 'Barcoded Asset Tracking', 'ISO 27001 ISMS'],
    kpi: { metric: '99.98%', label: 'Biomedical Life-Support Equipment Uptime' },
    icon: HeartPulse,
    color: '#41704c',
  },
  {
    id: 'aviation',
    name: 'Aviation, Aerospace & Travel',
    tagline: 'Rapid line-station technical recruitment and regulatory credentialing.',
    representativeClient: 'Major Regional Airlines & Ground Handlers',
    challengeSolved:
      'Accelerated hiring turnaround for licensed aircraft maintenance technicians from 3 weeks to 48 hours.',
    architecturePillars: ['ChatINK 2-Way SMS', 'SAP SuccessFactors Recruiting', 'BTP Event Mesh'],
    kpi: { metric: '75%', label: 'Reduction in Candidate Drop-Off Rate' },
    icon: Plane,
    color: '#00857b',
  },
  {
    id: 'energy',
    name: 'Utilities, Water & Infrastructure',
    tagline: 'Massive capital project logistics and enterprise asset lifecycle management.',
    representativeClient: 'Abunayyan Group, Alfanar',
    challengeSolved:
      'Unifying multi-subsidiary procurement and asset maintenance under clean core S/4HANA architecture.',
    architecturePillars: [
      'SAP S/4HANA Asset Management',
      'SAP BTP Integration Suite',
      'SAP Signavio',
    ],
    kpi: { metric: '30%', label: 'Total Cost of Ownership Reduction' },
    icon: Zap,
    color: '#d97706',
  },
];

const STUDY_SLUGS: Record<string, string> = {
  'higher-ed': 'sunshine-coast-university-case-study',
  manufacturing: 'maxitrans-case-study',
  healthcare: 'mediclinic-case-study',
  aviation: 'transforming-emirati-airline',
  energy: 'abunayyan-group-case-study',
};

export function IndustriesExplorer() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isDesktop, setIsDesktop] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const overallScale = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop) return;
    const nextIdx = Math.min(
      INDUSTRIES.length - 1,
      Math.max(0, Math.floor(latest * INDUSTRIES.length))
    );
    if (nextIdx !== activeIndex) {
      setDirection(nextIdx >= activeIndex ? 1 : -1);
      setActiveIndex(nextIdx);
    }
  });

  const current = INDUSTRIES[activeIndex] || INDUSTRIES[0];
  const Icon = current.icon;
  const study = caseStudiesData.find((item) => item.slug === STUDY_SLUGS[current.id]);

  const selectIndustry = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);

    if (isDesktop && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const scrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetRatio = (idx + 0.5) / INDUSTRIES.length;
        const targetTop = window.scrollY + rect.top + targetRatio * scrollable;
        window.scrollTo({ top: targetTop, behavior: reducedMotion ? 'instant' : 'smooth' });
      }
    }
  };

  return (
    <div
      ref={trackRef}
      className={`exec-industries-scroll${isDesktop ? ' is-pinned' : ''}`}
      aria-label="Target Enterprise Industries"
    >
      <div className="exec-industries-sticky">
        <div className="relative border-t border-slate-200 pt-6 sm:pt-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <div className="mb-1.5">
                <Eyebrow variant="light" icon={<Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
                  Specialized industry domains · Scroll to explore
                </Eyebrow>
              </div>
              <MaskLines
                as="h2"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900"
              >
                Enterprise transformation across industries.
              </MaskLines>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="font-mono text-xs font-semibold text-[#08766e]" data-numeric="true">
                {String(activeIndex + 1).padStart(2, '0')} / {String(INDUSTRIES.length).padStart(2, '0')}
              </span>
              <InkButton
                href="/services"
                variant="outline"
                className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-all shadow-xs shrink-0 cursor-pointer hover:border-[#22A9A2]/50 hover:bg-[#22A9A2]/10"
              >
                <span>Explore all services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </InkButton>
            </div>
          </div>

          {/* Continuous scroll progress hairline */}
          <div className="h-[2px] w-full bg-slate-200/80 mb-5 overflow-hidden rounded-full" aria-hidden="true">
            {isDesktop ? (
              <motion.div
                className="h-full bg-[#22A9A2] origin-left"
                style={{ scaleX: overallScale }}
              />
            ) : (
              <motion.div
                className="h-full bg-[#22A9A2] origin-left"
                animate={{ scaleX: (activeIndex + 1) / INDUSTRIES.length }}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </div>

          {/* Split Showcase Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Industry Selector Rail */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {INDUSTRIES.map((ind, idx) => {
                const IndIcon = ind.icon;
                const isSelected = activeIndex === idx;
                const isPast = idx < activeIndex;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => selectIndustry(idx)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-lg border transition-all duration-200 flex items-center justify-between cursor-pointer relative overflow-hidden group ${
                      isSelected
                        ? 'bg-slate-950 border-slate-950 text-white shadow-lg shadow-slate-950/15'
                        : isPast
                        ? 'bg-white border-[#22A9A2]/35 text-slate-900 hover:border-[#22A9A2]'
                        : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="industry-active-rail"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#22A9A2]"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex items-center gap-3 relative z-10 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#22A9A2] text-slate-950 font-bold'
                            : 'bg-[#22A9A2]/10 text-[#00857b]'
                        }`}
                      >
                        <IndIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className={`font-display text-xs sm:text-sm font-bold truncate transition-colors ${
                            isSelected ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {ind.name}
                        </h3>
                        <span
                          className={`text-xs font-sans block truncate ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {ind.representativeClient.split(',')[0]}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-[11px] font-semibold relative z-10 shrink-0 ${
                        isSelected ? 'text-[#65dcd0]' : 'text-slate-400'
                      }`}
                      data-numeric="true"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Focused Industry Architectural Showcase Panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  initial={reducedMotion ? false : { opacity: 0, y: direction * 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: direction * -14 }}
                  transition={{
                    duration: reducedMotion ? 0 : MOTION.durations.base,
                    ease: MOTION.easings.expressive,
                  }}
                  className="h-full rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  {/* Visual header with overlaid KPI badge */}
                  <div className="relative aspect-[16/6.4] overflow-hidden bg-slate-950">
                    {study?.thumbnailImage && (
                      <motion.div
                        key={`img-${current.id}`}
                        initial={
                          reducedMotion
                            ? false
                            : { scale: 1.09, clipPath: 'inset(0% 0% 100% 0%)' }
                        }
                        animate={{ scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                        transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={study.thumbnailImage}
                          alt={current.name}
                          fill
                          sizes="(max-width: 1023px) 100vw, 55vw"
                          className="object-cover"
                        />
                      </motion.div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />

                    <div className="absolute left-5 right-5 bottom-4 flex flex-wrap items-end justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#22A9A2] text-slate-950 flex items-center justify-center shrink-0">
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#65dcd0] block">
                            Industry profile · {String(activeIndex + 1).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-tight">
                            {current.name}
                          </h3>
                        </div>
                      </div>

                      <div className="bg-slate-950/75 backdrop-blur-md border border-white/15 rounded-lg px-3.5 py-2 text-right">
                        <strong className="font-display text-xl sm:text-2xl font-bold text-[#65dcd0] leading-none block" data-numeric="true">
                          {current.kpi.metric}
                        </strong>
                        <span className="text-[11px] text-slate-200 block mt-0.5 max-w-[190px] leading-tight">
                          {current.kpi.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Detail body */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 flex-1">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                        <span className="text-xs font-semibold text-slate-800">
                          Core challenge &amp; clean-core transformation
                        </span>
                        <span className="text-xs font-medium text-slate-600 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">
                          {current.representativeClient}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed max-w-[66ch]">
                        {study?.challenge || current.challengeSolved}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {current.architecturePillars.map((pillar, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md bg-[#22A9A2]/10 border border-[#22A9A2]/25 text-xs font-medium text-[#066962]"
                          >
                            {pillar}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#08766e] block">
                          Published client outcome
                        </span>
                        <p className="text-sm text-slate-900 font-medium line-clamp-1">
                          {study?.outcomes?.[0] || study?.summary}
                        </p>
                      </div>

                      <Link
                        href={study ? `/case-study/${study.slug}` : '/services'}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-slate-950 hover:bg-[#08766e] text-white text-xs font-semibold tracking-wide transition-colors shrink-0 cursor-pointer"
                      >
                        <span>{study ? 'Read case study' : 'Explore capabilities'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
