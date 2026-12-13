'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  Building2,
  Download,
  Globe2,
  Quote,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { AtmosphericBackground, Eyebrow, SpatialDivider } from '@/components/brand';
import { MaskLines } from '@/components/motion';
import { ConsultationSection } from '@/components/ConsultationSection';
import { MetricStrip } from '@/components/system';
import { TESTIMONIALS } from '@/data/testimonials';
import { MOTION } from '@/lib/motion';

interface CaseStudyMetric {
  metric?: string;
  label?: string;
}

interface CaseStudyRecord {
  id: string;
  title: string;
  slug: string;
  client: string | null;
  industry: string | null;
  region?: string | null;
  category: string | null;
  clientOverview: string | null;
  modulesDeployed: string | null;
  outcome: string | null;
  results?: CaseStudyMetric[] | null;
  technologies?: string[];
  pdfUrl: string | null;
  thumbnailImage: string | null;
  mainImage: string | null;
  isFeatured?: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  All: 'All Solutions',
  s4hana: 'SAP S/4HANA',
  successfactors: 'SuccessFactors',
  'sap-fsm': 'SAP FSM',
  peoplesoft: 'PeopleSoft',
  'ink-it-products': 'INK IT Accelerators',
};

const VERIFIED_STATS = [
  { value: '300', label: 'Consultants Worldwide', sub: 'Certified enterprise specialists' },
  { value: '30+', label: 'Packaged Solutions', sub: 'SAP-qualified accelerators' },
  { value: '45', label: 'POCs Delivered', sub: 'De-risked prototypes & pilots' },
  { value: '50+', label: 'Enterprise Clients', sub: 'Across APAC, US & Middle East' },
];

