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
import { motion, AnimatePresence } from 'motion/react';
import { LiquidRippleCanvas } from '@/components/LiquidRippleCanvas';
import { MOTION } from '@/lib/motion';
import { MaskLines, InkButton } from '@/components/motion';
import { Eyebrow } from '@/components/brand';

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

  return (
    <section 
      id="industries"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Target Enterprise Industries"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="mb-2">
            <Eyebrow variant="light" icon={<Building2 className="w-4 h-4 text-[#007f74]" />}>
              Specialized industry domains
            </Eyebrow>
          </div>
          <MaskLines as="h2" className="font-display text-h2 font-extrabold tracking-tight text-slate-900">
            Architected for Rigorous Sector Demands
          </MaskLines>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-[62ch]">
            Each sector faces unique regulatory compliance, asset density, and uptime constraints. Hover or tap to expand domain-specific architectures with liquid organic distortion.
          </p>
        </div>

        <InkButton
          href="/case-study"
          variant="outline"
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-black/[0.1] text-sm font-semibold text-slate-800 hover:text-black transition-all shadow-xs shrink-0 cursor-pointer hover:border-[#007f74]"
        >
          <span>View Verified Case Studies</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </InkButton>
      </div>

      {/* Accordion / Focus Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Industry Selector Tabs */}
        <div className="lg:col-span-4 flex flex-col gap-2.5">
          {INDUSTRIES.map((ind) => {
            const IndIcon = ind.icon;
            const isSelected = activeId === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveId(ind.id)}
                onMouseEnter={() => setActiveId(ind.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'bg-white border-[#007f74] shadow-[0_8px_24px_-6px_rgba(0,127,116,0.18)] ring-1 ring-[#007f74]/30'
                    : 'bg-white border-black/[0.08] hover:border-black/20'
                }`}
              >
                {/* Subtle liquid ripple layer on hover */}
                <LiquidRippleCanvas color={ind.color} />

                <div className="flex items-center gap-3 relative z-10">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-[#007f74] text-white shadow-xs' : 'bg-black/[0.05] text-slate-700'
                  }`}>
                    <IndIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className={`font-display text-h3 font-bold transition-colors ${
                      isSelected ? 'text-[#00756c]' : 'text-slate-800'
                    }`}>
                      {ind.name}
                    </h3>
                    <span className="text-xs text-slate-600 font-sans block">
                      Client: {ind.representativeClient.split(',')[0]}
                    </span>
                  </div>
                </div>

                <div className={`w-2 h-2 rounded-full relative z-10 transition-colors ${isSelected ? 'bg-[#007f74] ring-4 ring-[#007f74]/20' : 'bg-slate-300'}`} />
              </button>
            );
          })}
        </div>

        {/* Focused Industry Expanded Detail Panel with Organic Liquid Distortion */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.expressive }}
              className="h-full rounded-3xl bg-white border border-black/[0.08] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden"
            >
              {/* Liquid distortion canvas layer */}
              <LiquidRippleCanvas color={current.color} />

              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-800 flex items-center justify-center shadow-xs border border-teal-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-sans text-teal-700 font-semibold block">
                        Industry architecture profile
                      </span>
                      <h3 className="font-display text-h3 font-bold text-slate-900">
                        {current.name}
                      </h3>
                    </div>
                  </div>

                  <span className="text-xs font-sans font-medium text-slate-700 px-3 py-1 rounded-full bg-[#f5f4f0] border border-black/[0.05]">
                    Representative: {current.representativeClient}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-sans font-bold tracking-wide text-slate-800">
                    Core challenge &amp; transformation
                  </span>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-[62ch]">
                    {current.challengeSolved}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#f8f7f4] border border-black/[0.06] space-y-3">
                  <span className="text-xs font-sans font-bold tracking-wide text-slate-800 block">
                    Architectural stacks deployed
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {current.architecturePillars.map((pillar, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1.5 rounded-xl bg-white border border-black/[0.06] text-xs font-sans font-medium text-slate-800 shadow-2xs hover:border-[#007f74]/40 transition-colors"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#f0f9f8] border border-[#007f74]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                <div>
                  <span className="text-xs font-sans font-bold text-teal-700 block">
                    Quantified domain benchmark
                  </span>
                  <span className="text-2xl font-extrabold font-mono text-teal-800">
                    {current.kpi.metric}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-600 block mt-0.5">
                    {current.kpi.label}
                  </span>
                </div>

                <Link
                  href="/case-study"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#007f74] hover:bg-[#006b62] text-white text-sm font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
                >
                  <span>Read Sector Case Studies</span>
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
