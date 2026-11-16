import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { servicesData, getServiceBySlug } from '@/data/services';
import { 
  CheckCircle2, 
  Workflow, 
  Building2, 
  ChevronRight,
  Cpu
} from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';

export const instant = false;

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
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
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 bg-transparent text-[#18181b]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 font-mono">
        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/services" className="hover:text-slate-900 transition-colors">Services</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#00a397] font-semibold truncate">{service.title}</span>
      </nav>

      {/* Hero Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#f8fcfb] via-[#ffffff] to-[#f4f8f6] border border-black/[0.08] p-8 sm:p-12 lg:p-14 shadow-[0_20px_50px_-15px_rgba(0,163,151,0.1)] overflow-hidden space-y-6">
        <div className="ambient-glow-teal -top-20 -right-20 opacity-20" />
        <div className="ambient-glow-blue -bottom-20 -left-20 opacity-15" />

        <div className="space-y-4 max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
            <Workflow className="w-3.5 h-3.5" />
            <span>{service.categoryLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181b] tracking-tight leading-tight">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {service.tagline}
          </p>
        </div>

        {/* Quantified Business Impact Cards */}
        {service.businessImpact.length > 0 && <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-black/[0.06] relative z-10">
          {service.businessImpact.map((impact, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#f8f7f4] border border-black/[0.06]">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#00a397] block">
                {impact.metric}
              </span>
              <span className="text-xs text-slate-600 mt-1 block font-medium">
                {impact.label}
              </span>
            </div>
          ))}
        </div>}
      </div>

      {/* Main Content & Sidebar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Detailed Overview */}
        <div className="lg:col-span-7 space-y-10">
          {/* Executive Overview */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181b] tracking-tight">
              Executive Overview & Architecture Strategy
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {service.longDescription}
            </p>
          </div>

          {/* Core Capabilities Breakdown */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#18181b] tracking-tight">
              Enterprise Delivery Capabilities
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {service.capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-white border border-black/[0.08] hover:border-[#00a397]/30 shadow-2xs transition-all space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00a397]" />
                    <h4 className="text-sm font-bold text-slate-900">{cap.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pl-4">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Highlights */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#18181b] tracking-tight">
              Key Architectural Advantages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-black/[0.06] shadow-2xs text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#00a397] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Target Industries & Ecosystem */}
          <div className="p-6 rounded-2xl bg-[#f8f7f4] border border-black/[0.08] space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-[#00a397]" />
              <span>Target Vertical Sectors</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {service.targetIndustries.map((ind, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-white border border-black/[0.08] text-xs font-medium text-slate-700 shadow-2xs">
                  {ind}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-black/[0.06]">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                <Cpu className="w-4 h-4 text-[#1976d2]" />
                <span>Interconnected Technology Fabric</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.integrationPillars.map((pillar, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-[#00a397]/10 border border-[#00a397]/20 text-xs text-[#00a397] font-mono font-semibold">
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