function stripHtml(raw: string | null | undefined): string {
  if (!raw) return '';
  return raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export default function CaseStudiesPage() {
  const [studies, setStudies] = useState<CaseStudyRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [search, setSearch] = useState('');

  const fetchStudies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/public/case-studies');
      if (!res.ok) throw new Error('Unable to load case studies right now.');
      const data = await res.json();
      setStudies(Array.isArray(data) ? data : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch case studies.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/public/case-studies')
      .then(async (res) => {
        if (!res.ok) throw new Error('Unable to load case studies right now.');
        return res.json();
      })
      .then((data) => {
        if (active) setStudies(Array.isArray(data) ? data : []);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Failed to fetch case studies.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const present = new Set<string>(['All']);
    for (const cs of studies) {
      if (cs.category) present.add(cs.category);
    }
    return Array.from(present);
  }, [studies]);

  const industries = useMemo(() => {
    const set = new Set<string>(['All']);
    for (const cs of studies) {
      if (cs.industry) set.add(cs.industry);
    }
    return Array.from(set);
  }, [studies]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return studies.filter((cs) => {
      const catOk = selectedCategory === 'All' || cs.category === selectedCategory;
      const indOk = selectedIndustry === 'All' || cs.industry === selectedIndustry;
      const qOk =
        !q ||
        cs.title.toLowerCase().includes(q) ||
        (cs.client || '').toLowerCase().includes(q) ||
        (cs.industry || '').toLowerCase().includes(q) ||
        (cs.modulesDeployed || '').toLowerCase().includes(q) ||
        (cs.technologies || []).some((t) => t.toLowerCase().includes(q));
      return catOk && indOk && qOk;
    });
  }, [studies, selectedCategory, selectedIndustry, search]);

  return (
    <div className="relative min-h-screen bg-[#fcfbf9] text-[#18181b] overflow-x-hidden">
      <AtmosphericBackground variant="default" intensity="medium" />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 space-y-10">
        {/* 1. HERO HEADER */}
        <section className="text-center max-w-3xl mx-auto space-y-3">
          <Eyebrow
            className="justify-center"
            variant="light"
            icon={<BarChart3 className="w-3.5 h-3.5 text-[#22A9A2]" />}
          >
            Verified Enterprise Track Record
          </Eyebrow>
          <MaskLines
            as="h1"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]"
          >
            Outcomes We Deliver
          </MaskLines>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
            Explore publicly approved case studies and architectural implementations across higher education, utilities, public sector, and commercial enterprises.
          </p>
        </section>

        {/* 2. VERIFIED ANIMATED SCALE METRICS */}
        <MetricStrip items={VERIFIED_STATS} />

        {/* 3. CASE STUDIES FILTER & ARCHIVE */}
        <section className="space-y-6">
          <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                    selectedCategory === cat
                      ? 'bg-[#22A9A2] text-white font-semibold border-[#22A9A2] shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {CATEGORY_LABELS[cat] || cat}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search client, module, or tech..."
                  aria-label="Search case studies"
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#22A9A2]"
                />
              </div>

              {industries.length > 1 && (
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  aria-label="Filter by industry"
                  className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#22A9A2]"
                >
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind === 'All' ? 'All Industries' : ind}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-2xl bg-slate-100 border border-slate-200 animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="p-10 rounded-2xl bg-white border border-red-200 text-center space-y-3">
              <p className="text-sm text-red-700">{error}</p>
              <button
                type="button"
                onClick={fetchStudies}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] text-white text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 rounded-2xl bg-white border border-slate-200 text-center space-y-4">
              <Building2 className="w-9 h-9 text-[#22A9A2] mx-auto" />
              <h2 className="text-lg font-bold text-slate-900">No matching case studies published</h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                Case studies published in the Admin Portal appear here immediately. Request an NDA reference briefing below for sector-specific SAP and PeopleSoft transformation outcomes.
              </p>
              <Link
                href="/contact-us?mode=consultation"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22A9A2] text-white text-xs font-semibold"
              >
                <span>Request NDA Reference Briefing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout">
                {filtered.map((study) => {
                  const firstResult = Array.isArray(study.results) ? study.results[0] : null;
                  const imgSrc = study.thumbnailImage || study.mainImage;
                  const summaryText = stripHtml(study.clientOverview) || stripHtml(study.outcome);

                  return (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
                      key={study.id}
                      className="group rounded-2xl bg-white border border-slate-200 hover:border-[#22A9A2]/60 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        {imgSrc && (
                          <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imgSrc}
                              alt={study.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        )}

                        <div className="p-5 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#00857b] uppercase tracking-wider">
                              {CATEGORY_LABELS[study.category || ''] || study.category || 'Case Study'}
                            </span>
                            {study.region && (
                              <span className="inline-flex items-center gap-1 text-slate-500">
                                <Globe2 className="w-3.5 h-3.5 text-[#22A9A2]" />
                                {study.region}
                              </span>
                            )}
                          </div>

                          {study.client && (
                            <div className="flex items-center gap-1.5 text-xs text-[#00857b] font-semibold uppercase tracking-wider">
                              <Building2 className="w-3.5 h-3.5" />
                              <span>{study.client}</span>
                            </div>
                          )}

                          <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#00857b] transition-colors leading-snug line-clamp-2">
                            <Link href={`/case-study/${study.slug}`}>{study.title}</Link>
                          </h3>

                          {summaryText && (
                            <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                              {summaryText}
                            </p>
                          )}

                          {firstResult?.metric && firstResult?.label && (
                            <div className="p-2.5 rounded-lg bg-[#22A9A2]/10 border border-[#22A9A2]/25 flex items-center gap-2 text-xs">
                              <TrendingUp className="w-3.5 h-3.5 text-[#00857b] shrink-0" />
                              <span className="font-mono font-bold text-slate-900">{firstResult.metric}</span>
                              <span className="text-slate-600 truncate">{firstResult.label}</span>
                            </div>
                          )}

                          {study.modulesDeployed && (
                            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-0.5">
                              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block font-mono">
                                Modules Deployed
                              </span>
                              <span className="text-xs text-slate-800 font-medium line-clamp-1">
                                {study.modulesDeployed}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="p-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href={`/case-study/${study.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00857b] group-hover:text-[#006e65] transition-colors"
                        >
                          <span>Read Full Study</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        {study.pdfUrl && (
                          <a
                            href={study.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-900 px-2.5 py-1 rounded bg-slate-100 border border-slate-200"
                          >
                            <Download className="w-3 h-3 text-[#22A9A2]" />
                            <span>PDF</span>
                          </a>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </section>

        <SpatialDivider />

        {/* 4. RESTORED CONFIDENTIAL ARCHITECTURE REVIEW & CLIENT PROOF */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/25 text-[#00857b] text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2]" />
              <span>Confidential Architecture Review</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
              Request a Relevant Case Study &amp; Architecture Briefing
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal max-w-2xl">
              Under mutual NDA, our Managing Architects present targeted migration blueprints, project timelines, and verified benchmarks from comparable enterprise transformations across SAP S/4HANA Clean Core, CX Suite, and PeopleSoft HCM modernization.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#consultation"
                className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-white font-semibold text-xs shadow-xs transition-all"
              >
                <span>Request Briefing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 transition-all"
              >
                <span>Explore Capabilities</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            {TESTIMONIALS.slice(0, 2).map((t) => (
              <div
                key={t.id}
                className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-[#00857b]">
                  <Quote className="w-3.5 h-3.5" />
                  <span>{t.client}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. RESTORED 3D CTA CONVERGENCE + FLOATING BLOBS CONSULTATION */}
        <ConsultationSection />
      </main>
    </div>
  );
}
