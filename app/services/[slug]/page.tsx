import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { servicesData, getServiceBySlug, getAllServiceSlugs } from '@/data/services';
import { 
  CheckCircle2, 
  Workflow, 
  Building2, 
  ChevronRight,
  Cpu
} from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { AtmosphericBackground } from '@/components/brand';

export const instant = false;

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found | Ink IT Solutions' };
  }
  return {
    title: `${service.title} | Ink IT Solutions`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="relative z-10 flex items-center gap-2 text-xs text-slate-400 font-mono">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <Link href="/services" className="hover:text-white transition-colors">Services</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <span className="text-[#65DCD0] font-semibold truncate">{service.title}</span>
      </nav>

      {/* Hero Header */}
      <div className="relative z-10 rounded-3xl bg-black/75 border border-white/10 p-8 sm:p-12 lg:p-14 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden space-y-6">
        <div className="ambient-glow-teal -top-20 -right-20 opacity-20" />
        <div className="ambient-glow-blue -bottom-20 -left-20 opacity-15" />

        <div className="space-y-4 max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/25 text-[#65DCD0] text-xs font-mono font-semibold">
            <Workflow className="w-3.5 h-3.5 text-[#22A9A2]" />
            <span>{service.categoryLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {service.tagline}
          </p>
        </div>

        {/* Quantified Business Impact Cards */}
        {service.businessImpact.length > 0 && <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.08] relative z-10">
          {service.businessImpact.map((impact, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-black/60 border border-white/10 shadow-lg">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#65DCD0] block">
                {impact.metric}
              </span>
              <span className="text-xs text-slate-300 mt-1 block font-medium">
                {impact.label}
              </span>
            </div>
          ))}
        </div>}
      </div>

      {/* Main Content & Sidebar Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Detailed Overview */}
        <div className="lg:col-span-7 space-y-10">
          {/* Executive Overview */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#F4F7FA] tracking-tight">
              Executive Overview &amp; Architecture Strategy
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {service.longDescription}
            </p>
          </div>

          {/* Core Capabilities Breakdown */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#F4F7FA] tracking-tight">
              Enterprise Delivery Capabilities
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {service.capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-black/60 border border-white/10 hover:border-[#22A9A2]/40 shadow-[0_15px_35px_rgba(0,0,0,0.6)] transition-all space-y-2 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#22A9A2]" />
                    <h4 className="text-sm font-bold text-[#F4F7FA]">{cap.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pl-4">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Highlights */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#F4F7FA] tracking-tight">
              Key Architectural Advantages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-black/60 border border-white/10 shadow-lg text-xs text-slate-300 backdrop-blur-xl">
                  <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Target Industries & Ecosystem */}
          <div className="p-6 rounded-2xl bg-black/60 border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6)] space-y-4 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F4F7FA] uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-[#22A9A2]" />
              <span>Target Vertical Sectors</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {service.targetIndustries.map((ind, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-medium text-slate-300">
                  {ind}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F4F7FA] uppercase tracking-wider mb-2">
                <Cpu className="w-4 h-4 text-[#65DCD0]" />
                <span>Interconnected Technology Fabric</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.integrationPillars.map((pillar, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-[#22A9A2]/10 border border-[#22A9A2]/25 text-xs text-[#65DCD0] font-mono font-semibold">
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Inquiry Form */}
        <div className="lg:col-span-5 sticky top-28">
          <ContactForm defaultService={service.title} />
        </div>
      </div>
    </div>
  );
}
