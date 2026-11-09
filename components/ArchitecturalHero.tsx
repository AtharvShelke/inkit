'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Sparkles, 
  Workflow
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MOTION, getReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type LayerKey = 'clean-core' | 'integration' | 'ai-copilot';

interface LayerInfo {
  id: LayerKey;
  number: string;
  name: string;
  subtitle: string;
  role: string;
  status: string;
  metrics: { label: string; val: string }[];
  details: string;
}

const ARCH_LAYERS: LayerInfo[] = [
  {
    id: 'clean-core',
    number: '01',
    name: 'SAP Clean Core ERP',
    subtitle: 'Zero-Debt In-Memory Engine',
    role: 'S/4HANA Cloud (Public & Private) with zero modifications to base standard code',
    status: 'Clean Core Compliant',
    metrics: [
      { label: 'Uptime SLA', val: '99.9%' },
      { label: 'Close Velocity', val: '+45%' },
      { label: 'Upgrade Friction', val: 'Zero' },
    ],
    details: 'Decoupled standard ERP logic preserving frictionless semi-annual cloud upgrades while running instantaneous in-memory financial reconciliations.',
  },
  {
    id: 'integration',
    number: '02',
    name: 'BTP Integration & Event Mesh',
    subtitle: 'Side-by-Side Extensibility',
    role: 'SAP BTP, Kyma, REST/OData APIs, ChatINK SMS & SAPBlox connectors',
    status: 'Live API Fabric',
    metrics: [
      { label: 'Event Latency', val: '<18ms' },
      { label: 'Active Connectors', val: '120+' },
      { label: 'Data Sovereignty', val: 'ISO 27001' },
    ],
    details: 'Custom business logic runs exclusively side-by-side on SAP BTP, connecting enterprise CRMs, logistics, and proprietary tools without touching the core.',
  },
  {
    id: 'ai-copilot',
    number: '03',
    name: 'SAP Joule & Autonomous AI',
    subtitle: 'Grounded Enterprise Intelligence',
    role: 'Embedded generative AI copilot grounded in enterprise business data models',
    status: 'Cognitive Mesh Active',
    metrics: [
      { label: 'Inquiry Speed', val: '3.5x' },
      { label: 'Workflow Automation', val: '60%' },
      { label: 'Data Leakage', val: '0.00%' },
    ],
    details: 'Autonomous business agents execute cross-functional workflows across S/4HANA, SuccessFactors, and CX while strictly preserving enterprise privacy.',
  },
];

