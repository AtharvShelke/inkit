import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  ChevronRight,
  Cpu,
  Download,
  Globe2,
  Layers,
  Lightbulb,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import {
  AtmosphericBackground,
  Eyebrow,
  FingerprintRidgeArt,
  SpatialDivider,
} from '@/components/brand';
import { MaskLines } from '@/components/motion';
import { ConsultationSection } from '@/components/ConsultationSection';
import {
  getAllServicesEnriched,
  getCaseStudyBySlug,
  getPublishedCaseStudies,
} from '@/lib/content';

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) {
    return { title: 'Case Study Not Found | INK IT Solutions' };
  }
  return {
    title: study.metaTitle || `${study.title} | INK IT Case Study`,
    description:
      study.metaDescription ||
      study.clientOverview ||
      'Enterprise SAP & Cloud transformation case study by INK IT Solutions.',
  };
}

function RichContentBlock({ content }: { content: string | null | undefined }) {
  if (!content) return null;
  if (/<[a-z][\s\S]*>/i.test(content)) {
    return (
      <div
        className="prose prose-slate max-w-none text-slate-600 text-xs sm:text-sm leading-relaxed prose-p:mb-2 prose-li:my-0.5 prose-headings:text-slate-900"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }
  return (
    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
      {content}
    </p>
  );
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [study, allStudies, allServices] = await Promise.all([
    getCaseStudyBySlug(slug),
    getPublishedCaseStudies({ limit: 8 }),
    getAllServicesEnriched(),
  ]);

  if (!study) {
    notFound();
  }

  const parsedResults = Array.isArray(study.results)
    ? (study.results as Array<{ metric?: string; label?: string }>).filter(
        (r) => r && r.metric && r.label
      )
    : [];

  const modulesList = (study.modulesDeployed || '')
    .split(',')
    .map((m) => m.trim())
    .filter(Boolean);

  const searchTerms = `${study.category || ''} ${study.modulesDeployed || ''} ${(study.technologies || []).join(' ')}`.toLowerCase();
  const relatedServices = allServices
    .filter(
      (svc) =>
        searchTerms.includes(svc.slug.split('-')[0]) ||
        svc.technologies.some((t) => searchTerms.includes(t.toLowerCase()))
    )
    .slice(0, 4);

  const nextStudies = allStudies.filter((s) => s.slug !== study.slug).slice(0, 2);

  return (
    <div className="relative min-h-screen bg-[#fcfbf9] text-[#18181b] overflow-x-hidden">
      <AtmosphericBackground variant="glow-right" intensity="medium" />

      <main className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
        >
          <Link href="/" className="hover:text-slate-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/case-study" className="hover:text-slate-900 transition-colors">
            Case Studies
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#00857b] font-medium truncate max-w-xs">{study.title}</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 border-b border-slate-200 pb-8">
          <Eyebrow variant="light" icon={<Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            {study.client || study.category || 'Enterprise Case Study'}
          </Eyebrow>

          <MaskLines
            as="h1"
            className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]"
          >
            {study.title}
          </MaskLines>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            {study.industry && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                <Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />
                {study.industry}
              </span>
            )}
            {study.region && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                <Globe2 className="w-3.5 h-3.5 text-[#22A9A2]" />
                {study.region}
              </span>
            )}
            {study.publishedDate && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                <Calendar className="w-3.5 h-3.5 text-[#22A9A2]" />
                {new Date(study.publishedDate).toLocaleDateString('en-AU', {
                  year: 'numeric',
                  month: 'short',
                })}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/contact-us?caseStudy=${encodeURIComponent(study.slug)}`}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs font-semibold shadow-xs transition-all"
            >
              <span>Discuss Similar Scope</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            {study.pdfUrl && (
              <a
                href={study.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
              >
                <Download className="w-3.5 h-3.5 text-[#00857b]" />
                <span>Download Executive PDF</span>
              </a>
            )}
            <Link
              href="/case-study"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Case Studies</span>
            </Link>
          </div>
        </header>

        {/* Verified KPI Strip */}
        {parsedResults.length > 0 && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {parsedResults.map((res, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-[#22A9A2]/35 shadow-xs space-y-1.5"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-[#00857b]">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>OUTCOME</span>
                </div>
                <div
                  className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900"
                  data-numeric="true"
                >
                  {res.metric}
                </div>
                <div className="text-xs text-slate-600">{res.label}</div>
              </div>
            ))}
          </section>
        )}

        {/* Layered Banner Image */}
        {(study.mainImage || study.thumbnailImage) && (
          <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={study.mainImage || study.thumbnailImage!}
              alt={study.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Structured Story & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {study.clientOverview && (
              <section className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  Client &amp; Business Overview
                </h2>
                <RichContentBlock content={study.clientOverview} />
              </section>
            )}

            {study.challenges && (
              <section className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                  <h2>The Business Challenges</h2>
                </div>
                <RichContentBlock content={study.challenges} />
              </section>
            )}

            {study.solution && (
              <section className="relative overflow-hidden p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                <FingerprintRidgeArt />
                <div className="relative z-10 flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
                  <Lightbulb className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <h2>Architectural Solution</h2>
                </div>
                <div className="relative z-10">
                  <RichContentBlock content={study.solution} />
                </div>
              </section>
            )}

            {study.outcome && (
              <section className="p-5 rounded-xl bg-white border border-[#22A9A2]/40 shadow-xs space-y-2.5">
                <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
                  <Trophy className="w-4 h-4 text-[#00857b] shrink-0" />
                  <h2>Measurable Outcomes &amp; Value Realized</h2>
                </div>
                <RichContentBlock content={study.outcome} />
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-5">
            {modulesList.length > 0 && (
              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00857b]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Modules Deployed</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {modulesList.map((mod) => (
                    <span
                      key={mod}
                      className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs text-slate-800"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {study.technologies && study.technologies.length > 0 && (
              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00857b]">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Technologies Integrated</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#22A9A2]/10 border border-[#22A9A2]/25 text-xs text-[#00857b] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {relatedServices.length > 0 && (
              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-[#00857b]">
                  Related INK IT Capabilities
                </div>
                <div className="divide-y divide-slate-200">
                  {relatedServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="block py-2.5 first:pt-1 last:pb-1 text-xs sm:text-sm font-semibold text-slate-900 hover:text-[#00857b] transition-colors"
                    >
                      {svc.title} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {nextStudies.length > 0 && (
          <section className="border-t border-slate-200 pt-8 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">More Customer Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nextStudies.map((ns) => (
                <Link
                  key={ns.id}
                  href={`/case-study/${ns.slug}`}
                  className="p-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#22A9A2]/50 shadow-xs transition-all space-y-1.5 block"
                >
                  <div className="text-xs font-semibold text-[#00857b]">
                    {ns.client || ns.category}
                  </div>
                  <div className="text-base font-bold text-slate-900">{ns.title}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <SpatialDivider />
        <ConsultationSection />
      </main>
    </div>
  );
}
