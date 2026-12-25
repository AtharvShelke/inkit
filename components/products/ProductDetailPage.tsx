import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import type { ProductItem } from '@/data/products';
import { getProductStageById } from '@/data/product-stage';
import {
  AtmosphericBackground,
  FingerprintRidgeArt,
  SpatialDivider,
} from '@/components/brand';
import { ConsultationSection } from '@/components/ConsultationSection';
import { PageIntro, SectionHeader } from '@/components/system';
import { MetricChart, ProgressiveDisclosure } from '@/components/visuals';
import { ProductInteractiveExperience } from './ProductInteractiveExperience';

interface ProductDetailPageProps {
  product: ProductItem;
}

const PILLAR_ICONS: Record<string, typeof ShieldCheck> = {
  MessageSquare,
  Cpu,
  Workflow,
  ShieldCheck,
  Layers,
  Zap,
};

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  const stage = getProductStageById(product.id);
  const isSapBlox = product.id === 'sapblox';

  // Omit unverified latency figures per AGENTS.md and product guidelines
  const verifiedSpecs = product.technicalSpecs.filter(
    (spec) => spec.label.toLowerCase() !== 'latency'
  );

  const integrationSpec = verifiedSpecs[0];
  const securitySpec = verifiedSpecs.find((s) =>
    s.label.toLowerCase().includes('security')
  );
  const platformSpec = verifiedSpecs.find(
    (s) =>
      s.label.toLowerCase().includes('compatible') ||
      s.label.toLowerCase().includes('erp')
  );

  const heroAside = (
    <div className="relative overflow-hidden rounded-md bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
      <FingerprintRidgeArt />

      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00857b] font-semibold">
          <Layers className="w-3.5 h-3.5 text-[#22A9A2]" />
          <span>ARCHITECTURE SNAPSHOT</span>
        </span>
        <span className="font-mono text-xs text-slate-500" data-numeric="true">
          Verified {product.verifiedAt}
        </span>
      </div>

      <dl className="relative z-10 divide-y divide-slate-200">
        {integrationSpec && (
          <div className="py-3 first:pt-0 space-y-1">
            <dt className="font-mono text-xs text-slate-500">
              {integrationSpec.label}
            </dt>
            <dd className="text-xs sm:text-sm font-semibold text-slate-900">
              {integrationSpec.value}
            </dd>
          </div>
        )}
        {platformSpec && (
          <div className="py-3 space-y-1">
            <dt className="font-mono text-xs text-slate-500">
              {platformSpec.label}
            </dt>
            <dd className="text-xs sm:text-sm font-semibold text-slate-900">
              {platformSpec.value}
            </dd>
          </div>
        )}
        {securitySpec && (
          <div className="py-3 last:pb-0 space-y-1">
            <dt className="font-mono text-xs text-slate-500">
              {securitySpec.label}
            </dt>
            <dd className="text-xs sm:text-sm font-semibold text-[#00857b]">
              {securitySpec.value}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[#fcfbf9] text-[#18181b] overflow-x-hidden">
      <AtmosphericBackground variant="default" intensity="medium" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 space-y-16">
        {/* 1. Hero Intro + Architecture Snapshot */}
        <PageIntro
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: product.name },
          ]}
          eyebrow={product.badge}
          eyebrowIcon={
            isSapBlox ? (
              <Layers className="w-3.5 h-3.5 text-[#22A9A2]" />
            ) : (
              <Bot className="w-3.5 h-3.5 text-[#22A9A2]" />
            )
          }
          title={`${product.name}: ${product.headline}`}
          description={product.description}
          aside={heroAside}
          actions={
            <>
              <Link
                href={`/contact-us?mode=consultation&solution=${encodeURIComponent(
                  product.name
                )}`}
                className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-white font-semibold text-xs shadow-xs transition-all"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href={`/docs/${product.id}`}
                className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 transition-all"
              >
                <span>Technical Docs</span>
              </Link>
              {product.sourceUrl && (
                <a
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-slate-600 hover:text-[#00857b] transition-colors"
                >
                  <span>SAP PartnerFinder</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </>
          }
        />

        {/* 2. Verified Key Metrics with animated proportional bars */}
        <MetricChart
          items={product.heroMetrics.map((m) => ({
            metric: m.value,
            label: m.label,
          }))}
        />

        <SpatialDivider />

        {/* 3. Interactive Task Walkthrough & SAP Landscape Compatibility */}
        {stage && (
          <>
            <ProductInteractiveExperience product={product} stage={stage} />
            <SpatialDivider />
          </>
        )}

        {/* 4. Core Capabilities */}
        <section aria-labelledby="capabilities-heading" className="space-y-6">
          <SectionHeader
            title={`How ${product.name} Extends Your SAP Core`}
            description={product.summary}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.keyPillars.map((pillar, idx) => {
              return (
                <article
                  key={pillar.title}
                  className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-5 hover:border-[#22A9A2]/50 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono font-semibold text-[#00857b]">
                      0{idx + 1}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 border-t border-slate-200 pt-4">
                    {pillar.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-snug"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <SpatialDivider />

        {/* 5. Technical Specifications (Progressive Disclosure for detailed matrix) */}
        <section aria-labelledby="specs-heading" className="space-y-6">
          <SectionHeader
            title="Technical Specifications"
            description="Verified platform compatibility, security standards, and SAP BTP integration specifications."
          />

          <ProgressiveDisclosure
            eyebrow={`Verified ${product.verifiedAt}`}
            title={`View full ${product.name} technical specification matrix`}
            defaultOpen={false}
          >
            <div className="space-y-5 pt-2">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                Specifications and reported figures are sourced from the{' '}
                <a
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-900 underline decoration-[#22A9A2]/60 underline-offset-4 hover:text-[#00857b]"
                >
                  SAP Partner Profile for INK IT Solutions
                </a>
                , verified on{' '}
                <span className="font-mono text-[#00857b] font-semibold" data-numeric="true">
                  {product.verifiedAt}
                </span>
                .
                {product.technicalSpecs.length > verifiedSpecs.length && (
                  <> Unverified latency figures are omitted pending client verification.</>
                )}
              </p>

              <dl className="border-t border-slate-200 divide-y divide-slate-200">
                {verifiedSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-3.5 items-baseline"
                  >
                    <dt className="sm:col-span-4 font-mono text-xs text-slate-500 uppercase tracking-wider">
                      {spec.label}
                    </dt>
                    <dd
                      className="sm:col-span-8 text-xs sm:text-sm text-slate-900 font-medium"
                      data-numeric="true"
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </ProgressiveDisclosure>
        </section>

        {/* 6. Consultation CTA */}
        <ConsultationSection
          serviceSlug={product.name}
          heading={`Deploy ${product.name} in Your SAP Landscape`}
          description={`Meet with our Senior Enterprise Architects to review ${product.name} integration patterns, SAP BTP prerequisites, and rollout timelines.`}
        />
      </div>
    </div>
  );
}
