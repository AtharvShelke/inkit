'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
    <footer className="relative bg-[#050B17] border-t border-white/10 text-slate-300 text-xs overflow-hidden">
      {/* Top Value Banner */}
      <div className="border-b border-white/10 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B1928]/80 backdrop-blur-xl border border-white/[0.08] shadow-sm">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-300 border border-teal-500/20">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white block">SAP Gold Partner</span>
              <span className="text-xs text-slate-400">Partner Maturity Award 2025</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B1928]/80 backdrop-blur-xl border border-white/[0.08] shadow-sm">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-300 border border-teal-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white block">ISO 27001</span>
              <span className="text-xs text-slate-400">Certified Security Management</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B1928]/80 backdrop-blur-xl border border-white/[0.08] shadow-sm">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <Image
                src="/brand/oracle-partner-logo.png"
                alt="Oracle Partner"
                width={70}
                height={26}
                className="h-5 w-auto object-contain brightness-110"
              />
            </div>
            <div>
              <span className="font-bold text-white block">Oracle Partner CoE</span>
              <span className="text-xs text-slate-400">PeopleSoft & STP2 Center</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B1928]/80 backdrop-blur-xl border border-white/[0.08] shadow-sm">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-300 border border-teal-500/20">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white block">50+ Clients</span>
              <span className="text-xs text-slate-400">Across its published regional footprint</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Column 1: Company & HQ */}
        <div className="lg:col-span-2 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
          >
            <Image
              src="/brand/logo-white.svg"
              alt="Ink IT Solutions"
              width={178}
              height={43}
              unoptimized
              className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>
          <p className="text-slate-300 leading-relaxed text-xs max-w-sm">
            Global IT consulting &amp; systems integration company established in 2014 in Melbourne. Specializing in SAP S/4HANA Clean Core, SAP Joule AI, modern CX, Oracle PeopleSoft CoE, and enterprise digital transformation.
          </p>

          {/* Official Partner Badges (Verified on inkitsolutions.com.au) */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://partnerfinder.sap.com/profile/0001722919"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SAP Gold Partner Profile"
              className="h-8 flex items-center hover:opacity-80 transition-opacity"
            >
              <Image
                src="/brand/sap-gold-logo.png"
                alt="SAP Gold Partner"
                width={68}
                height={32}
                className="h-8 w-auto object-contain brightness-110"
              />
            </a>
            <div className="h-6 w-[1px] bg-white/15" aria-hidden="true" />
            <div className="h-8 flex items-center">
              <Image
                src="/brand/oracle-partner-logo.png"
                alt="Oracle Partner"
                width={86}
                height={32}
                className="h-7 w-auto object-contain brightness-110"
              />
            </div>
            <div className="h-6 w-[1px] bg-white/15" aria-hidden="true" />
            <div className="h-8 flex items-center">
              <Image
                src="/brand/iso-27001-badge.svg"
                alt="ISO 27001 certified"
                width={86}
                height={32}
                className="h-7 w-auto object-contain brightness-110"
              />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
              <span>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004, Australia</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
              <a href="tel:+61423297917" className="hover:text-white transition-colors">
                +61 423 29 7917
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
              <a href="mailto:info@inkitsolutions.com.au" className="hover:text-white transition-colors">
                info@inkitsolutions.com.au
              </a>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="pt-4 max-w-md">
            <span className="text-xs font-bold text-white uppercase tracking-wider block mb-2">
              Subscribe to Enterprise Insights
            </span>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="corporate.email@domain.com"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-[#22A9A2] transition-colors text-sm shadow-xs"
              />
              <button
                type="submit"
                aria-label="Submit newsletter subscription"
                disabled={status === 'loading'}
                className="px-4 py-2.5 rounded-xl bg-[#22A9A2] hover:bg-[#1C8F89] text-white font-medium flex items-center justify-center shrink-0 transition-all disabled:opacity-50 shadow-[0_0_12px_rgba(34,169,162,0.3)] cursor-pointer min-h-[44px] min-w-[44px]"
              >
                {status === 'loading' ? '...' : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </form>
            {feedback && (
              <p className={`mt-2 text-xs ${status === 'success' ? 'text-teal-300' : 'text-rose-400'}`}>
                {feedback}
              </p>
            )}
          </div>
        </div>

        {/* Column 2: SAP & Enterprise Capabilities */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
            Enterprise Services
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/services/sap-s-4-hana" className="text-slate-400 hover:text-teal-300 transition-colors">
                SAP S/4HANA Cloud (Clean Core)
              </Link>
            </li>
            <li>
              <Link href="/services/sap-joule-service" className="text-slate-400 hover:text-teal-300 transition-colors">
                SAP Joule & Enterprise AI
              </Link>
            </li>
            <li>
              <Link href="/services/sap-sales-service-cloud" className="text-slate-400 hover:text-teal-300 transition-colors">
                SAP Sales & Service Cloud (CX)
              </Link>
            </li>
            <li>
              <Link href="/services/sap-btp-service" className="text-slate-400 hover:text-teal-300 transition-colors">
                SAP Business Technology Platform
              </Link>
            </li>
            <li>
              <Link href="/services/sap-fsm" className="text-slate-400 hover:text-teal-300 transition-colors">
                SAP Field Service Management
              </Link>
            </li>
            <li>
              <Link href="/services/sap-customer-data-cloud" className="text-slate-400 hover:text-teal-300 transition-colors">
                SAP Customer Data Cloud & CDP
              </Link>
            </li>
            <li>
              <Link href="/services/sap-emarsys" className="text-slate-400 hover:text-teal-300 transition-colors">
                SAP Emarsys Omnichannel
              </Link>
            </li>
            <li>
              <Link href="/services/peoplesoft" className="text-slate-400 hover:text-teal-300 transition-colors">
                PeopleSoft HCM & Campus CoE
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-teal-300 hover:underline inline-flex items-center gap-1 font-bold pt-1">
                View services →
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Proprietary Products & Programs */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
            Products & Programs
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/products/chatink" className="text-slate-400 hover:text-teal-300 transition-colors">
                ChatInk · SAP Store app
              </Link>
            </li>
            <li>
              <Link href="/services/premium-packaged-solutions" className="text-slate-400 hover:text-teal-300 transition-colors">
                HR Imprint (Packaged HR Solution)
              </Link>
            </li>
            <li>
              <Link href="/gcc" className="text-slate-400 hover:text-teal-300 transition-colors">
                Global Competency Centre (GCC)
              </Link>
            </li>
            <li>
              <Link href="/gcc#young-talent" className="text-slate-400 hover:text-teal-300 transition-colors">
                Young Talent Program (YTP)
              </Link>
            </li>
            <li>
              <Link href="/gcc#incubation" className="text-slate-400 hover:text-teal-300 transition-colors">
                Discoverr.AI Incubation Program
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Global Hubs & Legal */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
            Company & Presence
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/about-us" className="text-slate-400 hover:text-teal-300 transition-colors">
                Our Story & Milestones (2014-2026)
              </Link>
            </li>
            <li>
              <Link href="/case-study" className="text-slate-400 hover:text-teal-300 transition-colors">
                Enterprise Case Studies
              </Link>
            </li>
            <li>
              <Link href="/about-us#offices" className="text-slate-400 hover:text-teal-300 transition-colors">
                Global Delivery Locations
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-slate-400 hover:text-teal-300 transition-colors">
                Editorial & Thought Leadership
              </Link>
            </li>
            <li>
              <Link href="/contact-us" className="text-slate-400 hover:text-teal-300 transition-colors">
                Contact & Regional Offices
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="text-slate-400 hover:text-teal-300 transition-colors">
                Privacy Policy (Privacy Act 1988)
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="text-slate-400 hover:text-teal-300 transition-colors">
                Terms & Conditions of Business
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div>
          Copyrights © 2026 INK IT SOLUTIONS Pty Ltd. All Rights Reserved.
        </div>
        <div className="flex items-center gap-4">
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <span>·</span>
          <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
            Terms of Business
          </Link>
          <span>·</span>
          <a 
            href="https://partnerfinder.sap.com/profile/0001722919" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-teal-300 inline-flex items-center gap-1 transition-colors font-medium"
          >
            <span>SAP Partner Profile</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
