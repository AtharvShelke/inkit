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
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 pt-28 sm:pt-32 pb-24 space-y-14 sm:space-y-16">
        
        {/* 1. HERO HEADER */}
        <div className="text-center max-w-4xl mx-auto space-y-4 relative z-10">
          <div>
            <Eyebrow variant="dark" icon={<Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Founded in Melbourne, Australia · 2014
            </Eyebrow>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Our Story: Engineering Precision and Real Enterprise Impact
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl mx-auto">
            We are a global IT consulting company specialising in cutting-edge cloud and enterprise applications with a primary focus on SAP solutions, founded on the principle that digital transformation should bring tangible operational clarity.
          </p>
        </div>

        {/* 2. VERIFIED STATS STRIP — Full-Width Border-Y Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10 py-6 sm:py-8 relative z-10 text-center">
          {trustSignals.stats.map((stat) => (
            <div key={stat.label} className="py-4 md:py-0 px-4 space-y-1.5">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#54F0E4] block tracking-tight font-mono" data-numeric="true">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-300 block font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* 3. MISSION & CORE ARCHITECTURE VALUES */}
        <div className="relative z-10 space-y-8 pt-2">
          <div className="max-w-3xl space-y-2.5">
            <Eyebrow variant="dark" icon={<Compass className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Guiding Philosophy
            </Eyebrow>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Built on Rigorous Craftsmanship and Human Empathy
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Enterprise software often creates complexity and friction. At INK IT Solutions, our mission is to reverse that dynamic—delivering clean-core modular ERP architectures that eliminate technical debt and create intuitive experiences for both end customers and employees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
            <div className="space-y-2.5 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                Clean Core Discipline
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Zero modifications to the SAP core. All business logic and customizations live on SAP BTP to preserve frictionless cloud upgrade paths.
              </p>
            </div>

            <div className="space-y-2.5 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                Agile Time-to-Value
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Pre-built accelerators and SAP-qualified partner packages reduce standard implementation cycles from years to 14–16 weeks.
              </p>
            </div>

            <div className="space-y-2.5 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                Global Delivery, Local Advisory
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Senior architectural oversight from Melbourne and regional hubs, backed by specialized Competency Centres across Australia, Malaysia, and India.
              </p>
            </div>
          </div>
        </div>

        {/* 4. SIGNATURE INTERACTIVE MILESTONE TIMELINE */}
        <div className="relative z-10 border-t border-white/10 pt-10 sm:pt-14">
          <MilestoneTimeline />
        </div>

        {/* 5. CERTIFICATIONS & ACCREDITATIONS DETAIL */}
        <div className="space-y-8 relative z-10 border-t border-white/10 pt-10 sm:pt-14">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <div className="flex items-center justify-center gap-2">
              <Award className="w-4 h-4 text-[#22A9A2]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#54F0E4]">
                Industry Credentials
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Accreditations &amp; Global Trust Signals
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              Certified delivery standards audited and approved by global leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACCREDITATIONS.map((item) => (
              <a
                key={item.id}
                href={item.destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/50 hover:bg-white/[0.04] flex flex-col justify-between group transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="h-10 w-full flex items-center justify-start bg-white/95 rounded-lg px-3 py-1">
                    <Image
                      src={item.badgeSrc}
                      alt={item.badgeAlt}
                      width={item.badgeWidth}
                      height={item.badgeHeight}
                      className="max-h-7 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#54F0E4] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-300 font-normal leading-relaxed mt-1">
                      {item.factLine}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#22A9A2] font-semibold group-hover:text-[#54F0E4]">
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
