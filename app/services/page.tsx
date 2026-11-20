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
import { AtmosphericBackground } from '@/components/brand';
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
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
        <div>
          <Eyebrow variant="dark" icon={<Workflow className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            SAP and enterprise technology services
          </Eyebrow>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
          Services
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Explore INK IT Solutions’ SAP and enterprise technology services.
        </p>
      </div>

      {/* Filter and Matrix Controls */}
      <div className="relative z-10 p-4 sm:p-5 rounded-2xl bg-black/70 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-[0_0_15px_rgba(34,169,162,0.35)]'
                    : 'text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search capabilities, pillars..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/60 border border-white/10 text-[#F4F7FA] text-xs placeholder-slate-500 focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
            />
          </div>
        </div>

        {/* Industry Sub-filter Row */}
        <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-slate-300 font-bold flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-[#22A9A2]" />
            Target Sector:
          </span>
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
                selectedIndustry === ind
                  ? 'bg-[#22A9A2]/20 text-[#65DCD0] border-[#22A9A2]/40 font-bold'
                  : 'bg-white/[0.04] text-slate-400 hover:text-slate-200 border-white/5'
              }`}
            >
              {ind === 'all' ? 'All Sectors' : ind}
            </button>
          ))}
          <span className="ml-auto text-xs font-mono text-slate-400">
            Showing {filteredServices.length} Capabilities
          </span>
        </div>
      </div>

      {/* Services Matrix Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        <AnimatePresence>
          {filteredServices.map((service) => (
            <motion.div
              layout
              key={service.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="relative p-6 sm:p-7 rounded-2xl bg-black/65 border border-white/10 hover:border-[#22A9A2]/50 backdrop-blur-xl transition-all flex flex-col justify-between group shadow-[0_15px_35px_rgba(0,0,0,0.7)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              <LiquidRippleCanvas color="#22A9A2" />
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#65DCD0] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#22A9A2]/10 border border-[#22A9A2]/30">
                    {service.categoryLabel}
                  </span>
                  {service.featured && (
                    <span className="text-xs font-mono font-semibold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                      Featured
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-[#F4F7FA] group-hover:text-[#65DCD0] transition-colors">
                  {service.title}
                </h2>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {service.description}
                </p>

                {/* Highlights */}
                <div className="pt-2 space-y-1.5 border-t border-white/[0.08]">
                  {service.highlights.slice(0, 2).map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Integration Pillars */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {service.integrationPillars.slice(0, 3).map((pillar, i) => (
                    <span key={i} className="text-xs font-mono text-slate-400 px-2 py-0.5 rounded bg-white/[0.04] border border-white/8">
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-white/[0.08] flex items-center justify-between relative z-10">
                <div className="text-xs font-sans text-slate-400">Service details</div>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-xs font-semibold text-[#22A9A2] group-hover:text-[#65DCD0] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Explore Blueprint</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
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
