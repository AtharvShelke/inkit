import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getCaseStudyBySlug } from '@/data/case-studies';
import { 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Cpu, 
  Workflow 
} from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { AtmosphericBackground } from '@/components/brand';

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: 'Case Study Not Found | Ink IT Solutions' };
  }
  return {
    title: `${study.title} | Ink IT Solutions Case Study`,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="relative z-10 flex items-center gap-2 text-xs text-slate-400 font-mono">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <Link href="/case-study" className="hover:text-white transition-colors">Case Studies</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <span className="text-[#65DCD0] font-semibold truncate">{study.client}</span>
      </nav>

      {/* Hero Header */}
      <div className="relative z-10 rounded-3xl bg-black/75 border border-white/10 p-8 sm:p-12 lg:p-14 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden space-y-6">
        <div className="ambient-glow-teal -top-20 -right-20 opacity-20" />
        <div className="ambient-glow-blue -bottom-20 -left-20 opacity-15" />

        <div className="space-y-4 max-w-4xl relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#65DCD0] px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30">
              {study.industry}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#22A9A2]" />
              {study.location}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#22A9A2]" />
              {study.duration}
            </span>
          </div>

          <span className="text-xs font-bold text-[#65DCD0] uppercase tracking-widest block font-mono">
            {study.client} · Transformation Blueprint
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
            {study.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {study.tagline}
          </p>
        </div>

        {/* Quantified Outcomes Banner */}
        <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/8 relative z-10">
          {study.results.map((r, i) => (
            <div key={i} className="p-4 rounded-xl bg-black/60 border border-white/10 shadow-lg text-center sm:text-left">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#65DCD0] block">
                {r.metric}
              </span>
              <span className="text-xs text-slate-300 mt-1 block font-medium">
                {r.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Narrative Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Challenge, Solution, Tech Stack */}
        <div className="lg:col-span-7 space-y-10">
          {/* Executive Summary */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#F4F7FA] tracking-tight">
              Executive Context
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {study.summary}
            </p>
          </div>

          {/* The Challenge */}
          <div className="p-6 rounded-2xl bg-black/60 border border-rose-500/30 shadow-[0_15px_35px_rgba(0,0,0,0.6)] space-y-3 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]" />
              <span>The Operational Bottleneck</span>
            </div>
            <h3 className="text-lg font-bold text-[#F4F7FA]">The Challenge</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {study.challenge}
            </p>
          </div>

          {/* The Solution */}
          <div className="p-6 rounded-2xl bg-black/60 border border-[#22A9A2]/40 shadow-[0_15px_35px_rgba(0,0,0,0.6)] space-y-3 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-[#65DCD0] text-xs font-mono font-semibold uppercase tracking-wider">
              <Workflow className="w-4 h-4 text-[#22A9A2]" />
              <span>Architectural Delivery</span>
            </div>
            <h3 className="text-lg font-bold text-[#F4F7FA]">The Solution Strategy</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {study.solution}
            </p>
          </div>

          {/* Technology Stack Grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F4F7FA] uppercase tracking-wider">
              <Cpu className="w-4 h-4 text-[#65DCD0]" />
              <span>Technologies &amp; Platforms Deployed</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {study.technologies.map((tech, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-black/60 border border-white/10 shadow-lg text-xs text-slate-300 backdrop-blur-xl">
                  <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sticky Project Consultation Form */}
        <div className="lg:col-span-5 sticky top-28">
          <ContactForm defaultService={`Case Study Inquiry: ${study.client}`} />
        </div>
      </div>
    </div>
  );
}
