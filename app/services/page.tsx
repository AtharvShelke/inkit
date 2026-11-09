'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  servicesData, 
  serviceCategories 
} from '@/data/services';
import { 
  ArrowRight, 
  CheckCircle2, 
  Workflow, 
  Search,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LiquidRippleCanvas } from '@/components/LiquidRippleCanvas';
import { IndustriesExplorer } from '@/components/IndustriesExplorer';
import { ConsultationSection } from '@/components/ConsultationSection';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { MOTION } from '@/lib/motion';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const industries = [
    'all',
    'Manufacturing',
    'Healthcare',
    'Higher Education',
    'Retail & Commerce',
    'Financial Services',
    'Public Sector'
  ];

  const filteredServices = servicesData.filter((service) => {
    const matchesCategory =
      selectedCategory === 'all' || service.category === selectedCategory;
    const matchesIndustry =
      selectedIndustry === 'all' || service.targetIndustries.some(i => i.toLowerCase().includes(selectedIndustry.toLowerCase()));
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase())) ||
      service.integrationPillars.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesIndustry && matchesSearch;
  });

  return (
    <div className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#18181b]">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div>
          <Eyebrow icon={<Workflow className="w-3.5 h-3.5" />}>
            Complete capability portfolio · 45 enterprise offerings
          </Eyebrow>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
          Enterprise Services &amp; Cloud Transformation Matrix
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          From Greenfield SAP S/4HANA Clean Core migrations to embedded SAP Joule generative AI and specialized PeopleSoft HCM compliance, explore our end-to-end consulting practices.
        </p>
      </div>

      {/* Filter and Matrix Controls */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-black/[0.08] shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#007f74] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 bg-[#f8f7f4] hover:bg-black/[0.05]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search capabilities, pillars..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f8f7f4] border border-black/[0.1] text-slate-800 text-xs placeholder-slate-400 focus:outline-none focus:border-[#00a397] focus:ring-1 focus:ring-[#00a397] transition-all"
            />
          </div>
        </div>

        {/* Industry Sub-filter Row */}
        <div className="pt-3 border-t border-black/[0.05] flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-slate-600 font-bold flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-[#005a52]" />
            Target Sector:
          </span>
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                selectedIndustry === ind
                  ? 'bg-black text-white font-bold'
                  : 'bg-[#f5f4f0] text-slate-600 hover:text-slate-900'
              }`}
            >
              {ind === 'all' ? 'All Sectors' : ind}
            </button>
          ))}
          <span className="ml-auto text-xs font-mono text-slate-600">
            Showing {filteredServices.length} Capabilities
          </span>
        </div>
      </div>

      {/* Services Matrix Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredServices.map((service) => (
            <motion.div
              layout
              key={service.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="relative p-6 sm:p-7 rounded-2xl bg-white border border-black/[0.08] hover:border-[#00a397]/40 transition-all flex flex-col justify-between group shadow-2xs hover:shadow-xs overflow-hidden"
            >
              <LiquidRippleCanvas color="#00a397" />
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#005a52] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#007f74]/10 border border-[#007f74]/30">
                    {service.categoryLabel}
                  </span>
                  {service.featured && (
                    <span className="text-xs font-mono font-semibold text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      Featured
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#005a52] transition-colors">
                  {service.title}
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {service.description}
                </p>

                {/* Highlights */}
                <div className="pt-2 space-y-1.5 border-t border-black/[0.04]">
                  {service.highlights.slice(0, 2).map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#005a52] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Integration Pillars */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {service.integrationPillars.slice(0, 3).map((pillar, i) => (
                    <span key={i} className="text-xs font-mono text-slate-600 px-2 py-0.5 rounded bg-[#f5f4f0] border border-black/[0.04]">
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-black/[0.06] flex items-center justify-between relative z-10">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600">
                  <span>Impact:</span>
                  <span className="text-[#005a52] font-bold">
                    {service.businessImpact[0]?.metric}
                  </span>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-xs font-semibold text-[#005a52] group-hover:text-[#00857b] inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Explore Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Signature Industries Matrix */}
      <section className="relative pt-8">
        <IndustriesExplorer />
      </section>

      {/* Consultation Primary Action */}
      <ConsultationSection />
    </div>
  );
}
