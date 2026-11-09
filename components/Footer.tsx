'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Award, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink 
} from 'lucide-react';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail, source: 'footer' })
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setFeedback(data.message || 'Subscribed successfully!');
        setNewsletterEmail('');
      } else {
        setStatus('error');
        setFeedback(data.error || 'Failed to subscribe.');
      }
    } catch {
      setStatus('error');
      setFeedback('Connection issue. Please try again.');
    }
  };

  return (
    <footer className="relative bg-[#f5f4f0] border-t border-black/[0.08] text-slate-600 text-xs overflow-hidden">
      {/* Top Value Banner */}
      <div className="border-b border-black/[0.06] py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/[0.05] shadow-xs">
            <div className="p-2.5 rounded-xl bg-[#00a397]/10 text-[#00a397]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 block">SAP Gold Partner</span>
              <span className="text-xs text-slate-600">Partner Maturity Award 2025</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/[0.05] shadow-xs">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-700">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 block">ISO/IEC 27001:2022</span>
              <span className="text-xs text-slate-600">Certified Security Management</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/[0.05] shadow-xs">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-[#1976d2]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 block">Oracle Partner CoE</span>
              <span className="text-xs text-slate-600">PeopleSoft & STP2 Center</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/[0.05] shadow-xs">
            <div className="p-2.5 rounded-xl bg-[#41704c]/10 text-[#41704c]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 block">300+ Enterprise Projects</span>
              <span className="text-xs text-slate-600">Across APAC, Middle East & USA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Column 1: Company & HQ */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00a397] to-[#1976d2] flex items-center justify-center font-bold text-white text-xs shadow-xs">
              INK
            </div>
            <span className="text-sm font-bold text-slate-900 tracking-wider uppercase">
              Ink IT Solutions
            </span>
          </Link>
          <p className="text-slate-600 leading-relaxed text-xs max-w-sm">
            Global IT consulting & systems integration company established in 2014 in Melbourne. Specializing in SAP S/4HANA Clean Core, SAP Joule AI, modern CX, and enterprise digital transformation.
          </p>

          <div className="space-y-2 pt-2">
            <div className="flex items-start gap-2.5 text-slate-700">
              <MapPin className="w-4 h-4 text-[#00a397] shrink-0 mt-0.5" />
              <span>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004, Australia</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700">
              <Phone className="w-4 h-4 text-[#00a397] shrink-0" />
              <a href="tel:+61423297917" className="hover:text-slate-900 transition-colors">
                +61 423 29 7917
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700">
              <Mail className="w-4 h-4 text-[#00a397] shrink-0" />
              <a href="mailto:info@inkitsolutions.com.au" className="hover:text-slate-900 transition-colors">
                info@inkitsolutions.com.au
              </a>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="pt-4 max-w-md">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
              Subscribe to Enterprise Insights
            </span>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="corporate.email@domain.com"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#00a397] transition-colors text-sm shadow-xs"
              />
              <button
                type="submit"
                aria-label="Submit newsletter subscription"
                disabled={status === 'loading'}
                className="px-4 py-2.5 rounded-xl bg-[#007f74] hover:bg-[#006b62] text-white font-medium flex items-center justify-center shrink-0 transition-all disabled:opacity-50 shadow-xs cursor-pointer min-h-[44px] min-w-[44px]"
              >
                {status === 'loading' ? '...' : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </form>
            {feedback && (
              <p className={`mt-2 text-xs ${status === 'success' ? 'text-emerald-700' : 'text-rose-700'}`}>
                {feedback}
              </p>
            )}
          </div>
        </div>

        {/* Column 2: SAP & Enterprise Capabilities */}
        <div>
          <h4 className="text-slate-900 font-bold uppercase tracking-wider text-xs mb-4">
            Enterprise Services
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/services/sap-s-4-hana" className="hover:text-[#00a397] transition-colors">
                SAP S/4HANA Cloud (Clean Core)
              </Link>
            </li>
            <li>
              <Link href="/services/sap-joule-service" className="hover:text-[#00a397] transition-colors">
                SAP Joule & Enterprise AI
              </Link>
            </li>
            <li>
              <Link href="/services/sap-sales-service-cloud" className="hover:text-[#00a397] transition-colors">
                SAP Sales & Service Cloud (CX)
              </Link>
            </li>
            <li>
              <Link href="/services/sap-btp-service" className="hover:text-[#00a397] transition-colors">
                SAP Business Technology Platform
              </Link>
            </li>
            <li>
              <Link href="/services/sap-fsm" className="hover:text-[#00a397] transition-colors">
                SAP Field Service Management
              </Link>
            </li>
            <li>
              <Link href="/services/sap-customer-data-cloud" className="hover:text-[#00a397] transition-colors">
                SAP Customer Data Cloud & CDP
              </Link>
            </li>
            <li>
              <Link href="/services/sap-emarsys" className="hover:text-[#00a397] transition-colors">
                SAP Emarsys Omnichannel
              </Link>
            </li>
            <li>
              <Link href="/services/peoplesoft" className="hover:text-[#00a397] transition-colors">
                PeopleSoft HCM & Campus CoE
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-teal-700 hover:underline inline-flex items-center gap-1 font-bold pt-1">
                View All 45 Capabilities →
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Proprietary Products & Programs */}
        <div>
          <h4 className="text-slate-900 font-bold uppercase tracking-wider text-xs mb-4">
            Products & Programs
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/products/chatink" className="hover:text-[#00a397] transition-colors">
                ChatINK (SAP Store Certified)
              </Link>
            </li>
            <li>
              <Link href="/products/sapblox" className="hover:text-[#00a397] transition-colors">
                SAPBlox Blockchain Platform
              </Link>
            </li>
            <li>
              <Link href="/services/premium-packaged-solutions" className="hover:text-[#00a397] transition-colors">
                HR Imprint (Packaged HR Solution)
              </Link>
            </li>
            <li>
              <Link href="/services/council-management-software" className="hover:text-[#00a397] transition-colors">
                Council Management Software
              </Link>
            </li>
            <li>
              <Link href="/gcc" className="hover:text-[#00a397] transition-colors">
                Global Competency Centre (GCC)
              </Link>
            </li>
            <li>
              <Link href="/gcc#young-talent" className="hover:text-[#00a397] transition-colors">
                Young Talent Program (YTP)
              </Link>
            </li>
            <li>
              <Link href="/gcc#incubation" className="hover:text-[#00a397] transition-colors">
                Discoverr.AI Incubation Program
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Global Hubs & Legal */}
        <div>
          <h4 className="text-slate-900 font-bold uppercase tracking-wider text-xs mb-4">
            Company & Presence
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/about-us" className="hover:text-[#00a397] transition-colors">
                Our Story & Milestones (2014-2026)
              </Link>
            </li>
            <li>
              <Link href="/case-study" className="hover:text-[#00a397] transition-colors">
                Enterprise Case Studies
              </Link>
            </li>
            <li>
              <Link href="/about-us#offices" className="hover:text-[#00a397] transition-colors">
                Global Delivery Locations
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-[#00a397] transition-colors">
                Editorial & Thought Leadership
              </Link>
            </li>
            <li>
              <Link href="/contact-us" className="hover:text-[#00a397] transition-colors">
                Contact & Regional Offices
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-[#00a397] transition-colors">
                Privacy Policy (Privacy Act 1988)
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:text-[#00a397] transition-colors">
                Terms & Conditions of Business
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Large Kinetic Wordmark over Calm Remnant Field */}
      <div id="footer-wordmark" aria-hidden="true" className="border-t border-black/[0.06] pt-12 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden text-center select-none">
        <svg 
          className="w-full h-auto max-h-24 sm:max-h-32 lg:max-h-40 pointer-events-none select-none transition-all duration-300" 
          viewBox="0 0 1000 110" 
          fill="none" 
          aria-hidden="true"
        >
          <text 
            x="50%" 
            y="85" 
            textAnchor="middle" 
            fill="#0f172a" 
            fillOpacity="0.06" 
            className="font-display font-black text-[96px] tracking-tighter"
          >
            INK IT SOLUTIONS
          </text>
        </svg>
        <span className="text-xs font-sans tracking-wide text-slate-600 block mt-2">
          Decoupled Clean Core · Autonomous Intelligence · Melbourne 2014–2026
        </span>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/[0.06] py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
        <div>
          Copyrights © 2026 INK IT SOLUTIONS Pty Ltd. All Rights Reserved.
        </div>
        <div className="flex items-center gap-4">
          <Link href="/privacy-policy" className="hover:text-slate-800 transition-colors">
            Privacy Policy
          </Link>
          <span>·</span>
          <Link href="/terms-and-conditions" className="hover:text-slate-800 transition-colors">
            Terms of Business
          </Link>
          <span>·</span>
          <a 
            href="https://partnerfinder.sap.com/profile/0001722919" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-[#00a397] inline-flex items-center gap-1 transition-colors font-medium"
          >
            <span>SAP Partner Profile</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
