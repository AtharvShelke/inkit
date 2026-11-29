import Link from 'next/link';
import {
  ExternalLink,
  Bot,
  ShieldCheck,
  Zap,
  Workflow,
  Lock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProductById } from '@/data/products';
import { ContactForm } from '@/components/ContactForm';
import { AtmosphericBackground, FingerprintRidgeArt } from '@/components/brand';
import { MetricStrip, PageIntro, SectionHeader } from '@/components/system';
import { ConsultationSection } from '@/components/ConsultationSection';

export const metadata = {
  title: 'ChatInk | Conversational AI for SAP SuccessFactors | INK IT Solutions',
  description:
    'ChatInk is listed by SAP as a two-way conversational AI app for SAP SuccessFactors.',
};

export default function ChatInkPage() {
  const product = getProductById('chatink');
  if (!product) notFound();

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 space-y-10">
        <PageIntro
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: product.name },
          ]}
          eyebrow={product.badge}
          eyebrowIcon={<Bot className="w-3.5 h-3.5 text-[#38E8C6]" />}
          title={`${product.name}: ${product.tagline}`}
          description={`${product.description} Engineered natively on SAP Business Technology Platform (BTP) to automate candidate engagement, interview scheduling, and HR workflow approvals inside SAP SuccessFactors.`}
          actions={
            <>
              <a
                href={product.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold shadow-[0_0_15px_rgba(34,169,162,0.3)] transition-all cursor-pointer"
              >
                <span>SAP Partner Finder Profile</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <Link
                href="/docs/chatink"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-semibold text-[#54F0E4] hover:text-white transition-all cursor-pointer"
              >
                <span>Technical Documentation</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#54F0E4]" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-semibold text-slate-200 transition-all cursor-pointer"
              >
                <span>All Products</span>
              </Link>
            </>
          }
          aside={
            <div className="hidden lg:flex items-center justify-end relative w-40 h-40 opacity-45 pointer-events-none text-[#38E8C6]">
              <FingerprintRidgeArt />
            </div>
          }
        />

        <MetricStrip items={product.heroMetrics} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-2">
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Value Highlights */}
            <section className="space-y-4">
              <SectionHeader
                eyebrow="Target Users &amp; Business Impact"
                eyebrowIcon={<ShieldCheck className="w-3.5 h-3.5 text-[#38E8C6]" />}
                title="Built for High-Volume Talent &amp; HR Teams"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
                  <Zap className="w-4 h-4 text-[#22A9A2]" />
                  <h3 className="text-xs sm:text-sm font-bold text-white">Zero Ticket Latency</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Instant two-way SMS and chat responses for recruiting, leave, and onboarding queries 24/7.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
                  <Workflow className="w-4 h-4 text-[#54F0E4]" />
                  <h3 className="text-xs sm:text-sm font-bold text-white">Two-Way Actions</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Confirm interviews, trigger approvals, and log candidate replies directly in SuccessFactors.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
                  <Lock className="w-4 h-4 text-[#38E8C6]" />
                  <h3 className="text-xs sm:text-sm font-bold text-white">SAP RBAC Native</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Strictly adheres to SuccessFactors role-based permissions and ISO/IEC 27001:2022 controls.
                  </p>
                </div>
              </div>
            </section>

            {/* Architecture Flow */}
            <section className="space-y-4">
              <SectionHeader
                eyebrow="How It Works"
                title="End-to-End SAP BTP Orchestration"
              />
              <div className="space-y-2">
                {product.architecturePoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/10"
                  >
                    <span
                      className="w-5 h-5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-[#54F0E4] flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5"
                      data-numeric="true"
                    >
                      {idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Product Pillars */}
            <section className="space-y-4">
              <SectionHeader
                eyebrow="Capabilities"
                title="Core Features &amp; Enterprise Integrations"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {product.keyPillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-2.5 flex flex-col"
                  >
                    <h3 className="text-xs sm:text-sm font-bold text-white">{pillar.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{pillar.description}</p>
                    <div className="space-y-1.5 pt-2 border-t border-white/[0.06] mt-auto">
                      {pillar.points.map((pt, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Specifications */}
            <section className="space-y-3">
              <SectionHeader
                eyebrow="Specifications"
                title="Technical Compatibility &amp; Security"
              />
              <div className="rounded-xl bg-white/[0.02] border border-white/10 overflow-hidden">
                <dl className="divide-y divide-white/[0.08]">
                  {product.technicalSpecs.map((spec, i) => (
                    <div
                      key={i}
                      className="px-4 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm"
                    >
                      <dt className="font-semibold text-slate-400">{spec.label}</dt>
                      <dd
                        className="sm:col-span-2 text-[#54F0E4] font-mono text-xs sm:text-sm"
                        data-numeric="true"
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            {/* Related Solutions */}
            <section className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                Explore complementary solutions:{' '}
                <Link
                  href="/services/sap-successfactors"
                  className="text-[#54F0E4] hover:underline font-medium"
                >
                  SAP SuccessFactors Advisory
                </Link>
                {' · '}
                <Link
                  href="/products/sapblox"
                  className="text-[#54F0E4] hover:underline font-medium"
                >
                  SAPBlox Master Data Ledger
                </Link>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
            <ContactForm defaultService="ChatInk (Conversational AI for SAP SuccessFactors)" />
          </div>
        </div>
      </div>

      <ConsultationSection />
    </div>
  );
}
