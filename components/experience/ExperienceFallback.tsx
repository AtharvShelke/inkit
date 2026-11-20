'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, Zap, TrendingUp, Users2 } from 'lucide-react';
import { HeroOrbitFallback } from '@/components/brand/HeroOrbitFallback';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { TESTIMONIALS } from '@/data/testimonials';
import { ExternalLink } from 'lucide-react';
import { CLIENTS_ROW_1, CLIENTS_ROW_2 } from '@/data/clients';
import { ACCREDITATIONS, VENDOR_STATUS_NOTE } from '@/data/accreditations';
import { Header } from './Header';

export function ExperienceFallback() {
  return (
    <div
      id="experience-fallback"
      className="experience-fallback reduced-motion-fallback min-h-screen bg-black text-[#F4F7FA] px-5 sm:px-12 lg:px-20 py-8 space-y-24"
    >
// Header is rendered globally in root layout (§Phase 1.4)

      {/* Chapter 1 Hero Fallback */}
      <section className="min-h-[75vh] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-white/10 pb-16">
        <div className="lg:col-span-6 w-full h-[360px] sm:h-[480px]">
          <HeroOrbitFallback />
        </div>
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
            <span>Your Customers &amp; Employees Deserve Better</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Let’s do it Together
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] font-light leading-relaxed max-w-xl">
            Join us in redefining service excellence. Together, we can create a lasting impact and build loyal, satisfied customers.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#22A9A2] text-[#050B17] font-bold text-sm tracking-wide"
            >
              <span>Our services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-medium text-sm tracking-wide border border-white/15"
            >
              <span>Get in touch</span>
            </Link>
          </div>
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <span>SAP Gold Partner</span>
            <span>·</span>
            <span>ISO 27001</span>
            <span>·</span>
            <span>Oracle Partner</span>
          </div>
        </div>
      </section>

      {/* Chapter 2 Welcome */}
      <section className="space-y-6 max-w-4xl border-b border-white/10 pb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
          <span>Hello, Welcome to</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          <span className="text-[#21C9BE]">INK IT </span>SOLUTIONS
        </h2>
        <p className="text-base sm:text-lg text-[#CBD5E1] font-light leading-relaxed">
          We are a global IT consulting company that specialises in cutting-edge cloud and enterprise applications with a primary focus on SAP solutions. Established in 2014, we offer end-to-end Customer and People experiences through our SAP solutions, seamlessly integrating with other platforms.
        </p>
        <div className="pt-2">
          <Link
            href="/our-story"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#21C9BE] hover:underline"
          >
            <span>Read our story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Chapter 3 Capabilities */}
      <section className="space-y-12 border-b border-white/10 pb-16">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
            <span>Enterprise Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Discover What We Do</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CAPABILITY_FAMILIES.map((fam) => (
            <div key={fam.id} className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: fam.color }} />
                <h3 className="text-xl font-bold text-white">{fam.name}</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {fam.services.map((svc) => (
                  <Link
                    key={svc.name}
                    href={svc.href}
                    className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/8 transition-colors block"
                  >
                    <div className="text-xs font-semibold text-white">{svc.name}</div>
                    <div className="text-[12px] text-slate-400 font-light mt-1">{svc.description}</div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter 4 Premium Packaged Solutions */}
      <section className="space-y-6 max-w-4xl border-b border-white/10 pb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
          <span>Special Services</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">PREMIUM PACKAGED SOLUTIONS</h2>
        <p className="text-base text-[#CBD5E1] font-light leading-relaxed">
          Our packaged solutions are certified, innovative solutions which not only allow customers to have a simple, cost effective answer to their problem but also helps them collaborate effectively with their respective employees and clients.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          {[
            {
              name: 'PeopleSoft Pre-built Tools',
              href: '/services/premium-packaged-solutions/peoplesoft-test-framework',
            },
            {
              name: 'HR Imprint',
              href: '/services/premium-packaged-solutions/hr-imprint',
            },
          ].map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/12 text-xs font-semibold text-white hover:text-[#65DCD0] transition-colors"
            >
              {p.name}
            </Link>
          ))}
        </div>
        <div>
          <Link
            href="/services/premium-packaged-solutions"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#22A9A2] text-[#050B17] font-bold text-xs uppercase tracking-wider"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Chapter 5 Why Choose Us */}
      <section className="space-y-8 border-b border-white/10 pb-16">
        <div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Why Choose Us?</h2>
          <p className="text-sm sm:text-base text-slate-300 font-light mt-1">Experience unparalleled quality and commitment</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/8 space-y-2">
            <Clock className="w-5 h-5 text-[#65DCD0]" />
            <h4 className="text-base font-bold text-white">Around the Clock Support</h4>
            <p className="text-xs text-slate-400 font-light leading-relaxed">Continuous technical and functional operational support to safeguard critical enterprise processes.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/8 space-y-2">
            <Zap className="w-5 h-5 text-[#38BDF8]" />
            <h4 className="text-base font-bold text-white">Swift Implementation</h4>
            <p className="text-xs text-slate-400 font-light leading-relaxed">Agile implementation methodologies and pre-configured accelerators to ensure rapid time-to-value.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/8 space-y-2">
            <TrendingUp className="w-5 h-5 text-[#FFB547]" />
            <h4 className="text-base font-bold text-white">ROI Driven Strategy</h4>
            <p className="text-xs text-slate-400 font-light leading-relaxed">Measurable business outcomes focused on total cost of ownership reduction and operational efficiency.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/8 space-y-2">
            <Users2 className="w-5 h-5 text-[#9B6BFF]" />
            <h4 className="text-base font-bold text-white">Customer Driven Focus</h4>
            <p className="text-xs text-slate-400 font-light leading-relaxed">Dedicated collaborative consulting culture embedding our experts directly into client transformation teams.</p>
          </div>
        </div>
      </section>

      {/* Chapter 6 Proof (Stats + Testimonials) */}
      <section className="space-y-12 border-b border-white/10 pb-16">
        <div className="space-y-1">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Proof</h2>
          <p className="text-sm text-slate-400 italic">we deliver proof of value solutions</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/8">
            <div data-numeric className="text-4xl font-extrabold font-mono text-[#65DCD0]">300</div>
            <div className="text-xs text-slate-300 font-medium mt-1">Consultants</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/8">
            <div data-numeric className="text-4xl font-extrabold font-mono text-[#65DCD0]">30+</div>
            <div className="text-xs text-slate-300 font-medium mt-1">Packaged Solutions</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/8">
            <div data-numeric className="text-4xl font-extrabold font-mono text-[#65DCD0]">45</div>
            <div className="text-xs text-slate-300 font-medium mt-1">POCs</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/8">
            <div data-numeric className="text-4xl font-extrabold font-mono text-[#65DCD0]">50+</div>
            <div className="text-xs text-slate-300 font-medium mt-1">Clients</div>
          </div>
        </div>

        <div className="space-y-6 pt-6">
          <h3 className="text-2xl font-bold text-white">The Inside Scoop</h3>
          <p className="text-sm text-slate-400 italic">Hear it from our clients</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="p-6 rounded-2xl bg-white/[0.04] border border-white/8 space-y-3">
                <h4 className="text-base font-bold text-[#65DCD0]">{t.quoteTitle}</h4>
                <p className="text-xs text-slate-300 font-light leading-relaxed">“{t.quote}”</p>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-white block">{t.client}</span>
                    <span className="text-xs text-slate-400">{t.role}</span>
                  </div>
                  {t.logoSrc && (
                    <div className="w-16 h-8 relative shrink-0">
                      <Image src={t.logoSrc} alt={t.client} fill className="object-contain" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 7: Our clients Fallback */}
      <section className="space-y-6 border-b border-white/10 pb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Our clients</h2>
        <p className="text-base sm:text-lg text-[#CBD5E1] font-light leading-relaxed max-w-xl">
          Trusted by enterprise leaders across Australia, New Zealand, and global markets.
        </p>
        <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
          {[...CLIENTS_ROW_1, ...CLIENTS_ROW_2].map((c) => (
            <div
              key={c.id}
              className={`flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] shadow-[0_4px_16px_rgba(0,0,0,0.4)] ${
                c.logoSrc ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square' : 'h-16 sm:h-20 px-5 sm:px-6'
              }`}
              title={c.name}
            >
              {c.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1 sm:p-1.5">
                  <Image
                    src={c.logoSrc}
                    alt={c.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <span className="font-semibold text-xs sm:text-sm text-white whitespace-nowrap">{c.name}</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Chapter 8: Partners & accreditations Fallback */}
      <section className="space-y-6 border-b border-white/10 pb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Partners &amp; accreditations</h2>
        <p className="text-base sm:text-lg text-[#CBD5E1] font-light leading-relaxed max-w-xl">
          Certified enterprise delivery standards governed by global software leaders and accredited auditing bodies.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {ACCREDITATIONS.map((item) => (
            <div key={item.id} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="h-8 flex items-center">
                  <Image
                    src={item.badgeSrc}
                    alt={item.badgeAlt}
                    width={item.badgeWidth}
                    height={item.badgeHeight}
                    className="max-h-7 w-auto object-contain"
                  />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">{item.factLine}</p>
              </div>
              <div className="pt-3 border-t border-white/10 mt-auto">
                <a
                  href={item.destinationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#21C9BE] hover:underline"
                >
                  <span>View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
          <span>{VENDOR_STATUS_NOTE.text}</span>
        </div>
      </section>

      {/* Chapter 9: Consultation CTA Fallback */}
      <section className="space-y-6 max-w-2xl py-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#22A9A2]/10 border border-[#22A9A2]/30 text-[#65DCD0] text-xs font-semibold tracking-wider uppercase">
          <span>Next Steps</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Experience Premium and Personalised Consultations
        </h2>
        <p className="text-base sm:text-lg text-[#CBD5E1] font-light leading-relaxed">
          Benefit from expert advice and tailored consultations to enhance your business outcomes
        </p>
        <div className="pt-2">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#22A9A2] text-[#050B17] font-bold text-sm tracking-wide"
          >
            <span>Get in touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
