'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Globe2, 
  ArrowRight 
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const STATEMENT_WORDS = [
  "A", "Global", "Technology", "Partner", "Built", "on", "Authenticity", "and", "Technical", "Precision.",
  "Established", "in", "Melbourne", "in", "2014,", "INK", "IT", "Solutions", "replaces", "corporate", "stiffness",
  "with", "authentic", "engineering", "excellence,", "clean", "core", "governance,", "and", "zero-debt", "cloud", "architecture."
];

export function KineticAboutOverview() {
  const containerRef = useRef<HTMLElement>(null);
  const wordsContainerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (getReducedMotion() || !wordsContainerRef.current) return;

    const words = wordsContainerRef.current.querySelectorAll('.kinetic-word');

    // Scroll-scrubbed word illumination & weight shift
    gsap.fromTo(
      words,
      {
        opacity: 0.22,
        fontWeight: 400,
        color: '#71717a',
      },
      {
        opacity: 1,
        fontWeight: 800,
        color: '#18181b',
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          end: 'bottom 50%',
          scrub: 0.8,
        },
      }
    );

    // Stagger in the 4 pillars
    if (cardsRef.current) {
      const cards = cardsRef.current.children;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 30, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      id="about"
      aria-label="Why Ink IT Solutions"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Kinetic statement and journey link */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            <span>Founded in Melbourne (2014)</span>
          </div>

          {/* Kinetic Statement Container */}
          <div ref={wordsContainerRef} className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#18181b] leading-snug flex flex-wrap gap-x-2 gap-y-1">
            {STATEMENT_WORDS.map((w, i) => (
              <span key={i} className="kinetic-word inline-block transition-colors duration-150">
                {w}
              </span>
            ))}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            As an accredited <strong className="text-slate-900 font-semibold">SAP Gold Partner</strong> and <strong className="text-slate-900 font-semibold">ISO/IEC 27001:2022 certified</strong> organization, we orchestrate end-to-end customer and human experiences through cloud enterprise solutions, seamlessly integrating with legacy landscapes to ensure zero disruption.
          </p>

          <div className="pt-2">
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#00a397] hover:text-[#00857b] transition-colors group cursor-pointer"
            >
              <span>Read our full journey from 2014 to 2026</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: 4 Interactive Pillars */}
        <div ref={cardsRef} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs hover:border-[#00a397]/40 hover:shadow-xs transition-all space-y-3 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-[#00a397]/10 text-[#00a397] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-[#00a397] transition-colors">
              Clean Core Methodology
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We decouple proprietary customizations from the core ERP onto SAP BTP, safeguarding upgrades and reducing technical debt to zero.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs hover:border-[#1976d2]/40 hover:shadow-xs transition-all space-y-3 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-[#1976d2]/10 text-[#1976d2] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1976d2] transition-colors">
              SAP Joule &amp; Enterprise AI
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Deploy process-aware generative AI copilots grounded natively in harmonized business data with enterprise ISO 27001 governance.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs hover:border-[#41704c]/40 hover:shadow-xs transition-all space-y-3 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-[#41704c]/10 text-[#41704c] flex items-center justify-center group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-[#41704c] transition-colors">
              ISO/IEC 27001 Certified
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Rigorous Information Security Management System (ISMS) protecting proprietary customer intellectual property and transactional integrity.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-2xs hover:border-[#00a397]/40 hover:shadow-xs transition-all space-y-3 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-[#00a397]/10 text-[#00a397] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Globe2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-[#00a397] transition-colors">
              Follow-The-Sun GDC
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strategic presence across Melbourne, Adelaide, USA, Dubai, Riyadh, Malaysia, Bangalore, Hyderabad, Noida, and Jaipur.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

