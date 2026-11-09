'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  CheckCircle2, 
  Workflow, 
  Zap,
  Activity,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { servicesData, ServiceItem } from '@/data/services';
import { MOTION } from '@/lib/motion';
import { MaskLines, InkButton } from '@/components/motion';
import { Eyebrow } from '@/components/brand';

export function ServicesExplorer() {
  const featured = servicesData.filter((s) => s.featured).slice(0, 6);
  const [selectedService, setSelectedService] = useState<ServiceItem>(featured[0] || servicesData[0]);

  const containerRef = useRef<HTMLElement>(null);

  // Active item index
  const activeIndex = featured.findIndex((s) => s.slug === selectedService.slug);

  return (
    <section 
      ref={containerRef}
      id="capabilities"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Enterprise Services Suite"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="mb-2">
            <Eyebrow variant="dark" icon={<Workflow className="w-4 h-4 text-teal-300" />}>
              Signature capabilities ecosystem
            </Eyebrow>
          </div>
          <MaskLines as="h2" className="font-display text-h2 font-extrabold tracking-tight text-white">
            Architected for Mission-Critical Reliability
          </MaskLines>
          <p className="text-sm sm:text-base text-slate-300 mt-1 max-w-[62ch]">
            Inspect the live Clean Core ecosystem topology: select any enterprise practice to trace its integration bus, data packets, and verified impact metrics.
          </p>
        </div>

        <InkButton
          href="/services"
          variant="outline"
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-black/[0.1] text-sm font-semibold text-slate-800 hover:text-black transition-all shadow-xs shrink-0 cursor-pointer hover:border-[#007f74]"
        >
          <span>Browse All 45 Capabilities</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </InkButton>
      </div>

      {/* Main App-Like Ecosystem Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Service Selectors Rail */}
        <div className="lg:col-span-5 space-y-3">
          {featured.map((service) => {
            const isSelected = selectedService.slug === service.slug;
            return (
              <button
                key={service.slug}
                onClick={() => setSelectedService(service)}
                onFocus={() => setSelectedService(service)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer relative group ${
                  isSelected
                    ? 'bg-white border-[#007f74] shadow-[0_8px_24px_-6px_rgba(0,127,116,0.18)] ring-1 ring-[#007f74]/30'
                    : 'bg-white border-black/[0.08] hover:border-black/20'
                }`}
              >
                {/* Active indicator bar */}
                {isSelected && (
                  <motion.div
                    layoutId="activeServiceIndicator"
                    className="absolute left-0 top-3 bottom-3 w-1 bg-[#007f74] rounded-r-full"
                    transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
                  />
                )}

                <div className="flex items-center justify-between mb-1.5 pl-2">
                  <span className={`text-xs font-sans font-semibold tracking-normal px-2.5 py-1 rounded ${
                    isSelected
                      ? 'bg-teal-50 text-teal-800 border border-teal-200'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {service.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full transition-colors ${isSelected ? 'bg-[#007f74] ring-4 ring-[#007f74]/20' : 'bg-slate-300'}`} />
                  </div>
                </div>

                <div className="pl-2">
                  <h3 className={`font-display text-h3 font-bold transition-colors ${
                    isSelected ? 'text-[#00756c]' : 'text-slate-900 group-hover:text-slate-900'
                  }`}>
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 line-clamp-2 mt-1 leading-relaxed max-w-[62ch]">
                    {service.tagline}
                  </p>

                  <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-black/[0.04] text-xs font-sans">
                    <span className="text-slate-600 font-medium">Verified Impact:</span>
                    <span className="font-bold text-[#00756c] flex items-center gap-1">
                      <span className="font-mono">{service.businessImpact[0]?.metric}</span>
                      <span className="font-sans font-medium text-slate-700">{service.businessImpact[0]?.label}</span>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: App-like Pinned System Ecosystem Inspector */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="rounded-3xl bg-white border border-black/[0.08] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-8 space-y-6 relative overflow-hidden">
            {/* Top Ecosystem Telemetry Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00a397] animate-pulse" />
                <span className="text-xs font-sans font-bold tracking-wide text-slate-800 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#00a397]" />
                  <span>Clean Core Hub · Active Topology</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-emerald-800 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded font-semibold">
                  Latency: 12ms
                </span>
              </div>
            </div>

            {/* Central App-Like Constellation Diagram (Dynamic SVG Signal Bus) */}
            <div className="p-4 rounded-2xl bg-[#f8f7f4] border border-black/[0.06] relative overflow-hidden">
              <div className="flex items-center justify-between mb-3 text-xs font-sans text-slate-700 font-bold">
                <span>Decoupled BTP Mesh Architecture</span>
                <span className="text-teal-700 flex items-center gap-1 font-sans">
                  <Activity className="w-3 h-3 animate-spin" />
                  Live Sync
                </span>
              </div>

              {/* Ecosystem Interactive Topology Diagram */}
              <div className="relative py-3">
                <svg className="w-full h-24 overflow-visible" viewBox="0 0 400 90" fill="none">
                  {/* Central ERP Hub Node */}
                  <circle cx="200" cy="45" r="22" fill="#00a397" fillOpacity="0.1" stroke="#00a397" strokeWidth="1.5" />
                  <circle cx="200" cy="45" r="10" fill="#00a397" />
                  <text x="200" y="49" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="bold">ERP</text>

                  {/* Satellite Subsystem Nodes */}
                  {[
                    { cx: 40, cy: 25, label: 'BTP API' },
                    { cx: 100, cy: 70, label: 'Joule AI' },
                    { cx: 300, cy: 70, label: 'Ext Mesh' },
                    { cx: 360, cy: 25, label: 'Cloud CX' },
                  ].map((node, i) => {
                    const isFocus = (activeIndex % 4) === i;
                    return (
                      <g key={i}>
                        {/* Dynamic animated connecting signal line */}
                        <line 
                          x1="200" 
                          y1="45" 
                          x2={node.cx} 
                          y2={node.cy} 
                          stroke={isFocus ? "#00a397" : "rgba(24, 24, 27, 0.15)"} 
                          strokeWidth={isFocus ? "2" : "1"}
                          strokeDasharray={isFocus ? "4 2" : "none"}
                        />
                        <circle 
                          cx={node.cx} 
                          cy={node.cy} 
                          r={isFocus ? "16" : "12"} 
                          fill={isFocus ? "#ffffff" : "#f5f4f0"} 
                          stroke={isFocus ? "#00a397" : "rgba(24, 24, 27, 0.2)"} 
                          strokeWidth="1.5"
                          className="transition-all duration-300" 
                        />
                        <text 
                          x={node.cx} 
                          y={node.cy + 3} 
                          textAnchor="middle" 
                          fill={isFocus ? "#00a397" : "#52525b"} 
                          fontSize="7" 
                          fontFamily="monospace" 
                          fontWeight="bold"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Subsystem Pillars Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-black/[0.05]">
                {selectedService.integrationPillars.map((pillar, i) => (
                  <div 
                    key={i} 
                    className="p-2.5 rounded-xl bg-white border border-black/[0.05] text-center shadow-2xs space-y-1 hover:border-[#00a397]/30 transition-colors"
                  >
                    <div className="w-5 h-5 mx-auto rounded-md bg-[#00a397]/10 text-[#00a397] flex items-center justify-center">
                      <Zap className="w-3 h-3" />
                    </div>
                    <span className="text-xs font-sans font-bold text-slate-800 block truncate">
                      {pillar}
                    </span>
                    <span className="text-xs text-slate-600 block font-sans">
                      Subsystem {i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Details with Smooth AnimatePresence */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedService.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
                className="space-y-4"
              >
                <div>
                  <span className="text-xs font-sans font-semibold text-[#00756c] block mb-1">
                    {selectedService.categoryLabel}
                  </span>
                  <h3 className="font-display text-h3 font-extrabold text-slate-900 tracking-tight">
                    {selectedService.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[62ch]">
                  {selectedService.longDescription || selectedService.description}
                </p>

                {/* Core Capabilities Checklist */}
                <div className="space-y-2 pt-1">
                  <span className="text-xs font-sans font-bold tracking-wide text-slate-800 block">
                    Architectural highlights
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedService.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-700 p-2.5 rounded-xl bg-[#faf9f6] border border-black/[0.04]">
                        <CheckCircle2 className="w-4 h-4 text-[#00756c] shrink-0 mt-0.5" />
                        <span className="leading-snug">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quantified Business Impact Metrics */}
                <div className="p-4 rounded-2xl bg-[#f0f9f8] border border-[#007f74]/25 space-y-2">
                  <span className="text-xs font-sans font-bold text-[#00756c] block">
                    Quantified client outcomes
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedService.businessImpact.map((impact, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-white border border-[#007f74]/20 text-center shadow-2xs">
                        <span className="text-lg font-extrabold font-mono text-[#00756c] block">
                          {impact.metric}
                        </span>
                        <span className="text-xs text-slate-600 block leading-tight mt-0.5 font-medium">
                          {impact.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Deep Dive Action Link */}
            <div className="flex items-center justify-between pt-2 border-t border-black/[0.06]">
              <span className="text-sm text-slate-600 font-medium">
                Production-ready Clean Core methodology
              </span>
              <Link
                href={`/services/${selectedService.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#007f74] hover:bg-[#006b62] text-white text-sm font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
              >
                <span>Read Full Service Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
