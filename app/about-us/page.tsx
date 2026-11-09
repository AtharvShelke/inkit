import { 
  Building2, 
  ShieldCheck, 
  Award
} from 'lucide-react';
import { trustSignals } from '@/data/company';
import { MilestoneTimeline } from '@/components/MilestoneTimeline';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { ConsultationSection } from '@/components/ConsultationSection';

export const metadata = {
  title: 'Our Story & Global Enterprise Vision | Ink IT Solutions',
  description: 'Founded in Melbourne in 2014, Ink IT Solutions is an accredited SAP Gold Partner and ISO 27001 certified global IT consulting company.',
};

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24 bg-transparent text-[#18181b]">
      {/* 1. HERO HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
          <Building2 className="w-3.5 h-3.5" />
          <span>Founded in Melbourne, Australia · 2014 to 2026</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
          Our Story: Engineering Joy, Precision, and Real Enterprise Impact
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          At INK IT Solutions, we weren’t about fancy suits or endless layers of corporate overhead. We aimed to create a workplace that felt like a second home—where engineers find authentic joy in solving hard problems and delivering undeniable enterprise value.
        </p>
      </div>

      {/* 2. STATS & ACCREDITATIONS STRIP */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs text-center space-y-1">
          <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#18181b] block">
            {trustSignals.projectsCompleted}
          </span>
          <span className="text-xs text-slate-600 block font-medium">
            Enterprise Projects Delivered
          </span>
        </div>
        <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs text-center space-y-1">
          <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#00a397] block">
            {trustSignals.yearsInBusiness}
          </span>
          <span className="text-xs text-slate-600 block font-medium">
            Years of Continuous Growth
          </span>
        </div>
        <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs text-center space-y-1">
          <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#1976d2] block">
            10 Hubs
          </span>
          <span className="text-xs text-slate-600 block font-medium">
            Global Delivery Centers
          </span>
        </div>
        <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs text-center space-y-1">
          <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#41704c] block">
            ISO 27001
          </span>
          <span className="text-xs text-slate-600 block font-medium">
            Certified Security &amp; Privacy
          </span>
        </div>
      </div>

      {/* 3. SIGNATURE INTERACTIVE MILESTONE TIMELINE */}
      <MilestoneTimeline />

      {/* 4. CERTIFICATIONS & ACCREDITATIONS DETAIL */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Award className="w-4 h-4 text-[#00a397]" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#00a397] font-semibold">
              Industry Credentials
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181b] tracking-tight">
            Accreditations &amp; Global Trust Signals
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trustSignals.certifications.map((c, i) => (
            <div key={i} className="p-6 sm:p-7 rounded-2xl bg-white border border-black/[0.08] shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-slate-900 font-bold text-base">
                  <ShieldCheck className="w-5 h-5 text-[#00a397]" />
                  <span>{c.title}</span>
                </div>
                <span className="text-[10px] font-mono font-medium text-slate-500 px-2 py-0.5 rounded bg-[#f8f7f4] border border-black/[0.04]">
                  {c.issuer}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. GLOBAL FOOTPRINT MAP */}
      <div id="offices">
        <GlobalOfficesMap />
      </div>

      {/* 6. CONSULTATION SECTION */}
      <ConsultationSection />
    </div>
  );
}
