import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { caseStudiesData, getCaseStudyBySlug } from '@/data/case-studies';
import { 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Cpu, 
  Workflow 
} from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';

export const instant = false;

export function generateStaticParams() {
  return caseStudiesData.map((study) => ({
    slug: study.slug,
  }));
}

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
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#18181b]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 font-mono">
        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/case-study" className="hover:text-slate-900 transition-colors">Case Studies</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#00a397] font-semibold truncate">{study.client}</span>
      </nav>

      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#f8fcfb] via-[#ffffff] to-[#f4f8f6] border border-black/[0.08] p-8 sm:p-12 lg:p-14 shadow-[0_20px_50px_-15px_rgba(0,163,151,0.1)] overflow-hidden space-y-6">
        <div className="ambient-glow-teal -top-20 -right-20 opacity-20" />
        <div className="ambient-glow-blue -bottom-20 -left-20 opacity-15" />

        <div className="space-y-4 max-w-4xl relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#00a397] px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20">
              {study.industry}
            </span>
            <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {study.location}
            </span>
            <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {study.duration}
            </span>
          </div>

          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
            {study.client} · Transformation Blueprint
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
            {study.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {study.tagline}
          </p>
        </div>

        {/* Quantified Outcomes Banner */}
        <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-black/[0.06] relative z-10">
          {study.results.map((r, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#f8f7f4] border border-black/[0.06] text-center sm:text-left">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#00a397] block">
                {r.metric}
              </span>
              <span className="text-xs text-slate-600 mt-1 block font-medium">
                {r.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Narrative Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Challenge, Solution, Tech Stack */}
        <div className="lg:col-span-7 space-y-10">
          {/* Executive Summary */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181b] tracking-tight">
              Executive Context
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {study.summary}
            </p>
          </div>

          {/* The Challenge */}
          <div className="p-6 rounded-2xl bg-white border border-rose-500/20 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-rose-600 text-xs font-mono font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>The Operational Bottleneck</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">The Challenge</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {study.challenge}
            </p>
          </div>

          {/* The Solution */}
          <div className="p-6 rounded-2xl bg-white border border-[#00a397]/30 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-[#00a397] text-xs font-mono font-semibold uppercase tracking-wider">
              <Workflow className="w-4 h-4 text-[#00a397]" />
              <span>Architectural Delivery</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">The Solution Strategy</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {study.solution}
            </p>
          </div>

          {/* Technology Stack Grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <Cpu className="w-4 h-4 text-[#1976d2]" />
              <span>Technologies & Platforms Deployed</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {study.technologies.map((tech, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-black/[0.06] shadow-2xs text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#00a397] shrink-0" />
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