export function ArchitecturalHero() {
  const [selectedLayer, setSelectedLayer] = useState<LayerKey>('clean-core');
  const [counts, setCounts] = useState({ projects: 0, years: 0, hubs: 0 });

  const containerRef = useRef<HTMLElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const magneticBtnRef = useRef<HTMLAnchorElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 150, y: 150 });

  // 1. Kinetic headline mask reveal & count-up using GSAP
  useGSAP(() => {
    if (getReducedMotion()) {
      setCounts({ projects: 300, years: 12, hubs: 10 });
      return;
    }

    // Masked line-by-line kinetic reveal
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: MOTION.durations.deliberate * 1.5 } });
    
    tl.fromTo(
      [titleLine1Ref.current, titleLine2Ref.current],
      { y: 50, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
      { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', stagger: MOTION.stagger.base, delay: 0.1 }
    );

    // Kinetic digit count-up
    const counterObj = { projects: 0, years: 0, hubs: 0 };
    gsap.to(counterObj, {
      projects: 300,
      years: 12,
      hubs: 10,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        once: true,
      },
      onUpdate: () => {
        setCounts({
          projects: Math.round(counterObj.projects),
          years: Math.round(counterObj.years),
          hubs: Math.round(counterObj.hubs),
        });
      },
    });

    // Scroll-scrub subtle tracking shift
    if (titleLine1Ref.current && titleLine2Ref.current) {
      gsap.to([titleLine1Ref.current, titleLine2Ref.current], {
        letterSpacing: '0.015em',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }, { scope: containerRef });

  // 2. 3D Card tilt and cursor spotlight
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (getReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpotlight({ x, y });

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -4; // Max 4 deg tilt
    const rotY = ((x - centerX) / centerX) * 4;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;
  };

  const handleCardMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  // 3. Magnetic CTA button effect
  const handleBtnMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (getReducedMotion() || !magneticBtnRef.current) return;
    const rect = magneticBtnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    magneticBtnRef.current.style.transform = `translate(${x * 0.2}px, ${y * 0.25}px)`;
  };

  const handleBtnMouseLeave = () => {
    if (!magneticBtnRef.current) return;
    magneticBtnRef.current.style.transform = 'translate(0px, 0px)';
  };

  const activeLayerData = ARCH_LAYERS.find((l) => l.id === selectedLayer) || ARCH_LAYERS[0];

  return (
    <section 
      ref={containerRef}
      id="hero"
      aria-label="Enterprise Architecture Introduction" 
      className="relative min-h-[90vh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-20 max-w-7xl mx-auto"
    >
      {/* Top Telemetry Pill */}
      <div className="flex justify-center mb-6 sm:mb-8 max-w-full px-2">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/90 border border-black/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.04)] backdrop-blur-md max-w-full hover:border-[#00a397]/40 transition-colors">
          <span className="w-2 h-2 rounded-full bg-[#00a397] animate-pulse shrink-0" />
          <span className="text-[10px] sm:text-xs font-mono font-medium text-slate-700 truncate">
            <span className="hidden sm:inline">SAP Gold Partner · Partner Maturity Award 2025 · ISO/IEC 27001 Certified</span>
            <span className="inline sm:hidden">SAP Gold Partner · ISO 27001 Certified</span>
          </span>
        </div>
      </div>

      {/* Main Grid: Left Headline & CTA, Right Architectural Blueprint Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Restrained Headline and Strategic Narrative */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-[#00a397]">
            <Workflow className="w-3.5 h-3.5" />
            <span>Precision Enterprise Architecture</span>
          </div>

          {/* Kinetic Headline with line-by-line mask reveal */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#18181b] tracking-tight leading-[1.14] overflow-hidden">
            <span ref={titleLine1Ref} className="block transition-all will-change-transform">
              Your Customers &amp; Employees Deserve Better.
            </span>
            <span ref={titleLine2Ref} className="block text-[#00a397] font-black transition-all will-change-transform">
              Let’s Do It Together.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
            INK IT Solutions engineers decoupled, high-velocity enterprise engines. We architect{' '}
            <strong className="text-slate-900 font-semibold">SAP S/4HANA Clean Core</strong> migrations, orchestrate{' '}
            <strong className="text-[#00a397] font-semibold">SAP Joule Enterprise AI</strong>, and build certified cloud software that replaces corporate stiffness with authentic engineering excellence.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <Link
              ref={magneticBtnRef}
              onMouseMove={handleBtnMouseMove}
              onMouseLeave={handleBtnMouseLeave}
              href="/services"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#00a397] hover:bg-[#00857b] text-white font-semibold text-sm tracking-wide shadow-[0_4px_16px_rgba(0,163,151,0.25)] transition-transform duration-200 cursor-pointer will-change-transform"
            >
              <span>Explore 45 Enterprise Capabilities</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact-us#consultation"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-black/[0.1] text-slate-800 hover:text-black font-semibold text-sm tracking-wide shadow-xs transition-all cursor-pointer hover:border-[#00a397]/40"
            >
              <Sparkles className="w-4 h-4 text-[#00a397]" />
              <span>Book Architecture Consultation</span>
            </Link>
          </div>

          {/* Real Quantified Trust Strip */}
          <div className="pt-8 border-t border-black/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#18181b] block">
                {counts.projects}+
              </span>
              <span className="text-xs text-slate-500 font-medium">Enterprise Deployments</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#00a397] block">
                {counts.years}+ Yrs
              </span>
              <span className="text-xs text-slate-500 font-medium">Continuous Excellence (2014)</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#41704c] block">
                100%
              </span>
              <span className="text-xs text-slate-500 font-medium">Clean Core Compliance</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#1976d2] block">
                {counts.hubs} Hubs
              </span>
              <span className="text-xs text-slate-500 font-medium">Follow-The-Sun Delivery</span>
            </div>
          </div>
        </div>

        {/* Right Column: Signature Clean Core Pipeline Explorer with 3D perspective tilt */}
        <div className="lg:col-span-5">
          <div 
            ref={cardRef}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{
              transition: 'transform 0.15s ease-out, box-shadow 0.25s ease-out',
            }}
            className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_36px_-8px_rgba(0,0,0,0.06)] p-6 space-y-5 relative overflow-hidden will-change-transform"
          >
            {/* Dynamic cursor spotlight glow */}
            <div 
              className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-60"
              style={{
                background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0, 163, 151, 0.08), transparent 70%)`,
              }}
            />

            {/* Top schematic header */}
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00a397] animate-pulse" />
                <span className="text-xs font-mono font-bold tracking-wider text-slate-800 uppercase">
                  Clean Core Architecture Fabric
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 font-semibold">
                S/4HANA 2026.1
              </span>
            </div>

            {/* Three Stacked Interactive Enterprise System Layers */}
            <div className="space-y-2.5 relative z-10">
              {ARCH_LAYERS.map((layer) => {
                const isSelected = selectedLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setSelectedLayer(layer.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                      isSelected
                        ? 'bg-[#f0f9f8] border-[#00a397] shadow-sm ring-1 ring-[#00a397]/20'
                        : 'bg-[#fcfbf9] border-black/[0.06] hover:bg-slate-50 hover:border-black/15'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                        isSelected
                          ? 'bg-[#00a397] text-white'
                          : 'bg-black/[0.05] text-slate-600 group-hover:bg-black/10'
                      }`}>
                        {layer.number}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold ${isSelected ? 'text-[#00a397]' : 'text-slate-900'}`}>
                            {layer.name}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500 block">
                          {layer.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-[#00a397]/15 text-[#00a397] font-bold'
                          : 'bg-black/[0.04] text-slate-500'
                      }`}>
                        {layer.status}
                      </span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${
                        isSelected ? 'text-[#00a397] translate-x-0.5' : 'text-slate-400 group-hover:translate-x-0.5'
                      }`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Inspector Panel for Selected Layer */}
            <div className="p-4 rounded-2xl bg-[#f8f7f4] border border-black/[0.06] space-y-3 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#00a397] font-bold">
                  Active Subsystem Telemetry
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  Target: Zero Custom Core Debt
                </span>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">
                {activeLayerData.details}
              </p>

              {/* Quantified Metrics Grid for Active Subsystem */}
              <div className="grid grid-cols-3 gap-2 pt-1 border-t border-black/[0.05]">
                {activeLayerData.metrics.map((m, idx) => (
                  <div key={idx} className="p-2 rounded-xl bg-white border border-black/[0.04] text-center shadow-2xs">
                    <span className="text-sm font-extrabold font-mono text-[#00a397] block">
                      {m.val}
                    </span>
                    <span className="text-[9px] text-slate-500 block leading-tight mt-0.5 font-medium">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom link to deep architecture documentation */}
            <div className="pt-1 flex items-center justify-between text-xs relative z-10">
              <span className="text-[11px] text-slate-500 font-medium">
                Verified with SAP Clean Core Framework
              </span>
              <Link
                href="/services/sap-s-4-hana"
                className="font-bold text-[#00a397] hover:text-[#00857b] inline-flex items-center gap-1 transition-colors"
              >
                <span>Read Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
