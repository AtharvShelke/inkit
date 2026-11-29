import { Suspense } from 'react';
import { connection } from 'next/server';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { AtmosphericBackground, Eyebrow, SpatialDivider } from '@/components/brand';
import { MaskLines } from '@/components/motion';
import { ContactForm } from '@/components/ContactForm';
import { ConsultationSection } from '@/components/ConsultationSection';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { getSiteConfig } from '@/lib/content';

export const instant = false;

export const metadata = {
  title: 'Contact & Consultation | INK IT Solutions',
  description:
    'Connect with INK IT Solutions enterprise SAP, PeopleSoft, and BTP architects across Melbourne, Adelaide, USA, UAE, KSA, and India delivery centers.',
};

async function ContactDetailsSidebar() {
  await connection();
  const siteConfig = await getSiteConfig();

  return (
    <div className="space-y-4">
      <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#54F0E4] font-semibold block mb-1">
            Global Headquarters
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {siteConfig.companyName}
          </h2>
        </div>

        <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
            <span>{siteConfig.address}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
              className="hover:text-[#54F0E4] transition-colors font-mono"
              data-numeric="true"
            >
              {siteConfig.phone}
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="hover:text-[#54F0E4] transition-colors"
            >
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>

        {/* Restored Verified Regional Hub Numbers */}
        <div className="pt-3.5 border-t border-white/[0.08] space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
            Regional Hub Contacts
          </span>
          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex justify-between items-center py-1 border-b border-white/[0.06]">
              <span>Adelaide, Australia</span>
              <span className="font-mono text-slate-400" data-numeric="true">
                +61 423 29 7917
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/[0.06]">
              <span>USA (North America)</span>
              <span className="font-mono text-slate-400" data-numeric="true">
                +1 (317) 570-5841
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/[0.06]">
              <span>Dubai, UAE</span>
              <span className="font-mono text-slate-400" data-numeric="true">
                +971 50 705 2350
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/[0.06]">
              <span>Riyadh, KSA</span>
              <span className="font-mono text-slate-400" data-numeric="true">
                +966 55 056 7481
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span>Jaipur, India</span>
              <span className="font-mono text-slate-400" data-numeric="true">
                +91 141 272 2288
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
        <div className="flex items-center gap-2 text-[#54F0E4] font-semibold text-xs">
          <ShieldCheck className="w-4 h-4 text-[#22A9A2]" />
          <span>Enterprise SLA Commitment</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed font-normal">
          All inquiries received through this official portal are routed directly to our Managing Architects and responded to within 24 business hours under strict mutual NDA.
        </p>
      </div>
    </div>
  );
}

export default function ContactUsPage() {
  return (
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="default" intensity="medium" />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 space-y-10">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto space-y-3">
          <Eyebrow
            className="justify-center"
            variant="dark"
            icon={<Mail className="w-3.5 h-3.5 text-[#22A9A2]" />}
          >
            Global Enterprise Advisory
          </Eyebrow>
          <MaskLines
            as="h1"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15]"
          >
            Connect With INK IT Solutions
          </MaskLines>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
            Whether scoping an SAP S/4HANA Clean Core migration, evaluating ChatINK on SAP Store, or planning an AI automation roadmap, our Managing Enterprise Architects are ready to assist.
          </p>
        </section>

        {/* 12-Column Contact Workspace */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <Suspense
              fallback={
                <div className="h-96 rounded-2xl bg-white/[0.02] border border-white/10 animate-pulse" />
              }
            >
              <ContactDetailsSidebar />
            </Suspense>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </section>

        <SpatialDivider />

        {/* Restored Interactive Global Offices Directory & Hub Map */}
        <section>
          <GlobalOfficesMap />
        </section>

        {/* Restored 3D CtaConvergence + Parallax Blobs Consultation Section */}
        <ConsultationSection />
      </main>
    </div>
  );
}
