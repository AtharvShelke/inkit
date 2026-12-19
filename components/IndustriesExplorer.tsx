'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  GraduationCap, 
  Truck, 
  HeartPulse, 
  Plane, 
  Zap, 
  ArrowRight,
  LucideIcon
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MOTION } from '@/lib/motion';
import { MaskLines, InkButton } from '@/components/motion';
import { Eyebrow } from '@/components/brand';
import { caseStudiesData } from '@/data/case-studies';
import Image from 'next/image';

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
    challengeSolved: 'Eliminated manual regression testing on Campus Solutions images during peak enrollment windows.',
    architecturePillars: ['Oracle PeopleSoft CoE', 'PeopleSoft Test Framework (PTF)', 'Single Touch Payroll Phase 2'],
    kpi: { metric: '60,000+', label: 'Active Students Supported with Zero Outages' },
    icon: GraduationCap,
    color: '#00a397',
  },
  {
    id: 'manufacturing',
    name: 'Heavy Transport & Manufacturing',
    tagline: 'Unified parts logistics, warranty tracking, and workshop telemetry.',
    representativeClient: 'MaxiTRANS, Bapcor, Electrolux',
    challengeSolved: 'Synchronized nationwide service hubs with real-time parts inventory and tablet-based warranty dispatch.',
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
    challengeSolved: 'Automated skill-based dispatching and runtime preventative maintenance for critical hospital equipment.',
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
    challengeSolved: 'Accelerated hiring turnaround for licensed aircraft maintenance technicians from 3 weeks to 48 hours.',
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
    challengeSolved: 'Unifying multi-subsidiary procurement and asset maintenance under clean core S/4HANA architecture.',
    architecturePillars: ['SAP S/4HANA Asset Management', 'SAP BTP Integration Suite', 'SAP Signavio'],
    kpi: { metric: '30%', label: 'Total Cost of Ownership Reduction' },
    icon: Zap,
    color: '#d97706',
  },
];

export function IndustriesExplorer() {
  const [activeId, setActiveId] = useState<string>(INDUSTRIES[0].id);

  const current = INDUSTRIES.find((i) => i.id === activeId) || INDUSTRIES[0];
  const Icon = current.icon;
  const reducedMotion = useReducedMotion();
  const studySlugs: Record<string, string> = {
    'higher-ed': 'sunshine-coast-university-case-study',
    manufacturing: 'maxitrans-case-study',
    healthcare: 'mediclinic-case-study',
    aviation: 'transforming-emirati-airline',
    energy: 'abunayyan-group-case-study',
  };
  const study = caseStudiesData.find((item) => item.slug === studySlugs[current.id]);

  return (
    <section 
      id="industries"
      className="relative border-t border-slate-200 pt-8 sm:pt-10 max-w-7xl mx-auto"
      aria-label="Target Enterprise Industries"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="mb-2">
            <Eyebrow variant="light" icon={<Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Specialized industry domains
            </Eyebrow>
          </div>
          <MaskLines as="h2" className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900">
            Enterprise transformation across industries.
          </MaskLines>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-[62ch]">
            Each sector faces unique regulatory compliance, asset density, and uptime constraints. Select a domain to review specialized clean core architectures.
          </p>
        </div>

        <InkButton
          href="/services"
          variant="outline"
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-all shadow-xs shrink-0 cursor-pointer hover:border-[#22A9A2]/50 hover:bg-[#22A9A2]/10"
        >
          <span>Explore all services</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </InkButton>
      </div>

      {/* Accordion / Focus Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Industry Selector Tabs */}
        <div className="lg:col-span-4 flex flex-col gap-1.5">
          {INDUSTRIES.map((ind) => {
            const IndIcon = ind.icon;
            const isSelected = activeId === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveId(ind.id)}
                aria-pressed={isSelected}
                className={`w-full text-left p-4 rounded-sm border transition-all duration-200 flex items-center justify-between cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'bg-white border-[#22A9A2] text-slate-900 shadow-sm'
                    : 'bg-white/70 border-slate-200 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5 relative z-10">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-[#22A9A2] text-white font-bold' : 'bg-[#22A9A2]/10 text-[#00857b]'
                  }`}>
                    <IndIcon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className={`font-display text-xs sm:text-sm font-bold transition-colors ${
                      isSelected ? 'text-slate-900' : 'text-slate-800 group-hover:text-slate-900'
                    }`}>
                      {ind.name}
                    </h3>
                    <span className="text-xs text-slate-500 font-sans block">
                      Client: {ind.representativeClient.split(',')[0]}
                    </span>
                  </div>
                </div>

                <div className={`w-2 h-2 rounded-full relative z-10 transition-colors ${isSelected ? 'bg-[#22A9A2] ring-3 ring-[#22A9A2]/30' : 'bg-slate-300'}`} />
              </button>
            );
          })}
        </div>

        {/* Focused Industry Expanded Detail Panel */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={reducedMotion ? false : { opacity: 0.75, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0.75 }}
              transition={{ duration: reducedMotion ? 0 : MOTION.durations.base, ease: MOTION.easings.expressive }}
              className="h-full rounded-sm bg-white border border-slate-200 p-5 sm:p-8 flex flex-col justify-between space-y-4 relative overflow-hidden"
            >
              <div className="space-y-4 relative z-10">
                {study?.thumbnailImage && <div className="relative aspect-[16/7] overflow-hidden"><Image src={study.thumbnailImage} alt="" fill sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover" /></div>}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#22A9A2]/10 text-[#00857b] flex items-center justify-center border border-[#22A9A2]/25">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-sans text-[#00857b] font-semibold block">
                        Industry architecture profile
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                        {current.name}
                      </h3>
                    </div>
                  </div>

                  <span className="text-xs font-sans font-medium text-slate-600 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">
                    Client: {current.representativeClient}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-sans font-semibold tracking-wide text-slate-700">
                    Core challenge &amp; transformation
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-[62ch]">
                    {study?.challenge || current.challengeSolved}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-sans font-semibold tracking-wide text-slate-500 block">
                    Architectural stacks deployed
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {current.architecturePillars.map((pillar, i) => (
                      <span 
                        key={i} 
                        className="px-2.5 py-0.5 rounded-md bg-[#22A9A2]/10 border border-[#22A9A2]/20 text-xs font-sans text-[#00857b] font-medium"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative z-10">
                <div>
                  <span className="text-xs font-semibold text-[#08766e] block">Published client outcome</span>
                  <p className="text-sm text-slate-800 max-w-lg">{study?.outcomes?.[0] || study?.summary}</p>
                </div>

                <Link
                  href={study ? `/case-study/${study.slug}` : "/services"}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
                >
                  <span>{study ? "Read case study" : "Explore capabilities"}</span>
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
