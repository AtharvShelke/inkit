'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ArrowUp,
  ExternalLink,
  Check,
  Copy,
  ChevronDown,
} from 'lucide-react';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { SplitTitle } from '@/components/experience/SplitTitle';
import { showToast } from '@/components/experience/Toast';
import { scrollDirector } from '@/components/experience/ScrollDirector';

export function Footer() {
  const pathname = usePathname();
  const hideFooter = Boolean(pathname?.startsWith('/admin') || pathname?.startsWith('/docs'));
  const isLight = pathname !== '/';

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [siteEmail, setSiteEmail] = useState('info@inkitsolutions.com.au');

  useEffect(() => {
    if (hideFooter) return;
    let active = true;
    fetch('/api/public/site-config')
      .then((res) => (res.ok ? res.json() : null))
      .then((cfg) => {
        if (active && cfg?.contactEmail) {
          setSiteEmail(cfg.contactEmail);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [hideFooter]);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [servicesOpenMobile, setServicesOpenMobile] = useState(false);

  if (hideFooter) return null;

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Bot honeypot filter
    if (honeypot) return;

    const emailTrimmed = newsletterEmail.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid corporate email address.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailTrimmed,
          source: 'footer',
          honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus('success');
        setFeedback(data.message || 'Subscribed successfully to INK IT Solutions enterprise insights.');
        setNewsletterEmail('');
      } else {
        setStatus('error');
        setFeedback(data.error || 'Failed to process subscription. Please try again.');
      }
    } catch {
      setStatus('error');
      setFeedback('Unable to connect to service. Please check your network and try again.');
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} copied to clipboard`);
      });
    }
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      scrollDirector.scrollToPosition(0);
    }
  };

  return (
    <footer
      id="footer"
      data-id="enterprise-footer"
      role="contentinfo"
      aria-label="Site Footer"
      className={`relative z-30 w-full overflow-hidden text-xs border-t backdrop-blur-2xl ${
        isLight
          ? 'text-slate-600 border-slate-200 bg-[#f8f7f4]'
          : 'text-slate-300 border-white/10 bg-[#050B17]/85'
      }`}
      style={{
        backgroundColor: isLight ? '#f8f7f4' : 'rgba(5, 11, 23, 0.85)',
      }}
    >
      {/* Apple-inspired specular top edge highlights */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#22A9A2]/60 to-transparent pointer-events-none" aria-hidden="true" />
      <div
        className={`absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent to-transparent pointer-events-none ${
          isLight ? 'via-slate-300/50' : 'via-white/25'
        }`}
        aria-hidden="true"
      />
      {/* Ambient radial teal glow horizon */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-4xl h-56 bg-[radial-gradient(ellipse_at_top,_rgba(34,169,162,0.14),_transparent_70%)] pointer-events-none -z-10" aria-hidden="true" />

      <div className="w-full px-[var(--safe-x,24px)] max-w-[1720px] mx-auto">
        {/* 1. Closing Statement + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-16 sm:pt-20 pb-12 items-start relative">
          {/* Left: cols 1–7 — Brand Line + Copy + CTA */}
          <div className="lg:col-span-7 relative">
            {/* 6%-opacity Fingerprint Watermark */}
            <div
              className="absolute -top-10 -left-6 w-64 sm:w-80 h-64 sm:h-80 pointer-events-none opacity-[0.06] select-none -z-10"
              aria-hidden="true"
            >
              <Image
                src="/brand/ink-fingerprint-mark.svg"
                alt=""
                width={320}
                height={320}
                className="w-full h-full object-contain"
              />
            </div>

            <SplitTitle
              text="Imprint your future"
              size="display-l"
              as="h2"
              className={`${isLight ? 'text-slate-900' : 'text-white'} mb-6 font-display`}
            />

            <p className={`${isLight ? 'text-slate-600' : 'text-slate-300'} text-sm sm:text-base leading-relaxed max-w-2xl mb-8 font-sans font-normal`}>
              We are a global IT consulting company that specialises in cutting-edge cloud and
              enterprise applications with a primary focus on SAP solutions.
            </p>

            <Link
              href="/contact-us"
              onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
              onMouseLeave={() => scrollDirector.setCursor('', false)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-white font-sans text-sm font-semibold shadow-[0_4px_24px_rgba(34,169,162,0.35)] hover:shadow-[0_6px_32px_rgba(34,169,162,0.5)] active:scale-[0.98] transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2]"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right: cols 8–12 — Subscribe To Our Newsletter (Apple Frosted Glass Card) */}
          <div className="lg:col-span-5 relative lg:pl-6">
            <div className="apple-glass-card rounded-2xl p-6 sm:p-7 relative overflow-hidden">
              {/* Inner ambient specular accent */}
              <div
                className="absolute -top-14 -right-14 w-36 h-36 bg-[radial-gradient(circle,_rgba(34,169,162,0.18),_transparent_70%)] pointer-events-none"
                aria-hidden="true"
              />

              <h3 className={`${isLight ? 'text-slate-900' : 'text-white'} font-bold text-base sm:text-lg mb-2 font-display relative z-10`}>
                Subscribe To Our Newsletter
              </h3>
              <p className={`${isLight ? 'text-slate-600' : 'text-slate-400'} text-xs mb-5 font-sans relative z-10 leading-relaxed`}>
                Stay ahead with enterprise SAP architecture insights, AI innovations, and direct advisory
                perspectives.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-3 relative z-10">
                <label htmlFor="footer-newsletter-email" className={`block text-xs font-medium ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                  Email address
                </label>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="honeypot"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="sr-only"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="Email address"
                    required
                    aria-describedby={feedback ? 'footer-newsletter-feedback' : undefined}
                    className={`flex-1 px-4 py-3 rounded-xl border text-xs font-sans transition-all duration-200 focus:outline-none focus:border-[#22A9A2] focus:ring-2 focus:ring-[#22A9A2]/30 ${
                      isLight
                        ? 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 shadow-xs'
                        : 'bg-white/[0.04] backdrop-blur-md border-white/15 text-white placeholder-slate-400 focus:bg-white/[0.08] shadow-[inset_0_1px_3px_rgba(0,0,0,0.3)]'
                    }`}
                  />

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="px-6 py-3 rounded-xl bg-[#22A9A2] hover:bg-[#1C8F89] text-white font-sans font-semibold text-xs flex items-center justify-center gap-2 shrink-0 shadow-[0_4px_16px_rgba(34,169,162,0.35)] hover:shadow-[0_6px_24px_rgba(34,169,162,0.5)] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <span>Subscribing...</span>
                    ) : status === 'success' ? (
                      <>
                        <Check className="w-4 h-4 text-white animate-in zoom-in" />
                        <span>Subscribed</span>
                      </>
                    ) : (
                      <span>Subscribe</span>
                    )}
                  </button>
                </div>

                {feedback && (
                  <div
                    id="footer-newsletter-feedback"
                    role="status"
                    aria-live="polite"
                    className={`text-xs mt-1.5 font-sans ${
                      status === 'success'
                        ? isLight ? 'text-[#00857b]' : 'text-teal-300'
                        : isLight ? 'text-rose-600' : 'text-rose-400'
                    }`}
                  >
                    {feedback}
                  </div>
                )}

                <p className={`text-xs font-sans ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  By subscribing, you agree to our{' '}
                  <Link
                    href="/privacy-policy"
                    className={`underline underline-offset-2 transition-colors ${
                      isLight ? 'text-slate-700 hover:text-[#00857b]' : 'text-slate-300 hover:text-teal-300'
                    }`}
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* 2. Credentials Row (Apple Frosted Glass Strip — Flat Row, Zero Card Nesting) */}
        <div className="apple-glass-strip rounded-2xl px-6 py-5 my-6 flex flex-wrap items-center justify-between gap-6 sm:gap-12">
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {/* SAP Gold Partner */}
            <a
              href="https://partnerfinder.sap.com/profile/0001722919"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SAP Gold Partner Profile (External)"
              onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
              onMouseLeave={() => scrollDirector.setCursor('', false)}
              className={`group p-2 rounded-xl border transition-all duration-300 hover:scale-[1.03] flex items-center gap-3 ${
                isLight
                  ? 'bg-white border-slate-200 hover:border-[#22A9A2]/40'
                  : 'bg-white/[0.02] border-white/[0.05] hover:border-white/20 hover:bg-white/[0.05]'
              }`}
            >
              <Image
                src="/brand/sap-gold-logo.png"
                alt="SAP Gold Partner"
                width={88}
                height={32}
                className="h-7 w-auto object-contain grayscale-[0.6] opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
              />
            </a>

            {/* Oracle Partner */}
            <Link
              href="/services/peoplesoft"
              aria-label="Oracle Partner PeopleSoft CoE Services"
              onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
              onMouseLeave={() => scrollDirector.setCursor('', false)}
              className={`group p-2 rounded-xl border transition-all duration-300 hover:scale-[1.03] flex items-center gap-3 ${
                isLight
                  ? 'bg-white border-slate-200 hover:border-[#22A9A2]/40'
                  : 'bg-white/[0.02] border-white/[0.05] hover:border-white/20 hover:bg-white/[0.05]'
              }`}
            >
              <Image
                src="/brand/oracle-partner-logo.png"
                alt="Oracle Partner"
                width={88}
                height={30}
                className="h-6 w-auto object-contain grayscale-[0.6] opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
              />
            </Link>

            {/* ISO 27001 Certified ISMS */}
            <a
              href="https://www.sustainablecertification.com.au/index.php/iso-27001-information-security-management/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ISO 27001 Certification Registry (External)"
              onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
              onMouseLeave={() => scrollDirector.setCursor('', false)}
              className={`group p-2 rounded-xl border transition-all duration-300 hover:scale-[1.03] flex items-center gap-3 ${
                isLight
                  ? 'bg-white border-slate-200 hover:border-[#22A9A2]/40'
                  : 'bg-white/[0.02] border-white/[0.05] hover:border-white/20 hover:bg-white/[0.05]'
              }`}
            >
              <Image
                src="/brand/iso-27001-badge.svg"
                alt="ISO 27001 Certified ISMS"
                width={88}
                height={32}
                className="h-7 w-auto object-contain grayscale-[0.6] opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
              />
            </a>
          </div>

          <div className={`${isLight ? 'text-slate-500' : 'text-slate-400'} text-xs font-sans tracking-wide`}>
            Global Enterprise Applications &amp; Cloud Systems Integration
          </div>
        </div>

        {/* 3. Link Columns (Desktop 4-column Master IA) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-12">
          {/* Column 1: Services (lg:col-span-6) — 2 Sub-columns on Desktop, Accordion on Mobile */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className={`${isLight ? 'text-slate-900' : 'text-white'} font-bold text-xs uppercase tracking-wider font-display`}>
                Services
              </h4>
              {/* Mobile Accordion Toggle */}
              <button
                type="button"
                onClick={() => setServicesOpenMobile(!servicesOpenMobile)}
                className={`md:hidden flex items-center gap-1 transition-colors text-xs ${
                  isLight ? 'text-slate-500 hover:text-slate-900' : 'text-slate-400 hover:text-white'
                }`}
                aria-expanded={servicesOpenMobile}
                aria-label="Toggle services list"
              >
                <span>{servicesOpenMobile ? 'Collapse' : 'View all 25'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpenMobile ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Top Core Service Links in Apple-style Frosted Glass Pills */}
            <div className={`flex flex-wrap items-center gap-3 mb-5 pb-4 border-b ${isLight ? 'border-slate-200' : 'border-white/[0.08]'}`}>
              <Link
                href="/services"
                className={`px-3 py-1.5 rounded-full apple-glass-btn font-semibold text-xs inline-flex items-center gap-1.5 group transition-all ${
                  isLight ? 'text-[#00857b] hover:text-[#006e65]' : 'text-[#22A9A2] hover:text-[#54F0E4]'
                }`}
              >
                <span>All services</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <span className={isLight ? 'text-slate-300' : 'text-white/20'} aria-hidden="true">
                |
              </span>
              <Link
                href="/services/premium-packaged-solutions"
                className={`px-3 py-1.5 rounded-full apple-glass-btn text-xs transition-all ${
                  isLight ? 'text-slate-700 hover:text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                Premium packaged solutions
              </Link>
            </div>

            {/* 4 Families with 25 Services (Desktop: 2 sub-columns; Mobile: collapsible) */}
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 ${
                servicesOpenMobile ? 'block' : 'hidden md:grid'
              }`}
            >
              {CAPABILITY_FAMILIES.map((family) => (
                <div key={family.id} className="space-y-2">
                  <span className={`font-medium text-xs block pb-1 border-b ${isLight ? 'text-slate-900 border-slate-200' : 'text-white/90 border-white/[0.07]'}`}>
                    {family.name}
                  </span>
                  <ul className="space-y-1.5">
                    {family.services.map((srv) => (
                      <li key={srv.name}>
                        <Link
                          href={srv.href}
                          className={`hover:translate-x-1 text-[13px] leading-snug transition-all duration-200 line-clamp-1 block py-0.5 ${
                            isLight ? 'text-slate-600 hover:text-[#00857b]' : 'text-slate-400 hover:text-[#54F0E4]'
                          }`}
                        >
                          {srv.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Company (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className={`${isLight ? 'text-slate-900' : 'text-white'} font-bold text-xs uppercase tracking-wider mb-4 font-display`}>
              Company
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/our-story" className={`${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs transition-all duration-200 block py-0.5`}>
                  Our story
                </Link>
              </li>
              <li>
                <Link href="/products" className={`${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs transition-all duration-200 block py-0.5`}>
                  Products
                </Link>
              </li>
              <li>
                <Link href="/case-study" className={`${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs transition-all duration-200 block py-0.5`}>
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/gallery" className={`${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs transition-all duration-200 block py-0.5`}>
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className={`${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs transition-all duration-200 block py-0.5`}>
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/life-at-inkit" className={`${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs transition-all duration-200 block py-0.5`}>
                  Life at INKIT
                </Link>
              </li>
              <li>
                <Link href="/gcc" className={`${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs transition-all duration-200 block py-0.5`}>
                  Centre of Excellence
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className={`group ${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs inline-flex items-center gap-1.5 transition-all duration-200 py-0.5`}
                >
                  <span>Careers</span>
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className={`${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'} hover:translate-x-0.5 text-xs transition-all duration-200 block py-0.5`}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Offices (lg:col-span-3) — Apple Frosted Glass Contact Modules */}
          <div className="lg:col-span-3">
            <h4 className={`${isLight ? 'text-slate-900' : 'text-white'} font-bold text-xs uppercase tracking-wider mb-4 font-display`}>
              Offices
            </h4>
            <div className="space-y-3 font-sans">
              <div className={`p-3 rounded-xl border transition-all duration-200 ${
                isLight
                  ? 'bg-white border-slate-200 hover:border-[#22A9A2]/40'
                  : 'bg-white/[0.025] backdrop-blur-md border-white/[0.07] hover:border-[#22A9A2]/40 hover:bg-white/[0.045]'
              }`}>
                <span className={`${isLight ? 'text-slate-900' : 'text-white/80'} font-medium block text-xs mb-1`}>Headquarters</span>
                <div className={`flex items-start gap-2 text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  <MapPin className="w-4 h-4 text-[#22A9A2] shrink-0 mt-0.5" />
                  <span>Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004</span>
                </div>
              </div>

              <div className={`p-3 rounded-xl border transition-all duration-200 flex items-center justify-between gap-2 text-xs ${
                isLight
                  ? 'bg-white border-slate-200 hover:border-[#22A9A2]/40 text-slate-700'
                  : 'bg-white/[0.025] backdrop-blur-md border-white/[0.07] hover:border-[#22A9A2]/40 hover:bg-white/[0.045] text-slate-300'
              }`}>
                <div className="flex items-center gap-2 truncate">
                  <Phone className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <a
                    href="tel:+61423297917"
                    className={`${isLight ? 'hover:text-slate-900' : 'hover:text-white'} transition-colors truncate`}
                    aria-label="Call INK IT Solutions"
                  >
                    04 23297917
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard('04 23297917', 'Phone number')}
                  className={`p-1.5 rounded-lg active:scale-90 transition-all ml-1 shrink-0 cursor-pointer ${
                    isLight ? 'text-slate-400 hover:text-slate-900 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                  aria-label="Copy phone number"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className={`p-3 rounded-xl border transition-all duration-200 flex items-center justify-between gap-2 text-xs ${
                isLight
                  ? 'bg-white border-slate-200 hover:border-[#22A9A2]/40 text-slate-700'
                  : 'bg-white/[0.025] backdrop-blur-md border-white/[0.07] hover:border-[#22A9A2]/40 hover:bg-white/[0.045] text-slate-300'
              }`}>
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-[#22A9A2] shrink-0" />
                  <a
                    href={`mailto:${siteEmail}`}
                    className={`${isLight ? 'hover:text-slate-900' : 'hover:text-white'} transition-colors truncate`}
                    aria-label="Email INK IT Solutions"
                  >
                    {siteEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(siteEmail, 'Email address')}
                  className={`p-1.5 rounded-lg active:scale-90 transition-all ml-1 shrink-0 cursor-pointer ${
                    isLight ? 'text-slate-400 hover:text-slate-900 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                  aria-label="Copy email address"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className={`p-3 rounded-xl border transition-all duration-200 ${
                isLight
                  ? 'bg-white border-slate-200 hover:border-[#22A9A2]/40'
                  : 'bg-white/[0.025] backdrop-blur-md border-white/[0.07] hover:border-[#22A9A2]/40 hover:bg-white/[0.045]'
              }`}>
                <span className={`${isLight ? 'text-slate-900' : 'text-white/80'} font-medium block text-xs mb-1.5`}>Global Locations</span>
                <Link
                  href="/contact-us#offices"
                  className={`text-xs leading-relaxed transition-colors block ${
                    isLight ? 'text-slate-600 hover:text-[#00857b]' : 'text-slate-400 hover:text-[#54F0E4]'
                  }`}
                >
                  Melbourne HQ · Adelaide · USA · Malaysia · UAE · KSA · India
                </Link>
              </div>
            </div>
          </div>

          {/* Column 4: Follow (lg:col-span-1) — 44x44px Centered Apple Glass Icon Buttons */}
          <div className="lg:col-span-1">
            <h4 className={`${isLight ? 'text-slate-900' : 'text-white'} font-bold text-xs uppercase tracking-wider mb-4 font-display`}>
              Follow
            </h4>
            <div className="flex lg:flex-col gap-2.5">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/ink-it-solutions/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ink IT Solutions on LinkedIn"
                onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
                onMouseLeave={() => scrollDirector.setCursor('', false)}
                className={`btn w-11 h-11 p-0 rounded-xl apple-glass-btn !inline-flex items-center justify-center transition-all duration-200 ${
                  isLight ? 'text-slate-600 hover:text-[#22A9A2]' : 'text-slate-300 hover:text-[#22A9A2]'
                }`}
                style={{ display: 'inline-flex' }}
              >
                <svg className="w-5 h-5 fill-current shrink-0 block" width="20" height="20" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.88a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/p/COHtKhYnnkD/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ink IT Solutions on Instagram"
                onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
                onMouseLeave={() => scrollDirector.setCursor('', false)}
                className={`btn w-11 h-11 p-0 rounded-xl apple-glass-btn !inline-flex items-center justify-center transition-all duration-200 ${
                  isLight ? 'text-slate-600 hover:text-[#22A9A2]' : 'text-slate-300 hover:text-[#22A9A2]'
                }`}
                style={{ display: 'inline-flex' }}
              >
                <svg className="w-5 h-5 fill-current shrink-0 block" width="20" height="20" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069M12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/channel/UC1lMXP3csPhCJnVyVsgC9DA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ink IT Solutions on YouTube"
                onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
                onMouseLeave={() => scrollDirector.setCursor('', false)}
                className={`btn w-11 h-11 p-0 rounded-xl apple-glass-btn !inline-flex items-center justify-center transition-all duration-200 ${
                  isLight ? 'text-slate-600 hover:text-[#22A9A2]' : 'text-slate-300 hover:text-[#22A9A2]'
                }`}
                style={{ display: 'inline-flex' }}
              >
                <svg className="w-5 h-5 fill-current shrink-0 block" width="20" height="20" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/inkitsol/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ink IT Solutions on Facebook"
                onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
                onMouseLeave={() => scrollDirector.setCursor('', false)}
                className={`btn w-11 h-11 p-0 rounded-xl apple-glass-btn !inline-flex items-center justify-center transition-all duration-200 ${
                  isLight ? 'text-slate-600 hover:text-[#22A9A2]' : 'text-slate-300 hover:text-[#22A9A2]'
                }`}
                style={{ display: 'inline-flex' }}
              >
                <svg className="w-5 h-5 fill-current shrink-0 block" width="20" height="20" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* 4. Bottom Bar (Apple Glass Separation) */}
        <div className={`border-t py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans ${
          isLight ? 'border-slate-200 text-slate-500' : 'border-white/[0.08] text-slate-400'
        }`}>
          <div>
            © 2026 INK IT SOLUTIONS. All Rights Reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className={`${isLight ? 'hover:text-slate-900' : 'hover:text-white'} transition-colors`}>
              Privacy Policy
            </Link>
            <span aria-hidden="true" className={isLight ? 'text-slate-300' : 'text-white/20'}>
              ·
            </span>
            <Link href="/terms-and-conditions" className={`${isLight ? 'hover:text-slate-900' : 'hover:text-white'} transition-colors`}>
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true" className={isLight ? 'text-slate-300' : 'text-white/20'}>
              ·
            </span>
            <a
              href="https://partnerfinder.sap.com/profile/0001722919"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SAP Partner Profile (External)"
              onMouseEnter={() => scrollDirector.setCursor('OPEN', true)}
              onMouseLeave={() => scrollDirector.setCursor('', false)}
              className={`${isLight ? 'hover:text-[#00857b]' : 'hover:text-teal-300'} inline-flex items-center gap-1 transition-colors`}
            >
              <span>SAP Partner Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <span aria-hidden="true" className={isLight ? 'text-slate-300' : 'text-white/20'}>
              ·
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className={`apple-glass-btn px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer text-xs font-medium ${
                isLight ? 'text-slate-700 hover:text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
