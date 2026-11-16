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
      <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#18181b]">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Eyebrow icon={<BarChart3 className="w-3.5 h-3.5" />}>Client stories</Eyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">Case studies</h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Public case studies are not currently available. Contact INK IT Solutions to discuss its services and experience.
          </p>
        </div>
        <ConsultationSection />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#18181b]">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div>
          <Eyebrow icon={<BarChart3 className="w-3.5 h-3.5" />}>
            Client stories
          </Eyebrow>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
          Enterprise Transformation Case Studies
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Explore how INK IT Solutions delivers de-risked SAP S/4HANA migrations, field service optimizations, PeopleSoft HCM compliance, and automated conversational hiring across the globe.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-3.5 rounded-2xl bg-white border border-black/[0.08] shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {industries.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setSelectedIndustry(ind.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                selectedIndustry === ind.id
                  ? 'bg-[#007f74] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 bg-[#f8f7f4] hover:bg-black/[0.04]'
              }`}
            >
              {ind.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search client, technology..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f8f7f4] border border-black/[0.1] text-slate-800 text-xs placeholder-slate-400 focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
          />
        </div>
      </div>

      {/* Case Studies Dossier Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredStudies.map((study) => (
            <motion.div
              layout
              key={study.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="relative p-7 rounded-2xl bg-white border border-black/[0.08] hover:border-[#00a397]/40 transition-all flex flex-col justify-between group shadow-2xs hover:shadow-xs overflow-hidden"
            >
              <LiquidRippleCanvas color="#00a397" />
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#005a52] font-semibold px-2 py-0.5 rounded bg-[#007f74]/10 border border-[#007f74]/30">
                    {study.industry}
                  </span>
                  <span className="text-xs font-mono text-slate-600">
                    {study.location}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block font-mono">
                    {study.client}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-[#005a52] transition-colors mt-1">
                    {study.title}
                  </h2>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {study.summary}
                </p>

                {/* Quantified Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#f8f7f4] border border-black/[0.06]">
                  {study.results.map((r, i) => (
                    <div key={i} className="text-center">
                      <span className="text-base sm:text-lg font-bold font-mono text-[#005a52] block">
                        {r.metric}
                      </span>
                      <span className="text-xs sm:text-xs text-slate-600 block leading-tight mt-0.5">
                        {r.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-black/[0.06] flex items-center justify-between relative z-10">
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.slice(0, 2).map((t, i) => (
                    <span key={i} className="text-xs font-mono text-slate-600 px-2 py-0.5 rounded bg-[#f5f4f0] border border-black/[0.04]">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/case-study/${study.slug}`}
                  className="text-xs font-semibold text-[#005a52] group-hover:text-[#00857b] inline-flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <ConsultationSection />
    </div>
  );
}
