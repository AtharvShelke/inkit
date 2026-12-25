import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  GitBranch,
  Layers,
  Quote,
  Workflow,
} from 'lucide-react';
import {
  AtmosphericBackground,
  Eyebrow,
  SpatialDivider,
} from '@/components/brand';
import { MaskLines } from '@/components/motion';
import { ContactForm } from '@/components/ContactForm';
import { ConsultationSection } from '@/components/ConsultationSection';
import { ServiceFaqAccordion } from '@/components/services/ServiceFaqAccordion';
import {
  ArchitectureBlueprint,
  BeforeAfterFlow,
  CapabilityShowcase,
  conciseCaseHeadline,
  conciseExcerpt,
  EcosystemMap,
  extractVerifiedMetrics,
  getDomainTheme,
  MetricChart,
  ProcessTimeline,
  ProgressiveDisclosure,
} from '@/components/visuals';
import {
  getAllServicesEnriched,
  getPublishedCaseStudies,
  getPublishedTestimonials,
  getServiceBySlugFromCMS,
  SAP_ACTIVATE_STAGES,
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
    alternates: { canonical: `/services/${slug}` },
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

  const theme = getDomainTheme(service.category, service.familyId);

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
    { id: 'transformation', label: 'Challenge → Outcome' },
    { id: 'capabilities', label: 'Capabilities' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'roadmap', label: 'Delivery' },
    { id: 'ecosystem', label: 'Ecosystem' },
    { id: 'proof', label: 'Proof' },
    { id: 'contact', label: 'Talk to Us' },
  ];

  return (
    <div className="relative min-h-screen bg-[#F7F8FA] text-[#0B1924] overflow-x-hidden">
      <AtmosphericBackground variant="glow-left" intensity="subtle" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 space-y-16 sm:space-y-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
        >
          <Link href="/" className="hover:text-[#0B1924] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <Link href="/services" className="hover:text-[#0B1924] transition-colors">
            Services
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-[#08766E] font-medium truncate">{service.title}</span>
        </nav>

        {/* 1. Primary Hero + Verified Metrics */}
        <section id="overview" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <Eyebrow variant="light" icon={<Workflow className="w-3.5 h-3.5 text-[#22A9A2]" />}>
                {service.category} · {service.vendor}
              </Eyebrow>

              <MaskLines
                as="h1"
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#0B1924] tracking-tight leading-[1.08]"
              >
                {service.title}
              </MaskLines>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {service.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#08766E] hover:bg-[#065E57] text-white text-sm font-semibold transition-colors shadow-xs"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Services</span>
              </Link>
            </div>
          </div>

          {/* Sticky / Scannable Jump Rail */}
          <nav
            aria-label="Page sections"
            className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200/80 scrollbar-none"
          >
            {jumpSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#08766E] border-b-2 border-transparent hover:border-[#22A9A2] whitespace-nowrap transition-colors shrink-0"
              >
                {sec.label}
              </a>
            ))}
          </nav>

          {/* Verified Business Impact Animated Chart Strip */}
          {service.businessImpact.length > 0 && (
            <MetricChart items={service.businessImpact} />
          )}
        </section>

        {/* 2. Transformation Comparison: Challenges → Outcomes */}
        {(service.businessProblems.length > 0 || service.benefits.length > 0) && (
          <section id="transformation" className="space-y-6 scroll-mt-28">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1924] tracking-tight">
                From operational friction to governed outcomes
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {theme.storySubtitle}
              </p>
            </div>

            <BeforeAfterFlow
              challenges={service.businessProblems}
              outcomes={service.benefits}
              serviceTitle={service.title}
            />
          </section>
        )}

        <SpatialDivider />

        {/* 3. Interactive Core Capabilities Showcase */}
        <section id="capabilities" className="space-y-6 scroll-mt-28">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1924] tracking-tight">
              Core delivery capabilities
            </h2>
          </div>

          <CapabilityShowcase
            capabilities={service.capabilities}
            features={service.features}
            theme={theme}
            serviceTitle={service.title}
          />
        </section>

        {/* 4. Architectural Layers */}
        {service.architectureModules.length > 0 && (
          <section id="architecture" className="scroll-mt-28">
            <ArchitectureBlueprint
              modules={service.architectureModules}
              title={`${service.title} architecture`}
            />
          </section>
        )}

        {/* 5. Animated Delivery Roadmap (SAP Activate 7-Stage) */}
        <section id="roadmap" className="space-y-4 scroll-mt-28">
          <ProcessTimeline
            stages={SAP_ACTIVATE_STAGES}
            heading="Predictable execution with SAP Activate"
          />
        </section>

        <SpatialDivider />

        {/* 6. Technology & Industry Ecosystem */}
        <section id="ecosystem" className="space-y-6 scroll-mt-28">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1924] tracking-tight">
              Connected fabric &amp; vertical applications
            </h2>
          </div>

          <EcosystemMap
            coreLabel={service.title}
            technologies={service.technologies}
            integrationPillars={service.integrationPillars}
            industries={service.targetIndustries}
          />
        </section>

        {/* 7. Progressive Disclosure: Detailed Executive Overview */}
        {(service.fullDescription || service.shortDescription) && (
          <section className="space-y-3">
            <ProgressiveDisclosure
              title={`Full executive overview & strategy for ${service.title}`}
            >
              <p className="max-w-4xl leading-relaxed">
                {service.fullDescription || service.shortDescription}
              </p>
            </ProgressiveDisclosure>
          </section>
        )}

        <SpatialDivider />

        {/* 8. Case Studies & FAQs */}
        <section id="proof" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-28">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1924]">
                Related client outcomes
              </h2>
              <Link
                href="/case-study"
                className="text-xs font-semibold text-[#08766E] hover:underline shrink-0"
              >
                View all →
              </Link>
            </div>

            {displayCaseStudies.length > 0 ? (
              <div className="space-y-3">
                {displayCaseStudies.map((cs) => {
                  const metrics = extractVerifiedMetrics(cs.outcome || '');
                  const headline = conciseCaseHeadline(cs.title, cs.outcome);
                  const summary = conciseExcerpt(cs.clientOverview || cs.modulesDeployed || '', 120);
                  return (
                    <Link
                      key={cs.id}
                      href={`/case-study/${cs.slug}`}
                      className="group block p-5 rounded-xl bg-white hover:bg-[#EFF8F7]/40 border border-slate-200 hover:border-[#22A9A2] transition-all space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono uppercase tracking-wider text-[#08766E] font-semibold">
                          {cs.client || cs.category || 'Enterprise Study'}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#08766E] transition-colors shrink-0" />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0B1924] leading-snug">
                        {headline}
                      </h3>
                      {metrics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {metrics.map((m, mi) => (
                            <span
                              key={mi}
                              className="inline-flex items-baseline gap-1 px-2.5 py-0.5 rounded-full bg-[#EFF8F7] border border-[#22A9A2]/25 text-xs text-slate-700"
                              data-numeric="true"
                            >
                              <strong className="font-mono text-[#08766E]">{m.value}</strong>
                              <span>{m.label}</span>
                            </span>
                          ))}
                        </div>
                      )}
                      {summary && (
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {summary}
                        </p>
                      )}
                    </Link>
                  );
                })}
              </div>
            ) : (
              spotlightTestimonial && (
                <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#08766E]">
                    <Quote className="w-3.5 h-3.5" />
                    <span>{spotlightTestimonial.client}</span>
                  </div>
                  <div className="text-base font-bold text-[#0B1924]">
                    {spotlightTestimonial.quoteTitle}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    &ldquo;{spotlightTestimonial.quote}&rdquo;
                  </p>
                  <div className="text-xs text-slate-500">{spotlightTestimonial.role}</div>
                </div>
              )
            )}
          </div>

          <div id="faqs" className="lg:col-span-6 space-y-4 scroll-mt-28">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1924]">
              Frequently asked questions
            </h2>
            {service.faqs.length > 0 ? (
              <ServiceFaqAccordion faqs={service.faqs} />
            ) : (
              <div className="p-5 rounded-xl bg-white border border-slate-200 text-sm text-slate-600">
                Have specific integration, licensing, or rollout questions about {service.title}? Connect with our architects below.
              </div>
            )}
          </div>
        </section>

        {/* 9. Adjacent Capabilities */}
        {relatedServices.length > 0 && (
          <section className="border-t border-slate-200 pt-10 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#0B1924]">
              Related {service.familyTitle} capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group p-5 rounded-xl bg-white hover:bg-[#EFF8F7]/40 border border-slate-200 hover:border-[#22A9A2] transition-all space-y-2 block"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-bold text-[#0B1924] group-hover:text-[#08766E] transition-colors">
                      {rel.title}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#08766E] shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {rel.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 10. Contextual Conversion Band */}
        <section
          id="contact"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-slate-200 pt-12 scroll-mt-28"
        >
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1924] tracking-tight">
              Plan your {service.title} roadmap
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Speak directly with our senior enterprise architects to assess readiness, clean-core integration patterns, and delivery scope.
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
                <span>SAP Gold Partner &amp; ISO/IEC 27001 certified delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
                <span>Melbourne HQ with global delivery coverage</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm defaultService={service.title} />
          </div>
        </section>

        <ConsultationSection serviceSlug={service.slug} />
      </div>
    </div>
  );
}
