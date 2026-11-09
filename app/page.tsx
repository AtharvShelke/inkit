import Link from 'next/link';
import { 
  ArrowRight, 
  Users
} from 'lucide-react';
import { ArchitecturalHero } from '@/components/ArchitecturalHero';
import { ArchitecturalTicker } from '@/components/ArchitecturalTicker';
import { ClientProofWall } from '@/components/ClientProofWall';
import { KineticAboutOverview } from '@/components/KineticAboutOverview';
import { ArchitectureExplorer } from '@/components/ArchitectureExplorer';
import { ServicesExplorer } from '@/components/ServicesExplorer';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { IndustriesExplorer } from '@/components/IndustriesExplorer';
import { CaseStudiesShowcase } from '@/components/CaseStudiesShowcase';
import { ChatInkSimulator } from '@/components/ChatInkSimulator';
import { RoiCalculator } from '@/components/RoiCalculator';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { ConsultationSection } from '@/components/ConsultationSection';

export default function HomePage() {
  const marqueePillars = [
    'SAP S/4HANA Clean Core Migration',
    'SAP Joule Generative AI Workflows',
    'ChatINK 2-Way Enterprise SMS',
    'SAPBlox BTP Blockchain Connector',
    'SAP Gold Partner 2025 Maturity Award',
    'Oracle PeopleSoft HCM CoE',
    'ISO/IEC 27001:2022 Certified',
    '10 Global Delivery Centers (Follow-The-Sun)',
    '12+ Years Enterprise Consulting Excellence'
  ];

  return (
    <div className="relative bg-transparent text-[#18181b]">
      {/* 1. ARCHITECTURAL HERO: CLEAN CORE PIPELINE VISUALIZER */}
      <ArchitecturalHero />

      {/* 2. ARCHITECTURAL BUS TICKER */}
      <ArchitecturalTicker items={marqueePillars} />

      {/* 3. VERIFIED CLIENT PROOF WALL WITH DEPTH-OF-FIELD DRIFT */}
      <ClientProofWall />

      {/* 4. BUSINESS APPROACH: SCROLL-SCRUBBED KINETIC OVERVIEW */}
      <KineticAboutOverview />

      {/* 5. INTERACTIVE SYSTEM ARCHITECTURE EXPLORER */}
      <section 
        id="architecture"
        className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <ArchitectureExplorer />
      </section>

      {/* 6. SIGNATURE SERVICES EXPLORER (PINNED SPLIT INSPECTOR) */}
      <ServicesExplorer />

      {/* 7. SIGNATURE PROCESS TIMELINE (HOW WE WORK) */}
      <ProcessTimeline />

      {/* 8. SIGNATURE INDUSTRIES FOCUS EXPLORER */}
      <IndustriesExplorer />

      {/* 9. PROPRIETARY PRODUCTS SHOWCASE: CHATINK LAB */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <ChatInkSimulator />
      </section>

      {/* 10. ENTERPRISE ROI CALCULATOR WORKBENCH */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <RoiCalculator />
      </section>

      {/* 11. SIGNATURE CASE STUDIES TRANSFORMATION DOSSIER */}
      <CaseStudiesShowcase />

      {/* 12. GLOBAL COMPETENCY CENTRE HIGHLIGHT */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl bg-white border border-black/[0.08] p-8 sm:p-12 shadow-[0_12px_36px_-8px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
                <Users className="w-3.5 h-3.5" />
                <span>Global Competency Centre (GCC)</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181b] tracking-tight">
                Nurturing the Next Generation of Global Technology Professionals
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                Operating across Australia, Malaysia, and India, our GCC initiative provides high-rigor mentorship, sponsored SAP &amp; cloud certifications, and real-world project deployments over a 2+ year trajectory through the <strong className="text-slate-900 font-semibold">Young Talent Program (YTP)</strong> and <strong className="text-slate-900 font-semibold">Discoverr.AI Startup Incubation</strong>.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link
                href="/gcc"
                className="group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00a397] hover:bg-[#00857b] text-white font-semibold text-xs tracking-wide transition-all shadow-[0_4px_16px_rgba(0,163,151,0.25)] text-center cursor-pointer"
              >
                <span>Explore GCC Programs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/gcc#apply"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-black/[0.1] text-slate-800 font-semibold text-xs tracking-wide transition-all shadow-2xs text-center cursor-pointer"
              >
                <span>Join Talent Community</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 13. GLOBAL OFFICES & DELIVERY NETWORK */}
      <section 
        id="global-network"
        className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <GlobalOfficesMap />
      </section>

      {/* 14. EXECUTIVE CONSULTATION (CLOSING ACTION & PIPELINE RESOLUTION) */}
      <ConsultationSection />
    </div>
  );
}
