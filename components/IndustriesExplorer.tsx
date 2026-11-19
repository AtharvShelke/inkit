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
            <Eyebrow variant="dark" icon={<Building2 className="w-4 h-4 text-[#22A9A2]" />}>
              Specialized industry domains
            </Eyebrow>
          </div>
          <MaskLines as="h2" className="font-display text-h2 font-extrabold tracking-tight text-[#F4F7FA]">
            Architected for Rigorous Sector Demands
          </MaskLines>
          <p className="text-sm sm:text-base text-slate-300 mt-1 max-w-[62ch]">
            Each sector faces unique regulatory compliance, asset density, and uptime constraints. Hover or tap to expand domain-specific architectures with liquid organic distortion.
          </p>
        </div>

        <InkButton
          href="/services"
          variant="outline"
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/12 text-sm font-semibold text-slate-200 hover:text-white transition-all shadow-xs shrink-0 cursor-pointer hover:border-[#22A9A2]/50 hover:bg-[#22A9A2]/10"
        >
          <span>Explore our services</span>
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
                    ? 'bg-[#102432] border-[#22A9A2]/60 shadow-[0_0_25px_rgba(34,169,162,0.18)] ring-1 ring-[#22A9A2]/40'
                    : 'bg-[#0B1928]/80 border-white/[0.08] hover:border-[#22A9A2]/30 hover:bg-[#0B1928]'
                }`}
              >
                {/* Subtle liquid ripple layer on hover */}
                <LiquidRippleCanvas color={ind.color} />

                <div className="flex items-center gap-3 relative z-10">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-xs' : 'bg-white/[0.06] text-[#65DCD0]'
                  }`}>
                    <IndIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className={`font-display text-h3 font-bold transition-colors ${
                      isSelected ? 'text-[#F4F7FA]' : 'text-slate-200 group-hover:text-white'
                    }`}>
                      {ind.name}
                    </h3>
                    <span className="text-xs text-slate-400 font-sans block">
                      Client: {ind.representativeClient.split(',')[0]}
                    </span>
                  </div>
                </div>

                <div className={`w-2 h-2 rounded-full relative z-10 transition-colors ${isSelected ? 'bg-[#22A9A2] ring-4 ring-[#22A9A2]/25' : 'bg-slate-700'}`} />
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
              className="h-full rounded-3xl bg-[#0B1928]/90 border border-[#94becd]/15 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden"
            >
              {/* Liquid distortion canvas layer */}
              <LiquidRippleCanvas color={current.color} />

              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#22A9A2]/15 text-[#65DCD0] flex items-center justify-center shadow-xs border border-[#22A9A2]/30">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-sans text-[#65DCD0] font-semibold block">
                        Industry architecture profile
                      </span>
                      <h3 className="font-display text-h3 font-bold text-[#F4F7FA]">
                        {current.name}
                      </h3>
                    </div>
                  </div>

                  <span className="text-xs font-sans font-medium text-slate-300 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.08]">
                    Representative: {current.representativeClient}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-sans font-bold tracking-wide text-slate-200">
                    Core challenge &amp; transformation
                  </span>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[62ch]">
                    {current.challengeSolved}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#050B17]/60 border border-white/[0.08] space-y-3">
                  <span className="text-xs font-sans font-bold tracking-wide text-slate-300 block">
                    Architectural stacks deployed
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {current.architecturePillars.map((pillar, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1.5 rounded-xl bg-[#142D38]/80 border border-[#22A9A2]/20 text-xs font-sans font-medium text-[#65DCD0] shadow-2xs hover:border-[#22A9A2]/50 transition-colors"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#142D38]/60 border border-[#22A9A2]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                <div>
                  <span className="text-xs font-sans font-bold text-[#65DCD0] block">
                    Quantified domain benchmark
                  </span>
                  <span className="text-2xl font-extrabold font-mono text-[#F4F7FA]">
                    {current.kpi.metric}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300 block mt-0.5">
                    {current.kpi.label}
                  </span>
                </div>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-sm font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(34,169,162,0.3)] cursor-pointer"
                >
                  <span>Explore our services</span>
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
