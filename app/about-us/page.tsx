import Link from 'next/link';
import Image from 'next/image';
import { Award, Building2, CheckCircle2, Compass, ExternalLink } from 'lucide-react';
import { trustSignals } from '@/data/company';
import { ACCREDITATIONS } from '@/data/accreditations';
import { MilestoneTimeline } from '@/components/MilestoneTimeline';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { ConsultationSection } from '@/components/ConsultationSection';
import { AtmosphericBackground, SpatialDivider } from '@/components/brand';
import { MetricStrip, PageIntro, SectionHeader } from '@/components/system';

export const metadata = {
  alternates: { canonical: "/about-us" },
  title: 'Our Story & Global Enterprise Vision | Ink IT Solutions',
  description:
    'Founded in Melbourne in 2014, INK IT Solutions is an SAP Gold Partner with delivery teams across Australia, India, the Middle East, the United States, Malaysia, and Singapore.',
};

const CORE_PRINCIPLES = [
  {
    title: 'Clean Core Discipline',
    desc: 'Zero unnecessary modifications to the ERP core. Extensions live side-by-side on SAP BTP so cloud upgrades run without core conflicts.',
  },
  {
    title: 'Agile Time-to-Value',
    desc: 'Pre-built accelerators and SAP-qualified partner packages compress implementation cycles into predictable delivery waves.',
  },
  {
    title: 'Global Delivery, Local Advisory',
    desc: 'Senior architectural oversight in Melbourne and regional hubs backed by Competency Centres across Australia, Malaysia, and India.',
  },
];

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen bg-[#fcfbf9] text-[#18181b] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" intensity="medium" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 space-y-16 sm:space-y-12">
        <PageIntro
          align="left"
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
          eyebrow="Founded in Melbourne, Australia · 2014"
          eyebrowIcon={<Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />}
          title="SAP, PeopleSoft & Enterprise Cloud Engineering Since 2014"
          description="We are a global IT consulting partner specialising in SAP S/4HANA, SuccessFactors, CX, PeopleSoft, and BTP. Enterprise technology should bring operational clarity, not maintenance debt."
        />

        {/* Animated Verified Company Metrics */}
        <MetricStrip
          items={trustSignals.stats.map((s) => ({
            value: s.value,
            label: s.label,
          }))}
        />

        {/* Mission & Core Engineering Principles — Editorial 12-Col Split (Avoids Repetitive 3-Card Row) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <SectionHeader
              eyebrow="Guiding Philosophy"
              eyebrowIcon={<Compass className="w-3.5 h-3.5 text-[#22A9A2]" />}
              title="Built on Rigorous Craftsmanship and Human Empathy"
              className="border-b-0 pb-0"
            />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Enterprise software often creates complexity and friction. At INK IT Solutions, our mission is to reverse that dynamic by delivering clean-core modular architectures that eliminate technical debt for end customers and employees alike.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs">
              <Link href="/services" className="font-semibold text-[#00857b] hover:underline">
                Explore Services →
              </Link>
              <Link href="/gcc" className="font-semibold text-slate-600 hover:text-slate-900">
                Global Delivery CoE →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200 rounded-md bg-white border border-slate-200 px-5 sm:px-6">
            {CORE_PRINCIPLES.map((item, idx) => (
              <div key={idx} className="py-4 sm:py-5 flex items-start gap-3.5">
                <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <SpatialDivider />

        {/* Interactive Milestone Timeline */}
        <section className="relative z-10">
          <MilestoneTimeline />
        </section>

        <SpatialDivider />

        {/* Accreditations & Partnerships */}
        <section className="space-y-6">
          <SectionHeader
            eyebrow="Industry Credentials"
            eyebrowIcon={<Award className="w-3.5 h-3.5 text-[#22A9A2]" />}
            title="Accreditations &amp; Partner Standings"
            description="Independently audited security posture and verified SAP and Oracle consulting credentials."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACCREDITATIONS.map((acc) => (
              <a
                key={acc.id}
                href={acc.destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white hover:bg-slate-50/80 border border-slate-200 hover:border-[#22A9A2]/50 shadow-xs transition-all flex flex-col justify-between gap-3 group"
              >
                <div className="h-12 w-full bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center px-3 py-1.5">
                  <Image
                    src={acc.badgeSrc}
                    alt={acc.badgeAlt}
                    width={acc.badgeWidth}
                    height={acc.badgeHeight}
                    className="max-h-7 w-auto object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-[#00857b] transition-colors">
                      {acc.title}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600">{acc.factLine}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Global Offices Map */}
        <section>
          <GlobalOfficesMap />
        </section>

        <ConsultationSection />
      </div>
    </div>
  );
}
