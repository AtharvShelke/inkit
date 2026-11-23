import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { getServiceBySlug, getAllServiceSlugs } from '@/data/services';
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
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 pt-28 sm:pt-32 pb-24 space-y-12 sm:space-y-16">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="relative z-10 flex items-center gap-2 text-xs sm:text-sm text-slate-400 font-sans">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span className="text-[#54F0E4] font-medium truncate">{service.title}</span>
        </nav>

        {/* Hero Header */}
        <div className="relative z-10 space-y-6">
          <div className="space-y-3.5 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22A9A2]/15 border border-[#22A9A2]/35 text-[#54F0E4] text-xs font-semibold tracking-wide">
              <Workflow className="w-3.5 h-3.5 text-[#22A9A2]" />
              <span>{service.categoryLabel}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              {service.tagline}
            </p>
          </div>

          {/* Quantified Business Impact Row — Full-Width Border-Y Strip */}
          {service.businessImpact.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-y border-white/10 py-6 text-center sm:text-left">
              {service.businessImpact.map((impact, idx) => (
                <div key={idx} className="py-3 sm:py-0 px-4 space-y-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#54F0E4] block tracking-tight font-mono" data-numeric="true">
                    {impact.metric}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300 block font-medium">
                    {impact.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Main Content & Sticky Form Grid — 12-Column Responsive Layout */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-t border-white/10 pt-10">
          
          {/* Left Detailed Overview & Capabilities */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-10">
            
            {/* Executive Overview & Architecture Strategy */}
            <div className="space-y-3.5">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Executive Overview &amp; Architecture Strategy
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                {service.longDescription}
              </p>
            </div>

            {/* Core Capabilities Breakdown (2x2 Grid) */}
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Enterprise Delivery Capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.capabilities.map((cap, i) => (
                  <div
                    key={i}
                    className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#22A9A2]/40 transition-all space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#22A9A2] shrink-0" />
                      <h4 className="text-sm sm:text-base font-bold text-white">{cap.title}</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-4 font-normal">
                      {cap.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Highlights */}
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Key Architectural Advantages
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/10 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                    <span className="leading-snug">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Industries & Ecosystem */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-white uppercase tracking-wider">
                  <Building2 className="w-4 h-4 text-[#22A9A2]" />
                  <span>Target Vertical Sectors</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.targetIndustries.map((ind, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/5 text-xs font-medium text-slate-200">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-white uppercase tracking-wider mb-2">
                  <Cpu className="w-4 h-4 text-[#54F0E4]" />
                  <span>Interconnected Technology Fabric</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.integrationPillars.map((pillar, i) => (
                    <span key={i} className="px-3 py-1 rounded-md bg-[#22A9A2]/15 border border-[#22A9A2]/30 text-xs text-[#54F0E4] font-medium font-sans">
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Right Sticky Inquiry Form */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-28">
            <Suspense fallback={null}>
              <ContactForm defaultService={service.title} />
            </Suspense>
          </div>

        </div>

      </div>
    </div>
  );
}
