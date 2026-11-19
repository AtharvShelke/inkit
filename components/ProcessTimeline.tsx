'use client';

import { useState, useRef } from 'react';
import { 
  CheckCircle2, 
  Workflow,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MOTION, getReducedMotion } from '@/lib/motion';
import { MaskLines } from '@/components/motion';
import { Eyebrow } from '@/components/brand';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  checkpoint: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'Phase 1: Discovery & Readiness',
    title: 'Clean Core Codebase & System Analysis',
    tagline: 'Pinpointing technical debt, custom ABAP modifications, and decoupling vectors.',
    description: 'We run deep telemetry scans using SAP Signavio Process Insights and the Custom Code Migration Worklist to categorize all legacy modifications. We identify what can be eliminated, what returns to standard SAP, and what migrates to BTP.',
    deliverables: ['Custom Code Inventory & Debt Audit', 'Clean Core Readiness Matrix', 'TCO Reduction Roadmap'],
    checkpoint: 'ISO 27001 Scoped & Signed Off',
  },
  {
    number: '02',
    phase: 'Phase 2: Decoupled Architecture',
    title: 'Side-by-Side BTP Extension Blueprint',
    tagline: 'Isolating custom business rules onto SAP Business Technology Platform.',
    description: 'Our architects establish the BTP Kyma and Cloud Foundry runtime environments. All unique client differentiators are engineered as external microservices communicating via standard REST/OData APIs and Event Mesh.',
    deliverables: ['Side-by-Side API Architecture', 'Event-Driven Mesh Topology', 'Zero Core Modification Guarantee'],
    checkpoint: 'Vanilla ERP Core Locked',
  },
  {
    number: '03',
    phase: 'Phase 3: Transition & Rehearsal',
    title: 'Selective Data Transition & Cutover Sprints',
    tagline: 'Zero-loss historical data migration with strict dress rehearsal runs.',
    description: 'We execute selective data extraction, transformation, and automated loading into SAP S/4HANA in-memory tables. Multiple mock cutover sprints test cutover windows down to the minute to eliminate business disruption.',
    deliverables: ['Automated Reconciliation Ledgers', 'Downtime Cutover Playbook', 'Regression Test Automation Suite'],
    checkpoint: 'Zero Financial Variance Verified',
  },
  {
    number: '04',
    phase: 'Phase 4: Cognitive Integration',
    title: 'SAP Joule AI & Channel Orchestration',
    tagline: 'Embedding process-aware generative copilots and 2-way communication channels.',
    description: 'We ground SAP Joule across your business data models and configure autonomous agents for purchase reconciliation and service ticketing. We integrate ChatINK for frictionless 2-way SMS interactions directly into SuccessFactors and CX.',
    deliverables: ['SAP Joule Copilot Guardrails', 'ChatINK SMS Gateway Activation', 'Autonomous Agent Approvals'],
    checkpoint: 'Data Sovereignty Guardrails Passed',
  },
  {
    number: '05',
    phase: 'Phase 5: Continuous Modernization',
    title: 'Semi-Annual Upgrades & AMS Telemetry',
    tagline: 'Sustained zero-technical-debt operation with follow-the-sun support.',
    description: 'Because your core ERP remains completely clean, future semi-annual SAP cloud updates happen with push-button ease. Our 10 follow-the-sun global delivery centers provide 24/7 application management and value realization.',
    deliverables: ['Push-Button Upgrade Pipeline', '24/7 GDC Support SLA (<15m)', 'Quarterly Innovation Assessments'],
    checkpoint: 'Clean Core Status Maintained',
  },
];

