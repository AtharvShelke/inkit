'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { MOTION } from '@/lib/motion';
import { handleSpotlightMove } from '@/lib/spotlight';
import { 
  BarChart3, 
  ArrowRight, 
  ShieldCheck, 
  Quote, 
  FileCheck,
  Download,
  Building2,
  Cpu,
  Layers,
  ChevronRight
} from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';
import { ConsultationSection } from '@/components/ConsultationSection';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { AtmosphericBackground } from '@/components/brand';

interface CaseStudyRecord {
  id: string;
  slug: string;
  title: string;
  client: string | null;
  industry: string | null;
  category: string | null;
  clientOverview: string | null;
  challenges: string | null;
  solution: string | null;
  outcome: string | null;
  modulesDeployed: string | null;
  technologies: string[];
  pdfUrl: string | null;
  mainImage: string | null;
  thumbnailImage: string | null;
  isFeatured: boolean;
}

export default function CaseStudiesPage() {
  const [studies, setStudies] = useState<CaseStudyRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    async function loadStudies() {
      try {
        const res = await fetch('/api/public/case-studies');
        if (res.ok) {
          const data = await res.json();
          setStudies(data);
        }
      } catch (err) {
        console.error('Failed to load case studies:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStudies();
  }, []);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    studies.forEach((s) => {
      if (s.category) cats.add(s.category);
    });
    return ['All', ...Array.from(cats)];
  }, [studies]);

  const filteredStudies = useMemo(() => {
    if (selectedCategory === 'All') return studies;
    return studies.filter((s) => s.category === selectedCategory);
  }, [studies, selectedCategory]);

  const verifiedStats = [
    { value: '300', label: 'Consultants Worldwide', sub: 'Certified enterprise specialists' },
    { value: '30+', label: 'Packaged Solutions', sub: 'SAP-qualified accelerators' },
    { value: '45', label: 'POCs Delivered', sub: 'De-risked prototypes & pilots' },
    { value: '50+', label: 'Enterprise Clients', sub: 'Across APAC, US & Middle East' },
  ];

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-10 sm:space-y-12">
        
        {/* 1. HERO HEADER */}
        <section className="text-center max-w-3xl mx-auto space-y-3 relative z-10">
          <div>
            <Eyebrow variant="dark" icon={<BarChart3 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Verified Enterprise Track Record
            </Eyebrow>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Outcomes We Deliver
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
            Explore our publicly approved case studies and architectural implementations across higher education, public sector, and commercial enterprises.
          </p>
        </section>

        {/* 2. VERIFIED SCALE METRICS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-y border-white/10 py-4 sm:py-5 relative z-10 text-center">
          {verifiedStats.map((stat, idx) => (
            <div key={idx} className="py-3 sm:py-0 px-4 space-y-1">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#54F0E4] block tracking-tight font-mono" data-numeric="true">
                {stat.value}
              </span>
              <h3 className="text-xs sm:text-sm font-bold text-white">{stat.label}</h3>
              <p className="text-xs text-slate-400 font-normal">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* 3. CASE STUDIES GRID WITH FILTER */}
        <section className="space-y-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Featured Case Studies
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Real transformation outcomes delivered by INK IT Solutions
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-3 py-1.5 rounded-full text-xs font-medium tracking-normal transition-colors whitespace-nowrap cursor-pointer shrink-0 ${
                      isSelected
                        ? 'text-[#041817] font-semibold'
                        : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="case-study-cat-pill"
                        transition={MOTION.springs.snappy}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-gradient-to-b from-[#25BFB7] to-[#1A948E] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_0_14px_rgba(34,169,162,0.3)]"
                      />
                    )}
                    <span className="relative z-10">{cat.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 rounded-xl bg-white/[0.03] animate-pulse border border-white/5" />
              ))}
            </div>
          ) : filteredStudies.length === 0 ? (
            <div className="text-center py-12 p-6 rounded-xl bg-white/[0.02] border border-white/10">
              <FileCheck className="w-10 h-10 text-slate-500 mx-auto mb-2" />
              <h3 className="text-base font-bold text-white">No case studies in this category</h3>
              <p className="text-xs text-slate-400 mt-1">Select another category or explore our confidential briefing options below.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredStudies.map((study) => (
                <article
                  key={study.id}
                  onPointerMove={handleSpotlightMove}
                  className="linear-spotlight rounded-2xl liquid-glass hover:border-[#22A9A2]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Thumbnail Image */}
                    {study.thumbnailImage && (
                      <div className="relative aspect-[16/9] w-full bg-slate-900/60 overflow-hidden border-b border-white/10">
                        <img
                          src={study.thumbnailImage}
                          alt={study.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#050B17]/85 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#54F0E4] uppercase">
                          {study.category || 'Enterprise Transformation'}
                        </div>
                      </div>
                    )}

                    <div className="p-4 sm:p-5 space-y-3">
                      {study.client && (
                        <div className="flex items-center gap-1.5 text-xs text-[#22A9A2] font-semibold uppercase tracking-wider">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>{study.client}</span>
                        </div>
                      )}

                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#54F0E4] transition-colors leading-snug line-clamp-2">
                        {study.title}
                      </h3>

                      {study.clientOverview && (
                        <p className="text-xs text-slate-300 leading-relaxed font-normal line-clamp-3">
                          {study.clientOverview}
                        </p>
                      )}

                      {study.modulesDeployed && (
                        <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-0.5">
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block font-mono">
                            Modules Deployed
                          </span>
                          <span className="text-xs text-white font-medium line-clamp-2">
                            {study.modulesDeployed}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 pt-0 border-t border-white/[0.06] flex items-center justify-between mt-3">
                    <Link
                      href={`/case-study/${study.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22A9A2] group-hover:text-[#54F0E4] transition-colors cursor-pointer"
                    >
                      <span>Read Full Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    {study.pdfUrl && (
                      <a
                        href={study.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-white px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all"
                        title="Download PDF"
                      >
                        <Download className="w-3 h-3 text-[#22A9A2]" />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 4. CONFIDENTIAL BRIEFING HERO */}
        <div className="relative z-10 border-t border-white/10 pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-[#54F0E4] text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2]" />
                <span>Confidential Architecture Review</span>
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight leading-tight">
                Request a Relevant Case Study &amp; Architecture Briefing
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl">
                Under NDA, our Managing Architects can present targeted architectural blueprints, migration timelines, and quantified ROI benchmarks from comparable transformations in your industry—spanning SAP S/4HANA Clean Core, CX Suite, and PeopleSoft HCM modernization.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <a
                  href="#consultation"
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs shadow-[0_0_20px_rgba(34,169,162,0.3)] transition-all cursor-pointer"
                >
                  <span>Request Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-white/15 hover:border-white/30 bg-white/[0.03] text-white font-medium text-xs transition-all cursor-pointer"
                >
                  <span>Explore Capabilities</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#22A9A2]" />
                <span>What We Share in Briefings</span>
              </div>
              <ul className="space-y-2 text-xs font-normal">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] mt-1.5 shrink-0" />
                  <span>Reference architectures &amp; Clean Core transition maps</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] mt-1.5 shrink-0" />
                  <span>Quantified TCO reduction data from enterprise peers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] mt-1.5 shrink-0" />
                  <span>14-week rapid deployment milestone plans</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] mt-1.5 shrink-0" />
                  <span>Compliance frameworks for STP Phase 2 &amp; ISO 27001</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* 5. VERIFIED CLIENT VOICES */}
        <section className="space-y-6 relative z-10 border-t border-white/10 pt-8 sm:pt-10">
          <div className="max-w-2xl space-y-1.5">
            <Eyebrow variant="dark" icon={<Quote className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Client Testimonials
            </Eyebrow>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Hear Directly from Our Partners
            </h2>
            <p className="text-xs text-slate-400 font-normal">
              Real feedback from digital transformation leaders across Australia and global enterprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-6 gap-4">
            {TESTIMONIALS.slice(0, 6).map((t) => (
              <div
                key={t.id}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#54F0E4] tracking-wide uppercase">
                    {t.client}
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {t.quoteTitle}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/[0.08] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-white">{t.role}</div>
                    <div className="text-xs text-slate-400">{t.client}</div>
                  </div>
                  <Quote className="w-3.5 h-3.5 text-[#22A9A2]/40 shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CONSULTATION FORM */}
        <section id="consultation" className="relative z-10 pt-6">
          <ConsultationSection />
        </section>

      </div>
    </div>
  );
}
