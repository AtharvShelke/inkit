import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Quote,
  Workflow,
} from 'lucide-react';
import {
  AtmosphericBackground,
  Eyebrow,
  FingerprintRidgeArt,
  SpatialDivider,
} from '@/components/brand';
import { MaskLines } from '@/components/motion';
import { ContactForm } from '@/components/ContactForm';
import { ConsultationSection } from '@/components/ConsultationSection';
import { ServiceFaqAccordion } from '@/components/services/ServiceFaqAccordion';
import { MetricStrip } from '@/components/system';
import {
  getAllServicesEnriched,
  getPublishedCaseStudies,
  getPublishedTestimonials,
  getServiceBySlugFromCMS,
} from '@/lib/content';

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlugFromCMS(slug);
  if (!service) {
    return { title: 'Service Not Found | INK IT Solutions' };
  }
  return {
    title: service.seoTitle || `${service.title} | INK IT Solutions`,
    description: service.seoDescription || service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices, allCaseStudies, testimonials] = await Promise.all([
    getServiceBySlugFromCMS(slug),
    getAllServicesEnriched(),
    getPublishedCaseStudies({ limit: 12 }),
    getPublishedTestimonials({ featuredOnly: true, limit: 3 }),
  ]);

  if (!service) {
    notFound();
  }

  const relatedServices = allServices
    .filter((s) => s.slug !== service.slug && s.familyId === service.familyId)
    .slice(0, 4);

  const explicitSlugSet = new Set(service.relatedCaseStudySlugs || []);
  const matchedCaseStudies = allCaseStudies
    .filter(
      (cs) =>
        explicitSlugSet.has(cs.slug) ||
        cs.title.toLowerCase().includes(service.title.toLowerCase().split(' ')[0]) ||
        (cs.modulesDeployed || '').toLowerCase().includes(service.slug.split('-')[0])
    )
    .slice(0, 3);
  const displayCaseStudies =
    matchedCaseStudies.length > 0 ? matchedCaseStudies : allCaseStudies.slice(0, 2);

  const spotlightTestimonial = testimonials[0];

  const jumpSections = [
    { id: 'overview', label: 'Overview' },
    { id: 'capabilities', label: 'Delivery Capabilities' },
    { id: 'architecture', label: 'Architecture Layers' },
    { id: 'proof', label: 'Case Proof' },
    { id: 'faqs', label: 'FAQs' },
  ];

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="glow-left" intensity="medium" />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 space-y-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <Link href="/services" className="hover:text-white transition-colors">
            Services
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span className="text-[#54F0E4] font-medium truncate">{service.title}</span>
        </nav>

        {/* Hero Section + Quantified Business Impact Telemetry Strip */}
        <section id="overview" className="space-y-5">
          <div className="space-y-3 max-w-3xl">
            <Eyebrow variant="dark" icon={<Workflow className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              {service.category} · {service.vendor}
            </Eyebrow>

            <MaskLines
              as="h1"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.14]"
            >
              {service.title}
            </MaskLines>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {service.tagline}
            </p>
          </div>

          {/* Section Jump Rail */}
          <div className="flex flex-wrap items-center gap-2">
            {jumpSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-3 py-1.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-slate-200 hover:text-[#54F0E4] transition-colors"
              >
                {sec.label}
              </a>
            ))}
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-white ml-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Services Matrix</span>
            </Link>
          </div>

          {/* Quantified Business Impact Animated Telemetry Strip */}
          {service.businessImpact.length > 0 && (
            <MetricStrip
              items={service.businessImpact.map((impact) => ({
                value: impact.metric,
                label: impact.label,
              }))}
            />
          )}
        </section>

        {/* Main 12-Column Grid with Sticky Conversion Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start border-t border-white/10 pt-8">
          {/* Left Detailed Architecture & Capabilities */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            <div className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Executive Overview &amp; Architecture Strategy
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                {service.fullDescription || service.shortDescription}
              </p>
            </div>

            {/* 2x2 Capabilities Breakdown */}
            <div id="capabilities" className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Enterprise Delivery Capabilities
              </h3>
              {service.capabilities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.capabilities.map((cap, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shrink-0" />
                        <h4 className="text-xs sm:text-sm font-bold text-white">{cap.title}</h4>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed pl-3.5 font-normal">
                        {cap.desc}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Challenges vs Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Challenges Addressed</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {service.businessProblems.map((prob, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0 mt-1.5" />
                      <span>{prob}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#54F0E4]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Architectural Advantages</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-200">
                  {service.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Engineering Architecture Modules with Atmospheric Fingerprint Backdrop */}
            <div
              id="architecture"
              className="relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4"
            >
              <FingerprintRidgeArt />
              <div className="relative z-10 space-y-1">
                <span className="text-xs font-mono uppercase tracking-wider text-[#54F0E4]">
                  Technical Engineering Layers
                </span>
                <h3 className="text-lg font-bold text-white">Solution Architecture Modules</h3>
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {service.architectureModules.map((mod, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="text-xs font-mono text-[#54F0E4]">0{idx + 1}</div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">{mod.title}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{mod.description}</p>
                    </div>
                    {mod.highlights && mod.highlights.length > 0 && (
                      <div className="pt-2 border-t border-white/10 flex flex-wrap gap-1">
                        {mod.highlights.slice(0, 3).map((h, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-white/[0.05] text-xs text-slate-200"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Target Sectors & Technology Fabric */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-white uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Target Vertical Sectors</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {service.targetIndustries.map((ind, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-xs font-medium text-slate-200"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.08] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-white uppercase tracking-wider">
                  <Cpu className="w-3.5 h-3.5 text-[#54F0E4]" />
                  <span>Interconnected Technology Fabric</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from(
                    new Set([...service.technologies, ...service.integrationPillars])
                  ).map((pillar, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-md bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-xs text-[#54F0E4] font-medium"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Restored Sticky Right Column Conversion Form */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
            <ContactForm defaultService={service.title} />
          </aside>
        </section>

        <SpatialDivider />

        {/* Proof, Case Studies & FAQs */}
        <section id="proof" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Related Case Studies &amp; Proof</h2>
              <Link
                href="/case-study"
                className="text-xs font-semibold text-[#54F0E4] hover:underline"
              >
                View all →
              </Link>
            </div>

            {displayCaseStudies.length > 0 ? (
              <div className="space-y-3">
                {displayCaseStudies.map((cs) => (
                  <Link
                    key={cs.id}
                    href={`/case-study/${cs.slug}`}
                    className="block p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-1.5"
                  >
                    <div className="text-xs font-semibold text-[#54F0E4]">
                      {cs.client || cs.category || 'Enterprise Study'}
                    </div>
                    <div className="text-sm font-bold text-white">{cs.title}</div>
                    {cs.modulesDeployed && (
                      <div className="text-xs text-slate-400">{cs.modulesDeployed}</div>
                    )}
                  </Link>
                ))}
              </div>
            ) : (
              spotlightTestimonial && (
                <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#54F0E4]">
                    <Quote className="w-3.5 h-3.5" />
                    <span>{spotlightTestimonial.client}</span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    {spotlightTestimonial.quoteTitle}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    &ldquo;{spotlightTestimonial.quote}&rdquo;
                  </p>
                  <div className="text-xs text-slate-400">{spotlightTestimonial.role}</div>
                </div>
              )
            )}
          </div>

          <div id="faqs" className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-bold text-white">Frequently Asked Questions</h2>
            <ServiceFaqAccordion faqs={service.faqs} />
          </div>
        </section>

        {/* Adjacent Related Services */}
        {relatedServices.length > 0 && (
          <section className="border-t border-white/10 pt-8 space-y-4">
            <h2 className="text-xl font-bold text-white">
              Related {service.familyTitle} Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-1.5 block"
                >
                  <div className="text-sm font-bold text-white">{rel.title}</div>
                  <p className="text-xs text-slate-400 line-clamp-2">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <ConsultationSection serviceSlug={service.slug} />
      </main>
    </div>
  );
}
