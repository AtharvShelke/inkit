import { 
  Building2, 
  ShieldCheck, 
  Award
} from 'lucide-react';
import { trustSignals } from '@/data/company';
import { MilestoneTimeline } from '@/components/MilestoneTimeline';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { ConsultationSection } from '@/components/ConsultationSection';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { AtmosphericBackground } from '@/components/brand';

export const metadata = {
  title: 'Our Story & Global Enterprise Vision | Ink IT Solutions',
  description: 'Founded in Melbourne in 2014, INK IT Solutions is an SAP Gold Partner with delivery teams across multiple regions.',
};

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* 1. HERO HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
        <div>
          <Eyebrow variant="dark" icon={<Building2 className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            Founded in Melbourne, Australia · 2014
          </Eyebrow>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
          Our Story: Engineering Joy, Precision, and Real Enterprise Impact
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          INK IT Solutions is an enterprise technology partner founded in Melbourne in 2014, with delivery teams across India, the Middle East, the United States, Malaysia, and Singapore.
        </p>
      </div>

      {/* 2. STATS & ACCREDITATIONS STRIP */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
        {trustSignals.stats.map((stat) => (
          <div key={stat.label} className="p-6 rounded-2xl bg-black/60 border border-white/10 hover:border-[#22A9A2]/40 shadow-[0_15px_35px_rgba(0,0,0,0.6)] text-center space-y-1 backdrop-blur-xl transition-all">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#65DCD0] block">{stat.value}</span>
            <span className="text-xs text-slate-300 block font-medium">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* 3. SIGNATURE INTERACTIVE MILESTONE TIMELINE */}
      <div className="relative z-10">
        <MilestoneTimeline />
      </div>

      {/* 4. CERTIFICATIONS & ACCREDITATIONS DETAIL */}
      <div className="space-y-8 relative z-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Award className="w-4 h-4 text-[#22A9A2]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#65DCD0] font-semibold">
              Industry Credentials
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F4F7FA] tracking-tight">
            Accreditations &amp; Global Trust Signals
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trustSignals.certifications.map((c, i) => (
            <div key={i} className="p-6 sm:p-7 rounded-2xl bg-black/60 border border-white/10 hover:border-[#22A9A2]/30 shadow-[0_15px_35px_rgba(0,0,0,0.6)] space-y-3 backdrop-blur-xl transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[#F4F7FA] font-bold text-base">
                  <ShieldCheck className="w-5 h-5 text-[#22A9A2]" />
                  <span>{c.title}</span>
                </div>
                <span className="text-xs font-mono font-medium text-slate-300 px-2 py-0.5 rounded bg-white/[0.05] border border-white/10">
                  {c.issuer}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. GLOBAL FOOTPRINT MAP */}
      <div id="offices" className="relative z-10">
        <GlobalOfficesMap />
      </div>

      {/* 6. CONSULTATION SECTION */}
      <div className="relative z-10">
        <ConsultationSection />
      </div>
    </div>
  );
}