export function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const containerRef = useRef<HTMLElement>(null);
  const pathLineRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    if (getReducedMotion() || !pathLineRef.current) return;

    // Scroll-driven path drawing along the timeline
    gsap.fromTo(
      pathLineRef.current,
      { strokeDashoffset: 400 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          end: 'bottom 40%',
          scrub: 0.5,
          onUpdate: (self) => {
            const step = Math.min(
              PROCESS_STEPS.length - 1,
              Math.floor(self.progress * PROCESS_STEPS.length)
            );
            setActiveStep(step);
          },
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      id="how-we-work"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Clean Core Transformation Methodology"
    >
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <Eyebrow variant="dark" icon={<Workflow className="w-3.5 h-3.5 text-teal-300" />} className="justify-center">
          The de-risked enterprise pipeline
        </Eyebrow>
        <MaskLines as="h2" className="font-display text-h2 font-extrabold tracking-tight text-white">
          How We Work: From Legacy Debt to Clean Core Velocity
        </MaskLines>
        <p className="text-sm sm:text-base text-slate-300 max-w-[62ch] mx-auto">
          A disciplined, 5-phase engineering protocol engineered to guarantee zero data loss, zero unplanned downtime, and complete upgrade immunity.
        </p>
      </div>

      {/* Interactive Process Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step Navigation Rail with Live Drawing Line */}
        <div className="lg:col-span-5 relative space-y-3 pl-6">
          {/* SVG Vertical Bus Line that draws on scroll */}
          <div className="absolute left-2.5 top-6 bottom-6 w-1 pointer-events-none">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
              <line x1="2" y1="0" x2="2" y2="100%" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="2" />
              <line
                ref={pathLineRef}
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="#22A9A2"
                strokeWidth="2.5"
                strokeDasharray="400"
                strokeDashoffset="400"
              />
            </svg>
          </div>

          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer relative ${
                  isActive
                    ? 'bg-[#0B1928] border-[#22A9A2] shadow-[0_8px_24px_-6px_rgba(34,169,162,0.25)] ring-1 ring-[#22A9A2]/40 text-white'
                    : 'bg-[#0B1928]/60 border-white/[0.08] hover:border-white/20 text-slate-300 hover:text-white'
                }`}
              >
                {/* Node Tick Circle */}
                <div 
                  className={`absolute -left-5 top-5 w-3 h-3 rounded-full border-2 transition-all ${
                    isActive 
                      ? 'bg-[#22A9A2] border-white ring-4 ring-[#22A9A2]/30 scale-125' 
                      : idx < activeStep 
                        ? 'bg-[#22A9A2] border-[#22A9A2]' 
                        : 'bg-black/80 border-slate-600'
                  }`} 
                />

                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-sans font-semibold tracking-normal ${
                    isActive ? 'text-teal-300' : 'text-slate-400'
                  }`}>
                    {step.phase}
                  </span>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded font-semibold ${
                    isActive ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30' : 'bg-white/5 text-slate-400 border border-white/5'
                  }`}>
                    Step {step.number}
                  </span>
                </div>

                <h3 className={`font-display text-h3 font-bold transition-colors ${
                  isActive ? 'text-white' : 'text-slate-200'
                }`}>
                  {step.title}
                </h3>

                <p className="text-sm text-slate-400 mt-0.5 line-clamp-1">
                  {step.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Step Deep-Dive Card with Motion Presence */}
        <div className="lg:col-span-7 lg:sticky lg:top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
              className="rounded-3xl bg-[#0B1928]/90 border border-white/10 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)] p-6 sm:p-8 space-y-6 backdrop-blur-2xl text-white relative overflow-hidden"
            >
              {/* Top rim highlight */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
              />

              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#22A9A2] text-white font-mono font-bold flex items-center justify-center text-xs shadow-[0_0_12px_rgba(34,169,162,0.4)]">
                    {PROCESS_STEPS[activeStep].number}
                  </div>
                  <div>
                    <span className="text-xs font-sans text-teal-300 font-semibold block">
                      {PROCESS_STEPS[activeStep].phase}
                    </span>
                    <h3 className="font-display text-h3 font-bold text-white">
                      {PROCESS_STEPS[activeStep].title}
                    </h3>
                  </div>
                </div>

                <span className="text-xs font-sans font-semibold text-teal-300 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">
                  {PROCESS_STEPS[activeStep].checkpoint}
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[62ch]">
                {PROCESS_STEPS[activeStep].description}
              </p>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <span className="text-xs font-sans font-bold tracking-wide text-slate-200 block">
                  Key phase deliverables &amp; artifacts
                </span>
                <div className="space-y-2">
                  {PROCESS_STEPS[activeStep].deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-sm text-slate-400 border-t border-white/10">
                <span>Follows strict SAP Activate &amp; Clean Core governance</span>
                <span className="text-teal-300 font-semibold flex items-center gap-1">
                  <span className="font-mono font-bold">100%</span>
                  <span>Audit Traceable</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
