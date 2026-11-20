import { 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck 
} from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { ConsultationSection } from '@/components/ConsultationSection';
import { GlobalOfficesMap } from '@/components/GlobalOfficesMap';
import { Eyebrow } from '@/components/brand/Eyebrow';
import { AtmosphericBackground } from '@/components/brand';

export const metadata = {
  title: 'Contact Us & Global Delivery Offices | Ink IT Solutions',
  description: 'Reach our executive advisory desk in Melbourne, Australia or connect with our regional hubs in Adelaide, USA, Dubai, Riyadh, Kuala Lumpur, and India.',
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 bg-transparent text-[#F4F7FA]">
      <AtmosphericBackground variant="subtle" />

      {/* 1. HERO HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
        <div>
          <Eyebrow variant="dark" icon={<Mail className="w-3.5 h-3.5 text-[#22A9A2]" />}>
            Global advisory &amp; regional headquarters
          </Eyebrow>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F7FA] tracking-tight leading-tight">
          We Are Here to Help: Connect with Our Enterprise Desk
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Whether scoping an SAP S/4HANA Clean Core migration, evaluating ChatINK on SAP Store, or planning an AI automation roadmap, our Managing Enterprise Architects are ready to assist.
        </p>
      </div>

      {/* 2. DIRECT CONTACT CHANNELS & FORM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
        {/* Left Contact Information */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-7 rounded-2xl bg-black/75 border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#65DCD0] font-semibold block mb-1">
                Global Headquarters
              </span>
              <h2 className="text-xl font-bold text-[#F4F7FA] tracking-tight">
                Melbourne, Australia
              </h2>
            </div>

            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                <span>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004, Australia</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
                <a href="tel:+61423297917" className="hover:text-[#65DCD0] transition-colors">
                  +61 423 29 7917
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
                <a href="mailto:info@inkitsolutions.com.au" className="hover:text-[#65DCD0] transition-colors">
                  info@inkitsolutions.com.au
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/8 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                Regional Hub Contacts
              </span>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between items-center py-1 border-b border-white/8">
                  <span>Adelaide, Australia</span>
                  <span className="font-mono text-slate-400">+61 423 29 7917</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/8">
                  <span>USA (North America)</span>
                  <span className="font-mono text-slate-400">+1 (317) 570-5841</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/8">
                  <span>Dubai, UAE</span>
                  <span className="font-mono text-slate-400">+971 50 705 2350</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/8">
                  <span>Riyadh, KSA</span>
                  <span className="font-mono text-slate-400">+966 55 056 7481</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span>Jaipur, India</span>
                  <span className="font-mono text-slate-400">+91 141 272 2288</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-black/60 border border-[#22A9A2]/40 shadow-lg backdrop-blur-xl space-y-3">
            <div className="flex items-center gap-2 text-[#65DCD0] font-semibold text-xs">
              <ShieldCheck className="w-4 h-4 text-[#22A9A2]" />
              <span>Enterprise SLA Commitment</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              All inquiries received through this official portal are routed directly to our Managing Architects and responded to within 24 business hours under strict mutual NDA.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>

      {/* 3. INTERACTIVE GLOBAL OFFICES MAP */}
      <div className="relative z-10">
        <GlobalOfficesMap />
      </div>

      {/* 4. EXECUTIVE BRIEFING SCHEDULER */}
      <div className="relative z-10">
        <ConsultationSection />
      </div>
    </div>
  );
}
