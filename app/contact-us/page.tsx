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
    <div className="relative min-h-screen bg-[#050B17] text-[#F4F7FA] overflow-x-hidden">
      <AtmosphericBackground variant="subtle" />

      {/* Main Expansive Container */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 pt-28 sm:pt-32 pb-24 space-y-14 sm:space-y-16">
        
        {/* 1. HERO HEADER */}
        <div className="text-center max-w-4xl mx-auto space-y-4 relative z-10">
          <div>
            <Eyebrow variant="dark" icon={<Mail className="w-3.5 h-3.5 text-[#22A9A2]" />}>
              Global advisory &amp; regional headquarters
            </Eyebrow>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Connect with Our Enterprise Desk
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl mx-auto">
            Whether scoping an SAP S/4HANA Clean Core migration, evaluating ChatINK on SAP Store, or planning an AI automation roadmap, our Managing Enterprise Architects are ready to assist.
          </p>
        </div>

        {/* 2. DIRECT CONTACT CHANNELS & FORM — 12-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
          
          {/* Left Contact Information */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-white/[0.02] border border-white/10 space-y-5">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#54F0E4] font-semibold block mb-1">
                  Global Headquarters
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Melbourne, Australia
                </h2>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                  <span>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004, Australia</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <a href="tel:+61423297917" className="hover:text-[#54F0E4] transition-colors font-mono" data-numeric="true">
                    +61 423 29 7917
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <a href="mailto:info@inkitsolutions.com.au" className="hover:text-[#54F0E4] transition-colors">
                    info@inkitsolutions.com.au
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                  Regional Hub Contacts
                </span>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.06]">
                    <span>Adelaide, Australia</span>
                    <span className="font-mono text-slate-400" data-numeric="true">+61 423 29 7917</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.06]">
                    <span>USA (North America)</span>
                    <span className="font-mono text-slate-400" data-numeric="true">+1 (317) 570-5841</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.06]">
                    <span>Dubai, UAE</span>
                    <span className="font-mono text-slate-400" data-numeric="true">+971 50 705 2350</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.06]">
                    <span>Riyadh, KSA</span>
                    <span className="font-mono text-slate-400" data-numeric="true">+966 55 056 7481</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5">
                    <span>Jaipur, India</span>
                    <span className="font-mono text-slate-400" data-numeric="true">+91 141 272 2288</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-[#54F0E4] font-semibold text-xs">
                <ShieldCheck className="w-4 h-4 text-[#22A9A2]" />
                <span>Enterprise SLA Commitment</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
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
        <div className="relative z-10 pt-4">
          <GlobalOfficesMap />
        </div>

        {/* 4. EXECUTIVE BRIEFING SCHEDULER */}
        <div className="relative z-10 pt-4">
          <ConsultationSection />
        </div>

      </div>
    </div>
  );
}
