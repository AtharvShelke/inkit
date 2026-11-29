import Link from 'next/link';
import { getProductById } from '@/data/products';
import { notFound } from 'next/navigation';
import { CheckCircle2, Lock, Database, ArrowRight } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { AtmosphericBackground, FingerprintRidgeArt } from '@/components/brand';
import { MetricStrip, PageIntro, SectionHeader } from '@/components/system';
import { ConsultationSection } from '@/components/ConsultationSection';

export const metadata = {
  title: 'SAPBlox | Blockchain Master Data Ledger for SAP | INK IT Solutions',
  description:
    'SAPBlox connects SAP S/4HANA to distributed cryptographic ledgers, providing immutable master record verification and fraud prevention.',
};

export default function SapBloxPage() {
  const product = getProductById('sapblox');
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
          eyebrowIcon={<Lock className="w-3.5 h-3.5 text-[#38E8C6]" />}
          title={product.headline}
          description={product.description}
          actions={
            <>
              <Link
                href="/docs/sapblox"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold shadow-[0_0_15px_rgba(34,169,162,0.3)] transition-all cursor-pointer"
              >
                <span>Read Technical Documentation</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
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
            <section className="space-y-4">
              <SectionHeader
                eyebrow="Architecture Workflow"
                title="Cryptographic Consensus &amp; ERP Synchronization"
                description="SAPBlox allows enterprises to validate customer, vendor, asset, and material master records on an immutable ledger before transactions are committed to SAP S/4HANA."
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

            <section className="space-y-4">
              <SectionHeader
                eyebrow="Capabilities"
                title="Core Capabilities &amp; Use Cases"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {product.keyPillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-2 flex flex-col"
                  >
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-[#22A9A2] shrink-0" />
                      <h3 className="text-xs sm:text-sm font-bold text-white">{pillar.title}</h3>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                    <div className="space-y-1 pt-2 border-t border-white/[0.06] mt-auto">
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

            <section className="space-y-3">
              <SectionHeader
                eyebrow="Specifications"
                title="Technical Specifications &amp; Compatibility"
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

            <section className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                Explore complementary solutions:{' '}
                <Link
                  href="/services/sap-s-4-hana"
                  className="text-[#54F0E4] hover:underline font-medium"
                >
                  SAP S/4HANA Transformation
                </Link>
                {' · '}
                <Link
                  href="/products/chatink"
                  className="text-[#54F0E4] hover:underline font-medium"
                >
                  ChatInk Conversational AI
                </Link>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
            <ContactForm defaultService="SAPBlox (Blockchain SAP Connector)" />
          </div>
        </div>
      </div>

      <ConsultationSection />
    </div>
  );
}
