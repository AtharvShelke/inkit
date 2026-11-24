import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { 
  Building2, 
  Download, 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Lightbulb, 
  Trophy, 
  ChevronRight,
  Cpu
} from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { AtmosphericBackground } from '@/components/brand';
import { ConsultationSection } from '@/components/ConsultationSection';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = await prisma.caseStudy.findUnique({
    where: { slug },
  });

  if (!study) {
    return { title: 'Case Study Not Found - INKIT SOLUTIONS' };
  }

  return {
    title: `${study.metaTitle || study.title} | INKIT SOLUTIONS`,
    description: study.metaDescription || study.clientOverview || undefined,
    openGraph: {
      title: study.title,
      description: study.metaDescription || study.clientOverview || undefined,
      images: study.mainImage ? [{ url: study.mainImage }] : undefined,
    },
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = await prisma.caseStudy.findUnique({
    where: { slug },
  });

  if (!study) {
    notFound();
  }

  const relatedStudies = await prisma.caseStudy.findMany({
    where: {
      status: 'PUBLISHED',
      slug: { not: study.slug },
    },
    take: 3,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-8 sm:space-y-10">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/case-study" className="hover:text-white transition-colors">Case Studies</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#54F0E4] truncate max-w-xs sm:max-w-md">{study.title}</span>
        </nav>

        {/* Hero Header */}
        <header className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#54F0E4] px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30">
              {study.category?.toUpperCase() || 'ENTERPRISE CASE STUDY'}
            </span>
            {study.client && (
              <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
                <Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />
                {study.client}
              </span>
            )}
            {study.industry && (
              <span className="text-xs text-slate-400 font-sans">
                · {study.industry}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {study.title}
          </h1>

          {study.clientOverview && (
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {study.clientOverview}
            </p>
          )}

          {study.pdfUrl && (
            <div className="pt-1">
              <a
                href={study.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs transition-all shadow-[0_0_15px_rgba(34,169,162,0.3)] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Executive PDF Case Study</span>
              </a>
            </div>
          )}
        </header>

        {/* Banner Image */}
        {study.mainImage && (
          <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden bg-slate-900/60 border border-white/10 shadow-2xl">
            <img
              src={study.mainImage}
              alt={study.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Structured Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. Business Challenges */}
            {study.challenges && (
              <section className="space-y-3 p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-white">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <h2>The Business Challenges</h2>
                </div>
                <div
                  className="prose prose-invert prose-slate max-w-none text-slate-300 text-xs sm:text-sm leading-relaxed
                    prose-p:mb-2 prose-li:my-0.5"
                  dangerouslySetInnerHTML={{ __html: study.challenges }}
                />
              </section>
            )}

            {/* 2. Proposed & Delivered Solution */}
            {study.solution && (
              <section className="space-y-3 p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-white">
                  <Lightbulb className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <h2>Architectural Solution</h2>
                </div>
                <div
                  className="prose prose-invert prose-slate max-w-none text-slate-300 text-xs sm:text-sm leading-relaxed
                    prose-p:mb-2 prose-li:my-0.5 prose-headings:text-white"
                  dangerouslySetInnerHTML={{ __html: study.solution }}
                />
              </section>
            )}

            {/* 3. Business Outcomes & Measurable Results */}
            {study.outcome && (
              <section className="space-y-3 p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-[#22A9A2]/30 shadow-[0_0_20px_rgba(34,169,162,0.08)]">
                <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-white">
                  <Trophy className="w-4 h-4 text-[#54F0E4] shrink-0" />
                  <h2>Measurable Outcomes &amp; Value Realized</h2>
                </div>
                <div
                  className="prose prose-invert prose-slate max-w-none text-slate-300 text-xs sm:text-sm leading-relaxed
                    prose-p:mb-2 prose-li:my-0.5"
                  dangerouslySetInnerHTML={{ __html: study.outcome }}
                />
              </section>
            )}

            {/* Modules Deployed Strip */}
            {study.modulesDeployed && (
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  <Cpu className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Modules &amp; Platforms Integrated</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {study.modulesDeployed}
                </p>
              </div>
            )}

          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            
            {/* Confidential Review Briefing CTA */}
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#54F0E4] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2]" />
                <span>Confidential Briefing</span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                Planning a similar migration in your organization?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Speak directly with the Managing Architects who designed and executed this project. We share reference blueprints, timeline estimators, and cost models under NDA.
              </p>
              <a
                href="#consultation"
                className="inline-flex items-center justify-center w-full py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs transition-all shadow-[0_0_15px_rgba(34,169,162,0.3)] cursor-pointer"
              >
                <span>Request Briefing</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </div>

            {/* Related Case Studies */}
            {relatedStudies.length > 0 && (
              <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                  More Case Studies
                </h4>
                <div className="divide-y divide-white/[0.06] space-y-2">
                  {relatedStudies.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/case-study/${rel.slug}`}
                      className="block pt-2 group"
                    >
                      <h5 className="text-xs font-semibold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-2 leading-snug">
                        {rel.title}
                      </h5>
                      <span className="text-xs text-[#22A9A2] mt-0.5 block uppercase font-mono">
                        {rel.client || rel.category}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Link
              href="/case-study"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#22A9A2]" />
              <span>Back to all case studies</span>
            </Link>

          </aside>

        </div>

        {/* Consultation Section */}
        <section id="consultation" className="relative z-10 pt-8 border-t border-white/10">
          <ConsultationSection />
        </section>

      </main>
    </div>
  );
}
