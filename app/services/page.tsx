import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import {
  AtmosphericBackground,
  Eyebrow,
  FingerprintRidgeArt,
  SpatialDivider,
} from '@/components/brand';
import { HeroOrbitFallback } from '@/components/brand/HeroOrbitFallback';
import { MaskLines } from '@/components/motion';
import { IndustriesExplorer } from '@/components/IndustriesExplorer';
import { ConsultationSection } from '@/components/ConsultationSection';
import { ServicesCatalogClient } from '@/components/services/ServicesCatalogClient';
import { getAllServicesEnriched, SAP_ACTIVATE_STAGES } from '@/lib/content';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { ACCREDITATIONS } from '@/data/accreditations';

export const instant = false;

export const metadata = {
  title: 'Services & Architecture Matrix | INK IT Solutions',
  description:
    'Architecting resilient, clean-core SAP ecosystems, hyper-personalized commerce, PeopleSoft platforms, and enterprise AI designed for operational velocity.',
};

async function ServicesCatalogLoader() {
  const services = await getAllServicesEnriched();
  return <ServicesCatalogClient initialServices={services} />;
}

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="default" intensity="medium" />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 space-y-10">
        {/* Architectural Panoramic Hero with Orbital Visual Accent */}
        <section className="relative z-10 border-b border-white/[0.08] pb-8 sm:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 xl:col-span-8 space-y-4">
              <Eyebrow variant="dark" icon={<Workflow className="w-3.5 h-3.5 text-[#22A9A2]" />}>
                Enterprise Engineering &amp; Advisory
              </Eyebrow>

              <MaskLines
                as="h1"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.12]"
              >
                Services &amp; Architecture Matrix
              </MaskLines>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-3xl">
                Architecting resilient, clean-core SAP ecosystems, PeopleSoft centers of excellence, hyper-personalized commerce, and sovereign enterprise AI designed for sustained operational velocity.
              </p>

              {/* Verified Trust & Compliance Rail */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1 text-xs text-slate-300">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shrink-0" />
                  <span className="font-medium text-white">SAP Gold Partner</span>
                  <span className="text-slate-400">CoE</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#54F0E4] shrink-0" />
                  <span className="font-medium text-white">Clean Core</span>
                  <span className="text-slate-400">Side-by-Side BTP</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38E8C6] shrink-0" />
                  <span className="font-medium text-white">ISO/IEC 27001</span>
                  <span className="text-slate-400">ISMS Certified</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/10">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
                  <span className="font-medium text-white">Multi-Cloud Native</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/services/premium-packaged-solutions"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22A9A2] hover:bg-[#12B8AD] text-[#050B17] text-xs font-semibold shadow-[0_0_20px_rgba(34,169,162,0.3)] transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Explore Packaged Accelerators</span>
                </Link>
                <Link
                  href="/contact-us?mode=consultation"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-semibold text-white transition-all"
                >
                  <span>Schedule Architecture Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#54F0E4]" />
                </Link>
              </div>
            </div>

            {/* Right: Restored Orbital Satellite Visualizer */}
            <div className="hidden lg:flex lg:col-span-5 xl:col-span-4 items-center justify-center relative h-[280px]">
              <HeroOrbitFallback />
            </div>
          </div>

          {/* 4 Capability Practice Pillars */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-6">
            {CAPABILITY_FAMILIES.map((fam) => (
              <div
                key={fam.id}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1"
              >
                <div className="text-xs font-mono text-[#54F0E4]">
                  {fam.services.length} Capabilities
                </div>
                <div className="text-sm font-bold text-white">{fam.name}</div>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {fam.services.slice(0, 3).map((s) => s.name).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Live DB-Backed Dual-Mode Service Catalog (Bento Matrix + Split Console) */}
        <section aria-label="Services catalog" className="relative z-10">
          <Suspense
            fallback={
              <div className="p-10 rounded-2xl bg-white/[0.02] border border-white/10 text-center text-sm text-slate-300">
                Loading enterprise service catalog...
              </div>
            }
          >
            <ServicesCatalogLoader />
          </Suspense>
        </section>

        <SpatialDivider />

        {/* Restored Interactive Industry Transformations Explorer */}
        <section aria-label="Industry architectures" className="relative z-10">
          <IndustriesExplorer />
        </section>

        <SpatialDivider />

        {/* SAP Activate Governance Band with Fingerprint Ridge Art Depth */}
        <section className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
          <FingerprintRidgeArt />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <Eyebrow variant="dark">Delivery governance</Eyebrow>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
                SAP Activate 7-Stage Execution Methodology
              </h2>
            </div>
            <Link
              href="/case-study"
              className="text-xs font-semibold text-[#54F0E4] hover:text-white inline-flex items-center gap-1"
            >
              <span>See Outcomes in Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {SAP_ACTIVATE_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="p-3.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 space-y-1.5"
              >
                <div className="text-xs font-mono text-[#54F0E4]">0{stage.step}</div>
                <div className="text-sm font-bold text-white">{stage.phase}</div>
                <p className="text-xs text-slate-300 leading-snug">{stage.headline}</p>
              </div>
            ))}
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-300">
            {ACCREDITATIONS.map((acc) => (
              <span
                key={acc.id}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10"
              >
                <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                <strong className="text-white">{acc.title}</strong>
              </span>
            ))}
          </div>
        </section>

        {/* Restored 3D CtaConvergence + Parallax Blobs Consultation Section */}
        <ConsultationSection />
      </main>
    </div>
  );
}
