'use client';

import { useState } from 'react';
import Link from 'next/link';
import { caseStudiesData } from '@/data/case-studies';
import { 
  BarChart3, 
  ArrowRight, 
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LiquidRippleCanvas } from '@/components/LiquidRippleCanvas';
import { ConsultationSection } from '@/components/ConsultationSection';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { AtmosphericBackground } from '@/components/brand';
import { MOTION } from '@/lib/motion';

export default function CaseStudiesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const industries = [
    { id: 'all', label: 'All Sectors' },
    { id: 'Higher Education', label: 'Higher Education' },
    { id: 'Heavy Commercial Transport & Manufacturing', label: 'Transport & Manufacturing' },
    { id: 'Healthcare & Private Hospitals', label: 'Healthcare' },
    { id: 'Facilities Management & Oil & Gas Logistics', label: 'Facilities & Logistics' },
    { id: 'Aviation & Aerospace', label: 'Aviation' },
    { id: 'Water, Power & Heavy Industrial Infrastructure', label: 'Energy & Infrastructure' },
  ];

  const filteredStudies = caseStudiesData.filter((study) => {
    const matchesIndustry =
      selectedIndustry === 'all' || study.industry.toLowerCase().includes(selectedIndustry.toLowerCase());
    const matchesSearch =
      study.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesIndustry && matchesSearch;
  });

  if (caseStudiesData.length === 0) {
    return (
      <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#F4F7FA]">
        <AtmosphericBackground variant="subtle" />
        <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
          <Eyebrow variant="dark" icon={<BarChart3 className="w-3.5 h-3.5 text-[#22A9A2]" />}>Client stories</Eyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">Case studies</h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Public case studies are not currently available. Contact INK IT Solutions to discuss its services and experience.
          </p>
        </div>
        <div className="relative z-10">
          <ConsultationSection />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
        <div>
          <Eyebrow variant="dark" icon={<BarChart3 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            Client stories
          </Eyebrow>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
          Enterprise Transformation Case Studies
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Explore how INK IT Solutions delivers de-risked SAP S/4HANA migrations, field service optimizations, PeopleSoft HCM compliance, and automated conversational hiring across the globe.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 p-3.5 rounded-2xl bg-black/70 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {industries.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setSelectedIndustry(ind.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                selectedIndustry === ind.id
                  ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-[0_0_15px_rgba(34,169,162,0.35)]'
                  : 'text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/5'
              }`}
            >
              {ind.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search client, technology..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/60 border border-white/10 text-[#F4F7FA] text-xs placeholder-slate-500 focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
          />
        </div>
      </div>

      {/* Case Studies Dossier Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        <AnimatePresence>
          {filteredStudies.map((study) => (
            <motion.div
              layout
              key={study.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="relative p-7 rounded-2xl bg-black/65 border border-white/10 hover:border-[#22A9A2]/50 backdrop-blur-xl transition-all flex flex-col justify-between group shadow-[0_15px_35px_rgba(0,0,0,0.7)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              <LiquidRippleCanvas color="#22A9A2" />
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#65DCD0] font-semibold px-2 py-0.5 rounded bg-[#22A9A2]/10 border border-[#22A9A2]/30">
                    {study.industry}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {study.location}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold text-[#65DCD0] uppercase tracking-wider block font-mono">
                    {study.client}
                  </span>
                  <h2 className="text-xl font-bold text-[#F4F7FA] group-hover:text-[#65DCD0] transition-colors mt-1">
                    {study.title}
                  </h2>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {study.summary}
                </p>

                {/* Quantified Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-black/60 border border-white/10 shadow-lg">
                  {study.results.map((r, i) => (
                    <div key={i} className="text-center">
                      <span className="text-base sm:text-lg font-bold font-mono text-[#65DCD0] block">
                        {r.metric}
                      </span>
                      <span className="text-xs text-slate-300 block leading-tight mt-0.5">
                        {r.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-white/8 flex items-center justify-between relative z-10">
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.slice(0, 2).map((t, i) => (
                    <span key={i} className="text-xs font-mono text-slate-400 px-2 py-0.5 rounded bg-white/[0.04] border border-white/8">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/case-study/${study.slug}`}
                  className="text-xs font-semibold text-[#22A9A2] group-hover:text-[#65DCD0] inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="relative z-10">
        <ConsultationSection />
      </div>
    </div>
  );
}
