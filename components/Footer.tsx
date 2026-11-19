'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Award,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { FINGERPRINT_RIDGES } from '@/components/brand/FingerprintMark';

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
        body: JSON.stringify({ email: newsletterEmail, source: 'footer' }),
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
    <footer
      id="enterprise-footer"
      role="contentinfo"
      aria-label="Site Footer"
      className="relative z-30 bg-[#050B17] border-t border-white/10 text-slate-300 text-xs overflow-hidden"
    >
      {/* Top Value Verification Bar */}
      <div className="border-b border-white/10 py-8 px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B1928]/90 border border-white/[0.08]">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-[#FFB547] border border-amber-500/20 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white block text-sm">SAP Gold Partner</span>
              <span className="text-[11px] text-slate-400">Partner Maturity Award 2025</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B1928]/90 border border-white/[0.08]">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-[#65DCD0] border border-teal-500/20 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white block text-sm">ISO 27001 Certified</span>
              <span className="text-[11px] text-slate-400">ISMS Information Security</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B1928]/90 border border-white/[0.08]">
            <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
              <Image
                src="/brand/oracle-partner-logo.png"
                alt="Oracle Partner"
                width={70}
                height={26}
                className="h-5 w-auto object-contain brightness-110"
              />
            </div>
            <div>
              <span className="font-bold text-white block text-sm">Oracle Partner CoE</span>
              <span className="text-[11px] text-slate-400">PeopleSoft &amp; Campus Solutions</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0B1928]/90 border border-white/[0.08]">
            <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-[#65DCD0] border border-teal-500/20 flex items-center justify-center font-mono font-bold text-sm shrink-0">
              50+
            </div>
            <div>
              <span className="font-bold text-white block text-sm">Enterprise Clients</span>
              <span className="text-[11px] text-slate-400">Australia, APAC, USA &amp; Middle East</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Column Master Information Architecture */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Column 1 — Brand Identity */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] rounded-lg"
            aria-label="Ink IT Solutions Home"
          >
            <Image
              src="/brand/logo-white.svg"
              alt="Ink IT Solutions"
              width={160}
              height={36}
              unoptimized
              className="h-8 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
            />
          </Link>

          <p className="text-slate-300 leading-relaxed text-xs">
            Global IT consulting &amp; systems integration company founded in 2014 in Melbourne. Specializing in SAP S/4HANA migrations, SAP Joule AI, Customer Experience, and Oracle PeopleSoft CoE.
          </p>

          <div className="flex items-center gap-2 text-xs font-mono text-[#65DCD0] pt-1">
            <svg viewBox="2 0 42 43" className="w-4 h-4 inline-block shrink-0" fill="#22A9A2">
              {FINGERPRINT_RIDGES.slice(0, 8).map((r) => (
                <path key={r.id} d={r.d} />
              ))}
            </svg>
            <span>Imprint your future</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://www.linkedin.com/company/ink-it-solutions/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#22A9A2] transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.88a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/p/COHtKhYnnkD/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#22A9A2] transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/channel/UC1lMXP3csPhCJnVyVsgC9DA"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Channel"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#22A9A2] transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            <a
              href="https://www.facebook.com/inkitsol/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Page"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#22A9A2] transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2 — Our Offerings */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
            Our Offerings
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/services/sap-sales-service-cloud" className="text-slate-400 hover:text-teal-300 transition-colors">
                Customer Experience (CX)
              </Link>
            </li>
            <li>
              <Link href="/services/sap-s-4-hana" className="text-slate-400 hover:text-teal-300 transition-colors">
                Core ERP &amp; Platform (S/4HANA)
              </Link>
            </li>
            <li>
              <Link href="/services/successfactors" className="text-slate-400 hover:text-teal-300 transition-colors">
                People &amp; Workforce (SuccessFactors)
              </Link>
            </li>
            <li>
              <Link href="/services/sap-joule-service" className="text-slate-400 hover:text-teal-300 transition-colors">
                Data, AI &amp; Supply Chain (Joule)
              </Link>
            </li>
            <li>
              <Link href="/services/premium-packaged-solutions" className="text-slate-400 hover:text-teal-300 transition-colors">
                Premium Packaged Solutions
              </Link>
            </li>
            <li>
              <Link href="/services/peoplesoft" className="text-slate-400 hover:text-teal-300 transition-colors">
                Oracle PeopleSoft HCM CoE
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-[#21C9BE] hover:underline inline-flex items-center gap-1 font-semibold pt-1">
                <span>View all 25 services</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 — Company */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
            Company
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/our-story" className="text-slate-400 hover:text-teal-300 transition-colors">
                Our Story &amp; Heritage (2014)
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="text-slate-400 hover:text-teal-300 transition-colors">
                About INK IT Solutions
              </Link>
            </li>
            <li>
              <Link href="/gcc" className="text-slate-400 hover:text-teal-300 transition-colors">
                Centre of Excellence (CoE)
              </Link>
            </li>
            <li>
              <Link href="/case-study" className="text-slate-400 hover:text-teal-300 transition-colors">
                Enterprise Case Studies
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-slate-400 hover:text-teal-300 transition-colors">
                Media &amp; Thought Leadership
              </Link>
            </li>
            <li>
              <a
                href="https://careers.inkitsolutions.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-teal-300 inline-flex items-center gap-1 transition-colors"
              >
                <span>Careers Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4 — Global Presence & Connect */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
            Connect
          </h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
              <span>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004</span>
            </li>
            <li className="flex items-center gap-2.5 text-slate-300">
              <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
              <a href="tel:0423297917" className="hover:text-white transition-colors">
                04 23297917
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-slate-300">
              <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
              <a href="mailto:info@inkitsolutions.com.au" className="hover:text-white transition-colors">
                info@inkitsolutions.com.au
              </a>
            </li>
            <li className="pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white transition-colors text-[11px] font-medium"
              >
                <span>All Regional Offices (AU, US, IN)</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </li>
          </ul>

          {/* Newsletter Box */}
          <div className="pt-4">
            <span className="text-[11px] font-bold text-white uppercase tracking-wider block mb-2">
              Stay Informed
            </span>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="corporate.email@domain.com"
                required
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-[#22A9A2] text-xs"
              />
              <button
                type="submit"
                aria-label="Submit newsletter subscription"
                disabled={status === 'loading'}
                className="px-3 py-2 rounded-xl bg-[#22A9A2] hover:bg-[#1C8F89] text-white flex items-center justify-center shrink-0 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {status === 'loading' ? '...' : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </form>
            {feedback && (
              <p className={`mt-1.5 text-[11px] ${status === 'success' ? 'text-teal-300' : 'text-rose-400'}`}>
                {feedback}
              </p>
            )}
          </div>
        </div>

        {/* Column 5 — Trust & Accreditations */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
            Trust &amp; Governance
          </h4>
          <ul className="space-y-3">
            <li>
              <a
                href="https://partnerfinder.sap.com/profile/0001722919"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
              >
                <Image
                  src="/brand/sap-gold-logo.png"
                  alt="SAP Gold Partner"
                  width={64}
                  height={28}
                  className="h-6 w-auto object-contain brightness-110"
                />
                <div>
                  <span className="text-white font-semibold block text-[11px]">SAP Gold Partner</span>
                  <span className="text-[10px] text-slate-400 group-hover:text-teal-300 flex items-center gap-0.5">
                    Verified Registry <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </div>
              </a>
            </li>

            <li>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] border border-white/10">
                <Image
                  src="/brand/oracle-partner-logo.png"
                  alt="Oracle Partner"
                  width={70}
                  height={24}
                  className="h-5 w-auto object-contain brightness-110"
                />
                <div>
                  <span className="text-white font-semibold block text-[11px]">Oracle Partner CoE</span>
                  <span className="text-[10px] text-slate-400">PeopleSoft &amp; STP2 Center</span>
                </div>
              </div>
            </li>

            <li>
              <a
                href="https://www.sustainablecertification.com.au/index.php/iso-27001-information-security-management/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
              >
                <Image
                  src="/brand/iso-27001-badge.svg"
                  alt="ISO 27001 Certified"
                  width={70}
                  height={26}
                  className="h-6 w-auto object-contain brightness-110"
                />
                <div>
                  <span className="text-white font-semibold block text-[11px]">ISO/IEC 27001 ISMS</span>
                  <span className="text-[10px] text-slate-400 group-hover:text-teal-300 flex items-center gap-0.5">
                    Certified Security <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </div>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div>
          © 2026 INK IT SOLUTIONS. All Rights Reserved.
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
            Terms &amp; Conditions
          </Link>
          <span aria-hidden="true">·</span>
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
