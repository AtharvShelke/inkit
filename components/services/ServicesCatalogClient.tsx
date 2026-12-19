'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Columns2,
  Cpu,
  Layers,
  LayoutGrid,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { MOTION } from '@/lib/motion';
import type { ServiceDTO } from '@/lib/cms-types';

const INDUSTRIES = [
  { id: 'all', label: 'All Industries' },
  { id: 'Manufacturing', label: 'Manufacturing' },
  { id: 'Healthcare', label: 'Healthcare' },
  { id: 'Higher Education', label: 'Higher Education' },
  { id: 'Retail', label: 'Retail & Commerce' },
  { id: 'Public Sector', label: 'Public Sector' },
  { id: 'Utilities', label: 'Utilities & Energy' },
];

export function ServicesCatalogClient({ initialServices }: { initialServices: ServiceDTO[] }) {
  const reducedMotion = useReducedMotion();
  const [selectedFamily, setSelectedFamily] = useState<string>('all');
  const [selectedVendor, setSelectedVendor] = useState<string>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'console'>('console');
  const [activeServiceSlug, setActiveServiceSlug] = useState<string>(initialServices[0]?.slug || '');

  const vendors = useMemo(() => {
    const set = new Set<string>();
    for (const s of initialServices) {
      if (s.vendor) set.add(s.vendor);
    }
    return ['all', ...Array.from(set)];
  }, [initialServices]);

  const serviceMatchesFamily = (s: ServiceDTO, famId: string) => {
    if (famId === 'all') return true;
    if (s.familyId === famId) return true;
    const fam = CAPABILITY_FAMILIES.find((f) => f.id === famId);
    return fam ? fam.services.some((fs) => fs.href.endsWith(`/${s.slug}`)) : false;
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialServices.filter((s) => {
      const famMatch = serviceMatchesFamily(s, selectedFamily);
      const vendorMatch = selectedVendor === 'all' || s.vendor === selectedVendor;
      const indMatch =
        selectedIndustry === 'all' ||
        s.targetIndustries.some((i) => i.toLowerCase().includes(selectedIndustry.toLowerCase()));
      const queryMatch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.benefits.some((b) => b.toLowerCase().includes(q)) ||
        s.technologies.some((t) => t.toLowerCase().includes(q)) ||
        s.integrationPillars.some((p) => p.toLowerCase().includes(q));
      return famMatch && vendorMatch && indMatch && queryMatch;
    });
  }, [initialServices, selectedFamily, selectedVendor, selectedIndustry, searchQuery]);

  const activeService = useMemo(() => {
    return (
      filteredServices.find((s) => s.slug === activeServiceSlug) ||
      filteredServices[0] ||
      initialServices[0]
    );
  }, [filteredServices, activeServiceSlug, initialServices]);

  const activeFamilyMeta = CAPABILITY_FAMILIES.find((f) => f.id === selectedFamily);
  const isFiltered =
    selectedFamily !== 'all' ||
    selectedVendor !== 'all' ||
    selectedIndustry !== 'all' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedFamily('all');
    setSelectedVendor('all');
    setSelectedIndustry('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-8">
      {/* Unified Command Console & Filter Matrix */}
      <div className="relative z-10 p-3.5 sm:p-4 rounded-md bg-white border border-slate-200 space-y-3.5">
        {/* Row 1: Capability Family Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedFamily('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 shrink-0 ${
              selectedFamily === 'all'
                ? 'bg-[#22A9A2] text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>All Capabilities</span>
            <span
              className={`px-1.5 py-0.5 rounded text-xs font-mono font-medium ${
                selectedFamily === 'all'
                  ? 'bg-white/20 text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {initialServices.length}
            </span>
          </button>

          {CAPABILITY_FAMILIES.map((fam) => {
            const count = initialServices.filter((s) => serviceMatchesFamily(s, fam.id)).length;
            const isSelected = selectedFamily === fam.id;
            return (
              <button
                key={fam.id}
                type="button"
                onClick={() => setSelectedFamily(fam.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 shrink-0 ${
                  isSelected
                    ? 'bg-[#22A9A2] text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>{fam.name}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-xs font-mono font-medium ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Row 2: Secondary Filters & Dual View Mode Switcher */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 pt-3 border-t border-slate-200">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Industry Sector */}
            <div className="relative min-w-[175px]">
              <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                aria-label="Filter by industry sector"
                className="w-full appearance-none pl-8 pr-8 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#22A9A2] cursor-pointer"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.id} value={ind.id}>
                    {ind.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Ecosystem / Vendor */}
            <div className="relative min-w-[165px]">
              <select
                value={selectedVendor}
                onChange={(e) => setSelectedVendor(e.target.value)}
                aria-label="Filter by technology ecosystem"
                className="w-full appearance-none pl-3 pr-8 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#22A9A2] cursor-pointer"
              >
                {vendors.map((v) => (
                  <option key={v} value={v}>
                    {v === 'all' ? 'All Ecosystems' : v}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Instant Search */}
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search capabilities, pillars, tech..."
                aria-label="Search capabilities"
                className="w-full pl-8 pr-8 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-[#22A9A2]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {isFiltered && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-2.5 py-1.5 rounded-lg text-xs text-[#00857b] hover:text-[#006e65] hover:bg-slate-100 transition-colors cursor-pointer inline-flex items-center gap-1 font-medium"
              >
                <X className="w-3 h-3" />
                <span>Reset filters</span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
            <span className="text-xs text-slate-500 font-sans">
              Showing <span className="text-slate-900 font-semibold">{filteredServices.length}</span> of{' '}
              {initialServices.length} capabilities
            </span>

            {/* Dual View Mode Switcher: Bento Matrix vs Split Console */}
            <div className="flex items-center bg-slate-100 border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#22A9A2] text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                aria-label="Switch to Bento Matrix View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Bento Matrix</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('console')}
                className={`p-1.5 rounded text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'console'
                    ? 'bg-[#22A9A2] text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                aria-label="Switch to Split Console View"
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Architecture Console</span>
              </button>
            </div>
          </div>
        </div>

        {activeFamilyMeta && (
          <div className="pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              <strong className="text-[#00857b]">{activeFamilyMeta.name}:</strong>{' '}
              {activeFamilyMeta.services.map((s) => s.name).join(' · ')}
            </span>
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredServices.length === 0 ? (
        <div className="p-10 rounded-md bg-white border border-slate-200 text-center space-y-3">
          <Layers className="w-8 h-8 text-[#22A9A2] mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No matching service capabilities</h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Try clearing your search or switching ecosystem filters to browse all enterprise offerings.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-lg bg-[#22A9A2] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* View Mode 1: Kinetic Bento Matrix */
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 relative z-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const isFeatured = Boolean(service.featured) && !isFiltered;
              return (
                <motion.div
                  layout
                  initial={reducedMotion ? false : { y: 12 }}
                  animate={{ y: 0 }}
                  exit={reducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: reducedMotion ? 0 : MOTION.durations.base, ease: MOTION.easings.smooth }}
                  key={service.slug}
                  className={`p-5 sm:p-6 rounded-md bg-white border border-slate-200 hover:border-[#22A9A2]/60 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                    isFeatured ? 'lg:col-span-2 bg-gradient-to-br from-[#22A9A2]/[0.04] to-white' : ''
                  }`}
                >
                  {/* Subtle Corner Optical Bloom */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-14 -right-14 w-32 h-32 rounded-full bg-[#22A9A2]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  />

                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wider text-[#00857b] px-2.5 py-0.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/25">
                        {service.familyTitle}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{service.vendor}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#00857b] transition-colors leading-snug">
                        <Link href={`/services/${service.slug}`}>{service.title}</Link>
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-3">
                        {service.shortDescription}
                      </p>
                    </div>

                    {isFeatured && service.businessImpact.length > 0 && (
                      <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-200">
                        {service.businessImpact.slice(0, 3).map((imp, idx) => (
                          <div key={idx} className="space-y-0.5">
                            <span
                              className="text-base font-extrabold font-mono text-[#00857b] block"
                              data-numeric="true"
                            >
                              {imp.metric}
                            </span>
                            <span className="text-xs text-slate-500 block">{imp.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {service.benefits.length > 0 && (
                      <div className="pt-2 space-y-1.5 border-t border-slate-100">
                        {service.benefits.slice(0, isFeatured ? 3 : 2).map((b, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-xs text-slate-600 leading-snug"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{b}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {service.integrationPillars.slice(0, isFeatured ? 4 : 3).map((pillar, i) => (
                        <span
                          key={i}
                          className="text-xs text-slate-600 px-2.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-sans"
                        >
                          {pillar}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between relative z-10">
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-xs font-semibold text-[#00857b] group-hover:text-[#006e65] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Explore architecture</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <Link
                      href={`/contact-us?service=${encodeURIComponent(service.slug)}`}
                      className="inline-flex items-center gap-1 text-xs text-slate-700 hover:text-slate-900 px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                    >
                      <Sparkles className="w-3 h-3 text-[#22A9A2]" />
                      <span>Enquire</span>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* View Mode 2: Interactive Split Architecture Console */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[640px] relative z-10">
          {/* Left Directory */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-2 max-h-[760px] overflow-y-auto pr-1">
            <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs text-slate-500 flex items-center justify-between mb-2">
              <span className="font-semibold text-slate-900 uppercase tracking-wider">
                CAPABILITY DIRECTORY
              </span>
              <span>{filteredServices.length} items</span>
            </div>

            {filteredServices.map((service) => {
              const isActive = activeService?.slug === service.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setActiveServiceSlug(service.slug)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer block space-y-1.5 ${
                    isActive
                      ? 'bg-[#22A9A2]/10 border-[#22A9A2] shadow-xs'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded ${
                        isActive ? 'bg-[#22A9A2] text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {service.familyTitle}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{service.vendor}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{service.title}</div>
                  <div className="text-xs text-slate-500 line-clamp-1">
                    {service.shortDescription}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Dossier */}
          {activeService && (
            <div className="lg:col-span-7 xl:col-span-8">
              <motion.div
                key={activeService.slug}
                initial={reducedMotion ? false : { x: 10 }}
                animate={{ x: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.25 }}
                className="p-6 sm:p-8 rounded-md bg-white border border-slate-200 shadow-sm space-y-6"
              >
                <div className="space-y-2 border-b border-slate-200 pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#00857b] font-semibold">
                      <Activity className="w-3.5 h-3.5" />
                      {activeService.category}
                    </span>
                    <span className="font-mono text-slate-500">{activeService.vendor}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {activeService.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeService.fullDescription || activeService.shortDescription}
                  </p>
                </div>

                {activeService.architectureModules.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-[#00857b]">
                      Architecture &amp; Delivery Layers
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeService.architectureModules.slice(0, 4).map((m, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                        >
                          <div className="text-xs font-bold text-slate-900">{m.title}</div>
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                            {m.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                      <Cpu className="w-3.5 h-3.5 text-[#00857b]" />
                      <span>Integration Stack</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeService.integrationPillars.map((p) => (
                        <span
                          key={p}
                          className="px-2.5 py-0.5 rounded bg-[#22A9A2]/10 border border-[#22A9A2]/25 text-xs text-[#00857b] font-medium"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                      <Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />
                      <span>Target Sectors</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeService.targetIndustries.map((ind) => (
                        <span
                          key={ind}
                          className="px-2.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs text-slate-700"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--enterprise-action)] hover:bg-[#075c54] text-white text-xs font-semibold"
                  >
                    <span>Open Full Service Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/contact-us?service=${encodeURIComponent(activeService.slug)}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-800"
                  >
                    <span>Enquire About {activeService.title}</span>
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
