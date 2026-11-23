'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  servicesData, 
  serviceCategories,
  ServiceItem
} from '@/data/services';
import { 
  ArrowRight, 
  CheckCircle2, 
  Workflow, 
  Search,
  ChevronDown,
  LayoutGrid,
  Columns2,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  X,
  Building2,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { IndustriesExplorer } from '@/components/IndustriesExplorer';
import { ConsultationSection } from '@/components/ConsultationSection';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { AtmosphericBackground } from '@/components/brand';
import { MOTION } from '@/lib/motion';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'console'>('grid');
  const [activeServiceSlug, setActiveServiceSlug] = useState<string>(servicesData[0]?.slug || '');

  const industries = [
    { id: 'all', label: 'All Industries' },
    { id: 'Manufacturing', label: 'Manufacturing' },
    { id: 'Healthcare', label: 'Healthcare' },
    { id: 'Higher Education', label: 'Higher Education' },
    { id: 'Retail & Commerce', label: 'Retail & Commerce' },
    { id: 'Financial Services', label: 'Financial Services' },
    { id: 'Public Sector', label: 'Public Sector' }
  ];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: servicesData.length };
    servicesData.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    return servicesData.filter((service) => {
      const matchesCategory =
        selectedCategory === 'all' || service.category === selectedCategory;
      const matchesIndustry =
        selectedIndustry === 'all' || service.targetIndustries.some(i => i.toLowerCase().includes(selectedIndustry.toLowerCase()));
      const matchesSearch =
        searchQuery === '' ||
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase())) ||
        service.integrationPillars.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesIndustry && matchesSearch;
    });
  }, [selectedCategory, selectedIndustry, searchQuery]);

  const activeService = useMemo(() => {
    return (
      filteredServices.find((s) => s.slug === activeServiceSlug) ||
      filteredServices[0] ||
      servicesData[0]
    );
  }, [filteredServices, activeServiceSlug]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedIndustry('all');
    setSearchQuery('');
  };

  const isFiltered = selectedCategory !== 'all' || selectedIndustry !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Page Container — Utilizes Full Viewport Width */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 pt-28 sm:pt-32 pb-24 space-y-12 sm:space-y-16">
        
        {/* Architectural Panoramic Hero Section */}
        <section className="relative z-10 border-b border-white/[0.08] pb-10 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            
            {/* Left: Master Narrative & Positioning */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2">
                <Eyebrow variant="dark" icon={<Workflow className="w-3.5 h-3.5 text-[#22A9A2]" />}>
                  Enterprise Engineering &amp; Advisory
                </Eyebrow>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
                Services &amp; Architecture Matrix
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal max-w-4xl">
                Architecting resilient, clean-core SAP ecosystems, hyper-personalized commerce, and sovereign enterprise AI solutions designed for sustained operational velocity across the entire enterprise lifecycle.
              </p>

              {/* Verified Trust & Compliance Rail */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2 text-xs text-slate-300">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#22A9A2] shrink-0" />
                  <span className="font-medium text-white">SAP Gold Partner</span>
                  <span className="text-slate-400">CoE</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#54F0E4] shrink-0" />
                  <span className="font-medium text-white">100% Clean Core</span>
                  <span className="text-slate-400">Methodology</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#38E8C6] shrink-0" />
                  <span className="font-medium text-white">ISO/IEC 27001</span>
                  <span className="text-slate-400">ISMS Certified</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                  <span className="font-medium text-white">Multi-Cloud Native</span>
                </div>
              </div>
            </div>

            {/* Right: Architectural Telemetry HUD Panel */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md relative overflow-hidden group">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <Activity className="w-3.5 h-3.5 text-[#22A9A2] animate-pulse" />
                    <span>SYSTEM CAPABILITY TELEMETRY</span>
                  </div>
                  <span className="font-mono text-xs text-[#22A9A2] font-semibold" data-numeric="true">
                    [SYS.ENG // V5.4]
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono" data-numeric="true">
                      18+
                    </div>
                    <div className="text-xs text-slate-400 font-medium leading-tight">
                      Enterprise Capabilities Verified
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#54F0E4] font-mono" data-numeric="true">
                      4
                    </div>
                    <div className="text-xs text-slate-400 font-medium leading-tight">
                      Specialized Practice Orbits
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono" data-numeric="true">
                      100%
                    </div>
                    <div className="text-xs text-slate-400 font-medium leading-tight">
                      Clean Core Extensibility
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#38E8C6] font-mono" data-numeric="true">
                      6
                    </div>
                    <div className="text-xs text-slate-400 font-medium leading-tight">
                      Global Delivery Hubs
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
                  <span>Architecture Standard:</span>
                  <span className="text-slate-200 font-medium">BTP Extension Suite &amp; Joule AI</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Unified Full-Width Command Console & Filter Matrix */}
        <div className="relative z-10 p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 backdrop-blur-md space-y-3.5">
          
          {/* Row 1: Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {serviceCategories.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-normal transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 shrink-0 ${
                    isSelected
                      ? 'bg-[#22A9A2] text-[#050B17] font-semibold shadow-[0_0_15px_rgba(34,169,162,0.35)]'
                      : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.06] border border-white/5'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`px-1.5 py-0.5 rounded text-xs font-mono font-medium ${
                    isSelected ? 'bg-[#050B17]/20 text-[#050B17]' : 'bg-white/10 text-slate-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Row 2: Secondary Filters & Layout View Mode Switcher */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
            
            {/* Left: Sector Selector + Search Input */}
            <div className="flex flex-wrap items-center gap-2.5">
              
              {/* Sector Dropdown */}
              <div className="relative min-w-[180px]">
                <div className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full appearance-none pl-8 pr-8 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-colors cursor-pointer"
                  aria-label="Filter by industry sector"
                >
                  {industries.map((ind) => (
                    <option key={ind.id} value={ind.id} className="bg-[#050B17] text-white">
                      {ind.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Instant Search Bar */}
              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 18 capabilities, pillars, tech..."
                  className="w-full pl-8 pr-8 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-[#22A9A2] focus:ring-1 focus:ring-[#22A9A2] transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Filter Reset if Active */}
              {isFiltered && (
                <button
                  onClick={resetFilters}
                  className="px-2.5 py-1.5 rounded-lg text-xs text-[#22A9A2] hover:text-[#54F0E4] hover:bg-white/[0.04] transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>

            {/* Right: Showing Counter + View Mode Toggle */}
            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
              <span className="text-xs text-slate-400 font-sans">
                Showing <span className="text-white font-medium">{filteredServices.length}</span> of {servicesData.length} capabilities
              </span>

              {/* View Mode Switcher */}
              <div className="flex items-center bg-white/[0.03] border border-white/10 p-0.5 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#22A9A2] text-[#050B17] font-semibold shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Expansive Bento Matrix View"
                  aria-label="Switch to Bento Matrix View"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Bento Matrix</span>
                </button>

                <button
                  onClick={() => setViewMode('console')}
                  className={`p-1.5 rounded text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'console'
                      ? 'bg-[#22A9A2] text-[#050B17] font-semibold shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Interactive Split Console View"
                  aria-label="Switch to Interactive Split Console View"
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Split Console</span>
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* View Mode 1: Expansive Bento Matrix View */}
        {viewMode === 'grid' && (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 relative z-10"
          >
            <AnimatePresence>
              {filteredServices.map((service) => {
                const isFeatured = service.featured;

                return (
                  <motion.div
                    layout
                    key={service.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
                    className={`rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/60 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between group overflow-hidden relative ${
                      isFeatured ? 'col-span-1 md:col-span-2 xl:col-span-2 p-6 sm:p-7' : 'col-span-1 p-5 sm:p-6'
                    }`}
                  >
                    {/* Top Accent Gradient Bar for Featured */}
                    {isFeatured && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#22A9A2] via-[#54F0E4] to-transparent opacity-80" />
                    )}

                    <div className="space-y-4 relative z-10">
                      
                      {/* Badge Row */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#22A9A2]/15 text-[#54F0E4] border border-[#22A9A2]/30">
                          {service.categoryLabel}
                        </span>

                        {isFeatured ? (
                          <span className="text-xs font-semibold text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/30 inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-300" />
                            <span>Flagship Architecture</span>
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400 font-mono" data-numeric="true">
                            ENTERPRISE
                          </span>
                        )}
                      </div>

                      {/* Title & Tagline */}
                      <div className="space-y-1.5">
                        <h2 className={`font-bold text-white group-hover:text-[#54F0E4] transition-colors leading-snug ${
                          isFeatured ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                        }`}>
                          {service.title}
                        </h2>
                        {isFeatured && (
                          <p className="text-xs sm:text-sm text-[#22A9A2] font-medium leading-relaxed">
                            {service.tagline}
                          </p>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        {service.description}
                      </p>

                      {/* Capabilities Highlights (if featured, show multi-column breakdown) */}
                      {isFeatured && service.capabilities && service.capabilities.length > 0 && (
                        <div className="pt-3 border-t border-white/[0.08] space-y-2">
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Core Architecture Capabilities
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                            {service.capabilities.slice(0, 2).map((cap, i) => (
                              <div key={i} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                                <span className="text-xs font-semibold text-white block">{cap.title}</span>
                                <span className="text-xs text-slate-300 line-clamp-2 leading-relaxed block">{cap.desc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Highlights Checkmark List */}
                      <div className="pt-3 space-y-2 border-t border-white/[0.08]">
                        {service.highlights.slice(0, isFeatured ? 3 : 2).map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-snug">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* Integration Pillars */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {service.integrationPillars.slice(0, isFeatured ? 4 : 3).map((pillar, i) => (
                          <span key={i} className="text-xs text-slate-400 px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/5 font-sans">
                            {pillar}
                          </span>
                        ))}
                      </div>

                    </div>

                    {/* Card Footer Link */}
                    <div className="pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between relative z-10">
                      <span className="text-xs text-slate-400 font-sans">
                        {isFeatured ? 'Full Architecture Profile' : 'Verified Capability'}
                      </span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-xs font-semibold text-[#22A9A2] group-hover:text-[#54F0E4] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>Explore architecture</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform shrink-0" />
                      </Link>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* View Mode 2: Interactive Split Console Workstation */}
        {viewMode === 'console' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[700px] relative z-10">
            
            {/* Left Column: Capability Directory / Navigator (lg:col-span-4 xl:col-span-4) */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-2 max-h-[780px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/10">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/10 text-xs text-slate-400 flex items-center justify-between mb-2">
                <span className="font-semibold text-white uppercase tracking-wider">CAPABILITY DIRECTORY</span>
                <span>{filteredServices.length} items</span>
              </div>

              {filteredServices.map((service) => {
                const isActive = activeService.slug === service.slug;

                return (
                  <button
                    key={service.slug}
                    onClick={() => setActiveServiceSlug(service.slug)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer block space-y-1.5 ${
                      isActive
                        ? 'bg-[#22A9A2]/15 border-[#22A9A2] shadow-[0_0_15px_rgba(34,169,162,0.25)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                        isActive ? 'bg-[#22A9A2] text-[#050B17]' : 'bg-white/10 text-slate-300'
                      }`}>
                        {service.categoryLabel}
                      </span>
                      {service.featured && (
                        <span className="text-xs text-amber-300 font-medium">★ Featured</span>
                      )}
                    </div>
                    <div className={`text-sm font-bold transition-colors ${
                      isActive ? 'text-white' : 'text-slate-200'
                    }`}>
                      {service.title}
                    </div>
                    <div className="text-xs text-slate-400 line-clamp-1">
                      {service.description}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Full-Page Architecture Dossier (lg:col-span-7 xl:col-span-8) */}
            <div className="lg:col-span-7 xl:col-span-8">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
                className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md space-y-6 relative overflow-hidden h-full flex flex-col justify-between"
              >
                <div className="space-y-6">
                  
                  {/* Dossier Header */}
                  <div className="space-y-3 border-b border-white/[0.08] pb-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#22A9A2]/20 text-[#54F0E4] border border-[#22A9A2]/30">
                        {activeService.categoryLabel}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                        <span>VERIFIED ENTERPRISE DOSSIER</span>
                      </div>
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                      {activeService.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#22A9A2] font-medium leading-relaxed">
                      {activeService.tagline}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      {activeService.longDescription || activeService.description}
                    </p>
                  </div>

                  {/* Capabilities 2x2 Breakdown */}
                  {activeService.capabilities && activeService.capabilities.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Modular Architecture Capabilities
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {activeService.capabilities.map((cap, i) => (
                          <div key={i} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                            <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
                              <span>{cap.title}</span>
                            </h4>
                            <p className="text-xs text-slate-300 leading-relaxed font-normal">
                              {cap.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Implementation Highlights */}
                  {activeService.highlights && activeService.highlights.length > 0 && (
                    <div className="space-y-2.5 pt-2">
                      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Key Value Realization Highlights
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeService.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Technology Pillars & Industries */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]">
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                        Integration &amp; Tech Ecosystem
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeService.integrationPillars.map((p, i) => (
                          <span key={i} className="text-xs text-slate-300 px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 font-sans">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                        Target Enterprise Sectors
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeService.targetIndustries.map((ind, i) => (
                          <span key={i} className="text-xs text-slate-300 px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 font-sans">
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Dossier Bottom Action Deck */}
                <div className="pt-6 mt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-slate-400">
                    Methodology: <span className="text-white font-medium">SAP Clean Core &amp; Agile Sprints</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      href="#consultation"
                      className="px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>Request Architecture Review</span>
                    </Link>

                    <Link
                      href={`/services/${activeService.slug}`}
                      className="px-4 py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold shadow-[0_0_15px_rgba(34,169,162,0.3)] transition-all inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Full Service Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

              </motion.div>
            </div>

          </div>
        )}

        {/* Signature Industries Matrix Section */}
        <section className="relative pt-10 sm:pt-14 border-t border-white/[0.08]">
          <IndustriesExplorer />
        </section>

        {/* Consultation Primary Action */}
        <section id="consultation" className="relative pt-6">
          <ConsultationSection />
        </section>

      </div>
    </div>
  );
}
