import { 
  Building2, 
  Award,
  Compass,
  ExternalLink
} from 'lucide-react';
import { trustSignals } from '@/data/company';
import { ACCREDITATIONS } from '@/data/accreditations';
import { MilestoneTimeline } from '@/components/MilestoneTimeline';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { ConsultationSection } from '@/components/ConsultationSection';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { AtmosphericBackground } from '@/components/brand';
import Image from 'next/image';

export const metadata = {
  title: 'Our Story & Global Enterprise Vision | Ink IT Solutions',
  description: 'Founded in Melbourne in 2014, INK IT Solutions is an SAP Gold Partner with delivery teams across Australia, India, the Middle East, the United States, Malaysia, and Singapore.',
};

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-10 sm:space-y-12">
        
        {/* 1. HERO HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-3 relative z-10">
          <div>
            <Eyebrow variant="dark" icon={<Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Founded in Melbourne, Australia · 2014
            </Eyebrow>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Our Story: Engineering Precision and Real Enterprise Impact
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
            We are a global IT consulting company specialising in cutting-edge cloud and enterprise applications with a primary focus on SAP solutions, founded on the principle that digital transformation should bring tangible operational clarity.
          </p>
        </div>

        {/* 2. VERIFIED STATS STRIP — Full-Width Border-Y Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10 py-4 sm:py-5 relative z-10 text-center">
          {trustSignals.stats.map((stat) => (
            <div key={stat.label} className="py-3 md:py-0 px-4 space-y-1">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#54F0E4] block tracking-tight font-mono" data-numeric="true">
                {stat.value}
              </span>
              <span className="text-xs text-slate-300 block font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* 3. MISSION & CORE ARCHITECTURE VALUES */}
        <div className="relative z-10 space-y-6 pt-1">
          <div className="max-w-2xl space-y-2">
            <Eyebrow variant="dark" icon={<Compass className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Guiding Philosophy
            </Eyebrow>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Built on Rigorous Craftsmanship and Human Empathy
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Enterprise software often creates complexity and friction. At INK IT Solutions, our mission is to reverse that dynamic—delivering clean-core modular ERP architectures that eliminate technical debt and create intuitive experiences for both end customers and employees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/10">
            <div className="space-y-2 p-4 sm:p-5 rounded-2xl bg-[#081322]/60 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                Clean Core Discipline
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Zero modifications to the SAP core. All business logic and customizations live on SAP BTP to preserve frictionless cloud upgrade paths.
              </p>
            </div>

            <div className="space-y-2 p-4 sm:p-5 rounded-2xl bg-[#081322]/60 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                Agile Time-to-Value
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Pre-built accelerators and SAP-qualified partner packages reduce standard implementation cycles from years to 14–16 weeks.
              </p>
            </div>

            <div className="space-y-2 p-4 sm:p-5 rounded-2xl bg-[#081322]/60 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                Global Delivery, Local Advisory
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Senior architectural oversight from Melbourne and regional hubs, backed by specialized Competency Centres across Australia, Malaysia, and India.
              </p>
            </div>
          </div>
        </div>

        {/* 4. SIGNATURE INTERACTIVE MILESTONE TIMELINE */}
        <div className="relative z-10 border-t border-white/10 pt-8 sm:pt-10">
          <MilestoneTimeline />
        </div>

        {/* 5. CERTIFICATIONS & ACCREDITATIONS DETAIL */}
        <div className="space-y-6 relative z-10 border-t border-white/10 pt-8 sm:pt-10">
          <div className="text-center max-w-lg mx-auto space-y-1.5">
            <div className="flex items-center justify-center gap-2">
              <Award className="w-4 h-4 text-[#22A9A2]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#54F0E4]">
                Industry Credentials
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Accreditations &amp; Global Trust Signals
            </h2>
            <p className="text-xs text-slate-400 font-normal">
              Certified delivery standards audited and approved by global leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACCREDITATIONS.map((item) => (
              <a
                key={item.id}
                href={item.destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] flex flex-col justify-between group transition-all duration-200"
              >
                <div className="space-y-3">
                  <div className="h-9 w-full flex items-center justify-start bg-white/95 rounded-lg px-2.5 py-1">
                    <Image
                      src={item.badgeSrc}
                      alt={item.badgeAlt}
                      width={item.badgeWidth}
                      height={item.badgeHeight}
                      className="max-h-6 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#54F0E4] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-300 font-normal leading-relaxed mt-1">
                      {item.factLine}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-2.5 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#22A9A2] font-semibold group-hover:text-[#54F0E4]">
                  <span>View credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 6. GLOBAL FOOTPRINT MAP */}
        <div id="offices" className="relative z-10 pt-4">
          <GlobalOfficesMap />
        </div>

        {/* 7. CONSULTATION SECTION */}
        <div className="relative z-10 pt-4">
          <ConsultationSection />
        </div>

      </div>
    </div>
  );
}
