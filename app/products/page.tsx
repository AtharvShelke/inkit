import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react';
import { productsData } from '@/data/products';
import { AtmosphericBackground, FingerprintRidgeArt, SpatialDivider } from '@/components/brand';
import { ConsultationSection } from '@/components/ConsultationSection';
import { MetricStrip, PageIntro, SectionHeader } from '@/components/system';

export const metadata = {
  title: 'Enterprise Products & Accelerators | ChatInk & SAPBlox | INK IT Solutions',
  description:
    'Explore ChatInk conversational AI for SAP SuccessFactors, SAPBlox cryptographic master-data ledger for S/4HANA, and SAP-qualified partner packages.',
};

export default function ProductsPage() {
  const chatink = productsData.find((p) => p.id === 'chatink') || productsData[0];
  const sapblox = productsData.find((p) => p.id === 'sapblox') || productsData[1];

  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="default" intensity="medium" />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 space-y-10">
        <PageIntro
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Products' }]}
          eyebrow="Proprietary SAP BTP Products"
          eyebrowIcon={<Bot className="w-3.5 h-3.5 text-[#22A9A2]" />}
          title="Enterprise Software Built for SAP Landscapes"
          description="Purpose-built conversational AI and cryptographic master-data governance products engineered on SAP BTP to eliminate manual workflows without modifying your ERP core."
          actions={
            <>
              <Link
                href="/contact-us?mode=consultation&solution=ChatInk"
                className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] font-semibold text-xs shadow-[0_0_20px_rgba(34,169,162,0.3)] transition-all"
              >
                <span>Schedule Product Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/services/premium-packaged-solutions"
                className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-semibold text-white transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#54F0E4]" />
                <span>Packaged Solutions</span>
              </Link>
            </>
          }
        />

        {/* Product 1: ChatInk — Asymmetric Split + Architecture Workflow */}
        {chatink && (
          <section className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <FingerprintRidgeArt />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/35 text-[#54F0E4] font-semibold">
                    <Bot className="w-3.5 h-3.5" />
                    {chatink.badge}
                  </span>
                  <span className="text-slate-400">Target: HR &amp; Employee Self-Service Teams</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {chatink.name}: {chatink.headline}
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {chatink.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 space-y-1">
                    <div className="text-xs font-mono text-amber-300">PROBLEM SOLVED</div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Eliminates repetitive HR helpdesk queues for leave balances, payslips, and manager approvals.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 space-y-1">
                    <div className="text-xs font-mono text-[#54F0E4]">INTEGRATIONS</div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      SAP SuccessFactors EC, SAP BTP, Microsoft Teams, Slack, and enterprise OAuth2 SSO.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/products/chatink"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold"
                  >
                    <span>Explore ChatInk Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/docs/chatink"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-semibold text-[#54F0E4]"
                  >
                    <span>Technical Docs</span>
                  </Link>
                  {chatink.sourceUrl && (
                    <a
                      href={chatink.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white"
                    >
                      <span>SAP PartnerFinder</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#54F0E4]">
                    Two-Way Conversational Flow
                  </div>
                  <ol className="space-y-2.5 text-xs text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <span className="font-mono text-[#54F0E4] font-bold">01</span>
                      <span>Employee asks or submits leave/HR request in natural language.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-mono text-[#54F0E4] font-bold">02</span>
                      <span>ChatInk validates role permissions &amp; balances in SuccessFactors via SAP BTP.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-mono text-[#54F0E4] font-bold">03</span>
                      <span>Manager receives instant interactive approval prompt and transaction commits live.</span>
                    </li>
                  </ol>
                </div>

                {chatink.keyPillars && (
                  <div className="space-y-1.5">
                    {chatink.keyPillars.slice(0, 3).map((pillar, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22A9A2] shrink-0 mt-0.5" />
                        <span>{pillar.title}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {chatink.heroMetrics && chatink.heroMetrics.length > 0 && (
              <div className="relative z-10">
                <MetricStrip
                  items={chatink.heroMetrics.map((m) => ({ value: m.value, label: m.label }))}
                />
              </div>
            )}
          </section>
        )}

        {/* Product 2: SAPBlox — Cryptographic Master Data Ledger */}
        {sapblox && (
          <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 font-semibold">
                    <Lock className="w-3.5 h-3.5" />
                    {sapblox.badge}
                  </span>
                  <span className="text-slate-400">
                    Target: Finance, Procurement &amp; Master Data Governance
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {sapblox.name}: {sapblox.headline}
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {sapblox.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/products/sapblox"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold"
                  >
                    <span>Explore SAPBlox Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/docs/sapblox"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-xs font-semibold text-[#54F0E4]"
                  >
                    <span>Technical Docs</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 p-4 rounded-xl bg-black/50 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#54F0E4]">
                  <Database className="w-3.5 h-3.5" />
                  <span>Master Data Verification Scope</span>
                </div>
                <div className="divide-y divide-white/10 text-xs">
                  <div className="py-2 flex items-center justify-between gap-2">
                    <span className="text-slate-300">Vendor &amp; Bank Detail Integrity</span>
                    <span className="font-mono text-[#54F0E4]">Immutable Hash</span>
                  </div>
                  <div className="py-2 flex items-center justify-between gap-2">
                    <span className="text-slate-300">ERP Integration Layer</span>
                    <span className="font-mono text-white">SAP S/4HANA &amp; BTP</span>
                  </div>
                  <div className="py-2 flex items-center justify-between gap-2">
                    <span className="text-slate-300">Audit &amp; Fraud Prevention</span>
                    <span className="font-mono text-white">Cryptographic Sign-off</span>
                  </div>
                </div>
              </div>
            </div>

            {sapblox.heroMetrics && sapblox.heroMetrics.length > 0 && (
              <MetricStrip
                items={sapblox.heroMetrics.map((m) => ({ value: m.value, label: m.label }))}
              />
            )}
          </section>
        )}

        <SpatialDivider />

        {/* Packaged Accelerators Cross-Link */}
        <section className="space-y-6">
          <SectionHeader
            eyebrow="SAP-Qualified Packages"
            eyebrowIcon={<Layers className="w-3.5 h-3.5 text-[#22A9A2]" />}
            title="Pre-Configured Transformation Accelerators"
            description="Fixed-scope packaged solutions engineered to reduce rollout risk across workforce payroll and PeopleSoft regression testing."
            action={
              <Link
                href="/services/premium-packaged-solutions"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#54F0E4] hover:underline"
              >
                <span>View all packaged solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/services/premium-packaged-solutions"
              className="p-5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-2 block"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#54F0E4]">HR IMPRINT</span>
                <Cpu className="w-3.5 h-3.5 text-[#22A9A2]" />
              </div>
              <h3 className="text-base font-bold text-white">
                SAP Qualified Partner-Packaged HR Solution
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                End-to-end SAP SuccessFactors workforce and payroll transformation engineered for predictable 14-week deployments.
              </p>
            </Link>

            <Link
              href="/services/premium-packaged-solutions"
              className="p-5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 hover:border-[#38BDF8]/40 transition-all space-y-2 block"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#38BDF8]">PEOPLESOFT PTF</span>
                <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" />
              </div>
              <h3 className="text-base font-bold text-white">
                PeopleSoft Pre-Built Automated Testing Framework
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Eliminate manual regression bottlenecks across Campus Solutions and PeopleSoft HCM updates with pre-configured PTF suites.
              </p>
            </Link>
          </div>
        </section>

        <ConsultationSection />
      </main>
    </div>
  );
}
