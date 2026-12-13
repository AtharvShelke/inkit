'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Clock,
  Zap,
  TrendingUp,
  Users2,
  Copy,
  Phone,
  MapPin,
  Check,
  Play,
  Pause,
  ExternalLink,
  ShieldCheck,
  Award,
  Sparkles,
  Workflow,
  FileText,
  Newspaper,
  Cpu,
  Layers,
  Terminal,
  ArrowUpRight,
  Globe2,
  CheckCircle2,
  Bookmark,
} from 'lucide-react';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
import { scrollDirector, CHAPTER_TITLES, CHAPTER_STARTS, CHAPTER_RAIL_NAMES, SCROLL_STEPS } from './ScrollDirector';
import { SplitTitle } from './SplitTitle';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { TESTIMONIALS } from '@/data/testimonials';
import { PACKAGED_SOLUTIONS, PackagedSolution } from '@/data/packagedSolutions';
import { caseStudiesData, CaseStudyItem as LocalCaseStudyItem } from '@/data/case-studies';
import { getInsights, getTestimonials } from '@/lib/cms';
import { AnimatedCounter } from '@/components/system/AnimatedCounter';
import type {
  HomepagePayload,
  SapActivateStage,
  ServiceDTO,
  TestimonialDTO,
} from '@/lib/cms-types';

export interface EnrichedSapActivateStage extends SapActivateStage {
  focus?: string;
  tooling?: string;
  outcome?: string;
}

const ENRICHED_ACTIVATE_STAGES: EnrichedSapActivateStage[] = [
  {
    step: 1,
    phase: 'Discover',
    headline: 'Value Discovery & Cloud Readiness',
    focus: 'Operational baseline, process mining, and stakeholder alignment across business units.',
    tooling: 'SAP Signavio Process Insights · Stakeholder Workshops',
    outcome: 'Quantified friction map & transformation scope',
    description: 'Assess ERP landscape complexity, custom code footprint, and business value drivers.',
    deliverables: ['Landscape Assessment', 'Clean-Core Baseline', 'Architecture Blueprint'],
  },
  {
    step: 2,
    phase: 'Prepare',
    headline: 'Governance & BTP Provisioning',
    focus: 'Architecture blueprint, clean-core roadmap, and business-case ROI sequencing.',
    tooling: 'SAP Activate Roadmap · BTP Clean Core Principles',
    outcome: 'Phased delivery plan with measurable KPIs',
    description: 'Establish program charter, SAP Cloud ALM, and align measurable transformation KPIs.',
    deliverables: ['Program Charter', 'BTP Environment', 'Migration Strategy'],
  },
  {
    step: 3,
    phase: 'Explore',
    headline: 'Fit-to-Standard Workshops',
    focus: 'Fit-to-standard configuration, side-by-side BTP extensions, and data/integration mapping.',
    tooling: 'SAP Integration Suite · Datasphere · Fiori UX',
    outcome: 'Approved functional & technical architecture',
    description: 'Validate SAP Best Practices and scope upgrade-safe side-by-side BTP extensions.',
    deliverables: ['Fit-to-Standard Backlog', 'Integration Spec', 'Security Matrix'],
  },
  {
    step: 4,
    phase: 'Realize',
    headline: 'Agile Sprints & Side-by-Side Build',
    focus: 'Iterative sprints combining onshore architects with global delivery centres.',
    tooling: 'SAP Cloud ALM · Packaged Accelerators (HR Imprint / E3 CX)',
    outcome: 'Configured enterprise landscape & clean extensions',
    description: 'Configure core modules, build CAP/RAP extensions, and automate regression testing.',
    deliverables: ['Sprint Releases', 'CPI / Event Mesh Flows', 'UAT Verification'],
  },
  {
    step: 5,
    phase: 'Deploy',
    headline: 'Mock Cutovers & Controlled Go-Live',
    focus: 'Automated regression testing, security governance (ISO 27001), and UAT sign-off.',
    tooling: 'PeopleSoft Test Framework · Cloud ALM Test Management',
    outcome: 'Production-verified compliance & zero-defect cutover readiness',
    description: 'Execute dress-rehearsal data loads, cutover verification, and hypercare command.',
    deliverables: ['Mock Cutover Sign-Off', 'Role Enablement', 'Production Cutover'],
  },
  {
    step: 6,
    phase: 'Run',
    headline: '24x7 Managed AMS Operations',
    focus: 'Controlled cutover, bilingual/role-based enablement, and hypercare support.',
    tooling: 'Video-Assisted Enablement · SAP Litmos · Hypercare Desk',
    outcome: 'Smooth global go-live & high user adoption',
    description: 'Operate global workloads under ISO/IEC 27001 controls across APAC, India, US, and EMEA.',
    deliverables: ['L1-L3 SLA Support', 'Release Regression', 'Compliance Audits'],
  },
  {
    step: 7,
    phase: 'Innovate',
    headline: 'Continuous AI & Process Automation',
    focus: '24/7 Application Managed Services (AMS), AI/Joule rollouts, and PUM/release optimisation.',
    tooling: 'SAP PCOE Support · Cloud ALM Operations · Embedded AI',
    outcome: 'Compounding operational resilience & value',
    description: 'Adopt quarterly SAP BTP, Signavio, Datasphere, and Joule AI innovations continuously.',
    deliverables: ['Process Mining', 'Joule AI Skills', 'Composable Roadmap'],
  },
];

interface DemoRecipe {
  id: string;
  title: string;
  tag: string;
  accent: string;
  command: string;
  steps: [string, string, string];
  resultLog: string;
  metric: string;
}

const DEMO_RECIPES: DemoRecipe[] = [
  {
    id: 'SF-H2R',
    title: 'Slow 12–18 Mo HR Rollouts',
    tag: 'HR Imprint',
    accent: '#38BDF8',
    command: 'apply --fix hr-imprint · 14-Wk Go-Live',
    steps: [
      'Fit-to-standard H2R mapping',
      'Pre-configured SF Core & Payroll',
      'Embed SAP Joule AI & go live',
    ],
    resultLog: 'Advantage: Live in 14 wks · Faster adoption',
    metric: '14 Wks',
  },
  {
    id: 'CX-3X',
    title: 'Siloed Sales & Slow Quotes',
    tag: 'E3 CX',
    accent: '#22D3EE',
    command: 'apply --fix e3-cx-cloud · Unified CRM',
    steps: [
      'Unify lead capture & guided quoting',
      'Sync orders with SAP S/4HANA',
      'Enable omnichannel service desk',
    ],
    resultLog: 'Advantage: +300% conversion · 5x resolution',
    metric: '5x',
  },
  {
    id: 'FSM-AI',
    title: 'Manual Field Dispatch & Cost',
    tag: 'SAP FSM',
    accent: '#5EEAD4',
    command: 'apply --fix standard-fsm · AI Dispatch',
    steps: [
      'AI skill-based technician dispatch',
      'Offline mobile field execution',
      'Sync parts, contracts & 360° sign-off',
    ],
    resultLog: 'Advantage: -40% dispatch overhead',
    metric: '-40%',
  },
  {
    id: 'BTP-CORE',
    title: 'Tightly-Coupled ERP Code',
    tag: 'Clean Core',
    accent: '#34D399',
    command: 'apply --fix clean-core · BTP Side-by-Side',
    steps: [
      'Audit custom ABAP via Signavio',
      'Extract business logic to SAP BTP (CAP/RAP)',
      'Zero-modification upgrade standard',
    ],
    resultLog: 'Advantage: Upgrades in days, not months',
    metric: 'Clean Core',
  },
];

interface CapabilityPillarMeta {
  headline: string;
  description: string;
  benefits: string[];
  caseStudy?: { title: string; slug: string; client: string; metric?: string };
}

const CAPABILITY_PILLAR_META: Record<string, CapabilityPillarMeta> = {
  'customer-experience': {
    headline: 'Unified B2B & B2C commerce, quoting, service, and field execution.',
    description:
      'We help enterprises connect every customer touchpoint — from guided commerce and CPQ quoting to AI-powered service resolution and field technician dispatch — backed by S/4HANA integration.',
    benefits: [
      'Unified Sales, Service, and Commerce data layer',
      'Real-time scheduling and mobile field service execution',
      'Embedded SAP Business AI and Joule copilots for CX',
    ],
    caseStudy: {
      client: 'Freighter Group Australia',
      title: 'SAP Sales Cloud V2 Deployment',
      slug: 'charting-success-together',
      metric: '+300% Quote Conversion',
    },
  },
  'core-erp': {
    headline: 'Clean-core ERP modernisation across SAP S/4HANA, ECC, and Oracle EBS.',
    description:
      'From greenfield S/4HANA Cloud implementations and RISE with SAP transformations to SAP Signavio process mining and Cloud ALM lifecycle governance, we keep your core agile and upgrade-ready.',
    benefits: [
      'Data-driven process discovery before system migration',
      'Clean core extensions decoupled via SAP BTP',
      '24/7 global Application Managed Services (AMS)',
    ],
    caseStudy: {
      client: 'MaxiTRANS',
      title: 'SAP S/4HANA & Mobile Service Cloud',
      slug: 'maxitrans-case-study',
      metric: '100% Paperless Field Ops',
    },
  },
  'people-workforce': {
    headline: 'Global Hire-to-Retire across SAP SuccessFactors & Oracle PeopleSoft.',
    description:
      'Proven across 8,500–16,000+ employee enterprises and Australian universities, we combine SAP SuccessFactors, our 14-week HR Imprint package, and our dedicated PeopleSoft Centre of Excellence.',
    benefits: [
      'Multi-country localisation, Arabic RTL & Australian STP Phase 2',
      'Automated Employee Central to Payroll replication',
      '7+ year university AMS retention and PTF regression suites',
    ],
    caseStudy: {
      client: 'Alfanar',
      title: 'SuccessFactors Across 26 Legal Entities',
      slug: 'alfanar-case-study',
      metric: '8,500+ Employees Live',
    },
  },
  'procurement-supply-chain': {
    headline: 'Resilient planning, supplier networks, and connected order orchestration.',
    description:
      'Connect demand sensing, supply planning, strategic sourcing, and omnichannel order fulfilment across SAP Ariba, SAP Integrated Business Planning (IBP), and Order Management Services.',
    benefits: [
      'Real-time spend visibility and supplier compliance on SAP Business Network',
      'AI-driven demand sensing and integrated S&OP planning',
      'End-to-end order promising and automated contract execution',
    ],
    caseStudy: {
      client: 'UniSC',
      title: 'UniSuper SAFF File Solution & PeopleSoft AMS',
      slug: 'sunshine-coast-university-case-study',
      metric: 'Zero-Error Compliance',
    },
  },
};
const CLIENT_SPOTLIGHTS = [
  {
    name: 'Freighter Group',
    region: 'Australia',
    scope: 'SAP Sales Cloud V2 Implementation',
    metric: 'Real-Time Pipeline',
    category: 'SAP CX',
    caseSlug: 'charting-success-together',
  },
  {
    name: 'UniSC',
    region: 'Queensland',
    scope: 'PeopleSoft SAFF Automation & AMS',
    metric: 'Zero-Error STP',
    category: 'PeopleSoft',
    caseSlug: 'sunshine-coast-university-case-study',
  },
  {
    name: 'Alfanar',
    region: 'Middle East',
    scope: 'SuccessFactors Across 26 Global Entities',
    metric: '8,500+ Users',
    category: 'SuccessFactors',
    caseSlug: 'alfanar-case-study',
  },
  {
    name: 'MaxiTRANS',
    region: 'Australia',
    scope: 'SAP FSM Custom Add-On & Field Mobility',
    metric: 'Instant Dispatch',
    category: 'SAP FSM',
    caseSlug: 'maxitrans-case-study',
  },
  {
    name: 'Deakin University',
    region: 'Victoria',
    scope: 'HCM Payroll Support & PTF Automation',
    metric: '7+ Yrs Retained',
    category: 'Higher Ed',
    caseSlug: 'deakin-university-case-study',
  },
  {
    name: 'Titan ICT',
    region: 'Australia',
    scope: 'E3 CX Cloud Customer Modernization',
    metric: 'Unified CX',
    category: 'CX Cloud',
    testimonialId: 'titan-ict',
  },
];

const DELIVERY_PILLARS = [
  {
    icon: ShieldCheck,
    label: 'Certified Governance',
    value: 'SAP Gold & PCOE · ISO/IEC 27001:2022',
    accent: 'text-[#65DCD0]',
    borderHover: 'hover:border-[#22A9A2]/40',
  },
  {
    icon: Sparkles,
    label: 'Architecture-First',
    value: 'SAP, SuccessFactors, CX, PeopleSoft & BTP',
    accent: 'text-[#38BDF8]',
    borderHover: 'hover:border-[#38BDF8]/40',
  },
  {
    icon: Globe2,
    label: 'Global Delivery Hubs',
    value: 'APAC · Middle East · India · North America',
    accent: 'text-[#9B6BFF]',
    borderHover: 'hover:border-[#9B6BFF]/40',
  },
];

const TRANSFORMATION_TOPICS = [
  'S/4HANA Clean-Core',
  'HR Imprint (14-Wk)',
  'E3 CX Cloud',
  'PeopleSoft Upgrade & PTF',
  'SAP BTP & Joule AI',
];

import { MILESTONES } from '@/data/milestones';
import { CLIENTS_ROW_1, CLIENTS_ROW_2, EnterpriseClient } from '@/data/clients';
import { ACCREDITATIONS, VENDOR_STATUS_NOTE } from '@/data/accreditations';
import { showToast } from './Toast';

export type ChapterState = 'idle' | 'entering' | 'active' | 'exiting';

const CHAPTER_RANGES = CHAPTER_STARTS.map((start, i) => ({
  start,
  end: i < CHAPTER_STARTS.length - 1 ? CHAPTER_STARTS[i + 1] : 1.0,
}));

const StatTiles = React.memo(function StatTiles({ active }: { active: boolean }) {
  const [counts, setCounts] = useState({
    consultants: 300,
    packaged: 30,
    pocs: 45,
    clients: 50,
  });

  useEffect(() => {
    if (!active) return;
    const isReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      return;
    }

    const duration = 1600;
    const startTime = performance.now();
    const easeOutExpo = (x: number) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x));
    let frameId: number;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const ease = easeOutExpo(progress);
      setCounts({
        consultants: Math.round(ease * 300),
        packaged: Math.round(ease * 30),
        pocs: Math.round(ease * 45),
        clients: Math.round(ease * 50),
      });
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, [active]);

  return (
    <div className="grid grid-cols-2 gap-2 pt-1">
      <div
        className="chapter-item-row stat-tile p-2.5 sm:p-3 rounded-xl linear-surface hover:border-[#54F0E4]/40 transition-all"
        style={{ '--item-delay': '0.04s' } as React.CSSProperties}
      >
        <div data-numeric className="text-xl sm:text-2xl font-extrabold text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)]">
          {counts.consultants}+
        </div>
        <div className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-white font-medium mt-0.5">Consultants</div>
        <div className="text-[9px] text-slate-400 font-light mt-0.5 line-clamp-1">Certified SAP &amp; Cloud</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-2.5 sm:p-3 rounded-xl linear-surface hover:border-[#54F0E4]/40 transition-all"
        style={{ '--item-delay': '0.08s' } as React.CSSProperties}
      >
        <div data-numeric className="text-xl sm:text-2xl font-extrabold text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)]">
          {counts.packaged}+
        </div>
        <div className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-white font-medium mt-0.5">Packaged Solutions</div>
        <div className="text-[9px] text-slate-400 font-light mt-0.5 line-clamp-1">SAP Qualified Packages &amp; PTF</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-2.5 sm:p-3 rounded-xl linear-surface hover:border-[#54F0E4]/40 transition-all"
        style={{ '--item-delay': '0.12s' } as React.CSSProperties}
      >
        <div data-numeric className="text-xl sm:text-2xl font-extrabold text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)]">
          {counts.pocs}+
        </div>
        <div className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-white font-medium mt-0.5">Delivered POCs</div>
        <div className="text-[9px] text-slate-400 font-light mt-0.5 line-clamp-1">Proven Clean-Core ROI</div>
      </div>

      <div
        className="chapter-item-row stat-tile p-2.5 sm:p-3 rounded-xl linear-surface hover:border-[#54F0E4]/40 transition-all"
        style={{ '--item-delay': '0.16s' } as React.CSSProperties}
      >
        <div data-numeric className="text-xl sm:text-2xl font-extrabold text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)]">
          {counts.clients}+
        </div>
        <div className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-white font-medium mt-0.5">Enterprise Clients</div>
        <div className="text-[9px] text-slate-400 font-light mt-0.5 line-clamp-1">ANZ, APAC &amp; Global</div>
      </div>
    </div>
  );
});

const TestimonialPlate = React.memo(function TestimonialPlate({
  active,
  testimonials,
}: {
  active: boolean;
  testimonials?: TestimonialDTO[];
}) {
  const items = testimonials && testimonials.length > 0 ? testimonials : TESTIMONIALS;
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const safeTestimonialIdx = testimonialIdx % Math.max(1, items.length);
  const [testimonialProgress, setTestimonialProgress] = useState(0);
  const [isManualNav, setIsManualNav] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const testimonialTouchStartXRef = useRef(0);

  // Sync active testimonial with 3D constellation star
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-constellation-node', {
          detail: { type: 'testimonials', index: safeTestimonialIdx },
        })
      );
    }
  }, [safeTestimonialIdx]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleVisibilityChange = () => {
      setCarouselPaused(document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    const handleSelectEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ id?: string }>;
      const targetId = customEvent.detail?.id;
      if (!targetId) return;
      const foundIdx = items.findIndex(
        (t) => t.id === targetId || t.client.toLowerCase().includes(targetId.toLowerCase())
      );
      if (foundIdx !== -1) {
        setIsManualNav(true);
        setTestimonialIdx(foundIdx);
        setTestimonialProgress(0);
      }
    };

    window.addEventListener('inkit-select-testimonial', handleSelectEvent);
    return () => window.removeEventListener('inkit-select-testimonial', handleSelectEvent);
  }, [items]);

  useEffect(() => {
    if (carouselPaused || !active || items.length <= 1) return;

    const tickMs = 50;
    const totalMs = 7000;
    const interval = setInterval(() => {
      setTestimonialProgress((prev) => {
        const next = prev + (tickMs / totalMs) * 100;
        if (next >= 100) {
          setIsManualNav(false);
          setTestimonialIdx((curr) => (curr + 1) % items.length);
          return 0;
        }
        return next;
      });
    }, tickMs);

    return () => clearInterval(interval);
  }, [carouselPaused, active, items.length]);

  const handleTestimonialChange = useCallback((newIdx: number) => {
    setIsManualNav(true);
    setTestimonialIdx(newIdx);
    setTestimonialProgress(0);
  }, []);

  const item = items[safeTestimonialIdx] || items[0];

  return (
    <div
      data-surface="true"
      data-cursor="DRAG"
      tabIndex={0}
      onMouseEnter={() => setCarouselPaused(true)}
      onMouseLeave={() => setCarouselPaused(false)}
      onFocus={() => setCarouselPaused(true)}
      onBlur={() => setCarouselPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handleTestimonialChange((safeTestimonialIdx - 1 + items.length) % items.length);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleTestimonialChange((safeTestimonialIdx + 1) % items.length);
        }
      }}
      onTouchStart={(e) => {
        testimonialTouchStartXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].clientX - testimonialTouchStartXRef.current;
        if (diff > 40) {
          handleTestimonialChange((safeTestimonialIdx - 1 + items.length) % items.length);
        } else if (diff < -40) {
          handleTestimonialChange((safeTestimonialIdx + 1) % items.length);
        }
      }}
      className="chapter-item-row lg:col-span-7 linear-surface-elevated p-4 sm:p-5 rounded-2xl border border-white/10 flex flex-col justify-between space-y-2.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2]"
      style={{ '--item-delay': '0.15s' } as React.CSSProperties}
    >
      <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
        <span className="chapter-eyebrow text-[#65DCD0] flex items-center gap-1.5 font-medium text-xs tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
          Verified Client Testimonials
        </span>

        {/* Navigation arrows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleTestimonialChange((safeTestimonialIdx - 1 + items.length) % items.length)}
            className="w-7 h-7 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Previous client testimonial"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-mono text-slate-400">
            {safeTestimonialIdx + 1}/{items.length}
          </span>
          <button
            type="button"
            onClick={() => handleTestimonialChange((safeTestimonialIdx + 1) % items.length)}
            className="w-7 h-7 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Next client testimonial"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Logo Selector Row */}
      <div
        role="tablist"
        aria-label="Testimonial clients"
        className="flex items-center gap-1.5 overflow-x-auto py-0.5 scrollbar-none"
      >
        {items.map((t, idx) => {
          const isActive = safeTestimonialIdx === idx;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Select testimonial from ${t.client}`}
              onClick={() => handleTestimonialChange(idx)}
              className={`px-2.5 py-0.5 rounded-full text-xs font-sans font-medium whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 border ${
                isActive
                  ? 'bg-[#22A9A2]/25 text-white border-[#22A9A2] shadow-[0_0_12px_rgba(34,169,162,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border-white/5'
              }`}
            >
              <span>{t.client}</span>
            </button>
          );
        })}
      </div>

      {/* 7s Auto-Advance Visible Progress Bar */}
      <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#22A9A2] via-[#65DCD0] to-[#A2FFF7] shadow-[0_0_8px_rgba(34,169,162,0.6)] transition-all duration-75"
          style={{ width: `${testimonialProgress}%` }}
        />
      </div>

      {/* Testimonial Quote with Aria-Live Switching */}
      <div
        aria-live={isManualNav ? 'polite' : 'off'}
        className="space-y-2 min-h-[90px] flex flex-col justify-between"
      >
        <div>
          <h5 className="text-xs sm:text-sm font-bold text-[#65DCD0] mb-1 flex items-center gap-1.5">
            <span className="text-[#22A9A2] font-serif text-base leading-none">“</span>
            <span>{item.quoteTitle}</span>
          </h5>
          <p className="text-xs text-slate-200 font-light leading-relaxed pl-3 border-l border-[#22A9A2]/40 line-clamp-3">
            “{item.quote}”
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div>
            <span className="text-xs sm:text-sm font-bold text-white block">{item.client}</span>
            <span className="text-xs text-slate-400 font-light">{item.role}</span>
          </div>
          {'logoSrc' in item && item.logoSrc && (
            <div className="w-22 h-8 relative shrink-0 p-1 rounded-md bg-white/[0.04] border border-white/10 flex items-center justify-center">
              <Image
                src={item.logoSrc as string}
                alt={item.client}
                fill
                sizes="88px"
                className="object-contain brightness-110 filter p-1"
              />
            </div>
          )}
        </div>
      </div>

      {/* Screen reader full transcript */}
      <div className="sr-only" aria-label="All Client Testimonials">
        {items.map((t) => (
          <article key={t.client}>
            <h6>{t.quoteTitle}</h6>
            <blockquote>“{t.quote}”</blockquote>
            <cite>{t.client} - {t.role}</cite>
          </article>
        ))}
      </div>
    </div>
  );
});

const DraggableMarquee = React.memo(function DraggableMarquee({
  clients,
  direction,
  speedSec = 60,
  paused,
  onSelectTestimonial,
  isReducedMotion,
}: {
  clients: EnterpriseClient[];
  direction: 'left' | 'right';
  speedSec?: number;
  paused: boolean;
  onSelectTestimonial: (id: string) => void;
  isReducedMotion: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const isHoveredRef = useRef(false);
  const [hoveredLogoId, setHoveredLogoId] = useState<string | null>(null);

  // Triple repeat for seamless looping
  const repeatedClients = useMemo(
    () => [...clients, ...clients, ...clients],
    [clients]
  );

  useEffect(() => {
    if (isReducedMotion) return;

    let rafId: number;
    let prevNow = performance.now();
    const baseSpeed = direction === 'left' ? -(1200 / speedSec) : 1200 / speedSec;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) / 1000));
      prevNow = now;

      const track = trackRef.current;
      if (track) {
        if (!isDraggingRef.current) {
          const targetVelocity = paused || isHoveredRef.current ? 0 : baseSpeed;
          velocityRef.current += (targetVelocity - velocityRef.current) * (1 - Math.exp(-10 * dt));
          offsetRef.current += velocityRef.current * dt;

          const singleSetWidth = track.scrollWidth / 3;
          if (singleSetWidth > 0) {
            offsetRef.current = ((offsetRef.current % singleSetWidth) + singleSetWidth) % singleSetWidth;
          }
          track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [direction, speedSec, paused, isReducedMotion]);

  if (isReducedMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-3">
        {clients.map((c) => {
          const isTestimonial = Boolean(c.hasTestimonial && c.testimonialId);
          return isTestimonial ? (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectTestimonial(c.testimonialId!)}
              className={`group relative flex items-center justify-center rounded-full border-2 border-[#22A9A2]/80 hover:border-[#65DCD0] bg-white/[0.05] hover:bg-[#22A9A2]/15 backdrop-blur-md transition-all duration-300 cursor-pointer shadow-[0_0_16px_rgba(34,169,162,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_0_24px_rgba(34,169,162,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] shrink-0 hover:scale-105 ${
                c.logoSrc ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square' : 'h-16 sm:h-20 px-5 sm:px-6'
              }`}
              aria-label={`View ${c.name} testimonial quote`}
            >
              {c.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-2">
                  <Image
                    src={c.logoSrc}
                    alt={c.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain pointer-events-none transition-all duration-300"
                  />
                </div>
              ) : (
                <span className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap">
                  {c.name}
                </span>
              )}
              <span
                className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#22A9A2] ring-2 ring-[#050B17] shadow-[0_0_8px_#22A9A2] group-hover:scale-125 transition-transform shrink-0"
                title="Verified client testimonial"
              />
            </button>
          ) : (
            <div
              key={c.id}
              className={`flex items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.045] backdrop-blur-md hover:bg-white/[0.08] hover:border-white/35 transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_16px_rgba(0,0,0,0.35)] shrink-0 hover:scale-105 ${
                c.logoSrc ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square' : 'h-16 sm:h-20 px-5 sm:px-6'
              }`}
              title={c.name}
            >
              {c.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-2">
                  <Image
                    src={c.logoSrc}
                    alt={c.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain pointer-events-none transition-all duration-300"
                  />
                </div>
              ) : (
                <span className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap">
                  {c.name}
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastTimeRef.current);
    const dx = e.clientX - lastXRef.current;
    offsetRef.current -= dx;
    velocityRef.current = -dx / (dt / 1000);
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;

    const track = trackRef.current;
    if (track) {
      const singleSetWidth = track.scrollWidth / 3;
      if (singleSetWidth > 0) {
        offsetRef.current = ((offsetRef.current % singleSetWidth) + singleSetWidth) % singleSetWidth;
      }
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <div
      className="relative w-full overflow-hidden py-3 sm:py-3.5 select-none touch-none cursor-grab active:cursor-grabbing"
      data-cursor="DRAG"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        className="flex items-center gap-5 sm:gap-6 w-max will-change-transform"
      >
        {repeatedClients.map((client, idx) => {
          const isTestimonial = Boolean(client.hasTestimonial && client.testimonialId);
          const isHovered = hoveredLogoId === `${client.id}-${idx}`;

          return isTestimonial ? (
            <button
              key={`${client.id}-${idx}`}
              type="button"
              data-cursor="VIEW"
              onClick={(e) => {
                e.stopPropagation();
                if (client.testimonialId) {
                  onSelectTestimonial(client.testimonialId);
                }
              }}
              onMouseEnter={() => {
                setHoveredLogoId(`${client.id}-${idx}`);
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                setHoveredLogoId(null);
                isHoveredRef.current = false;
              }}
              onFocus={() => {
                setHoveredLogoId(`${client.id}-${idx}`);
                isHoveredRef.current = true;
              }}
              onBlur={() => {
                setHoveredLogoId(null);
                isHoveredRef.current = false;
              }}
              aria-label={`View ${client.name} testimonial quote`}
              className={`group relative flex items-center justify-center rounded-full border-2 border-[#22A9A2]/75 hover:border-[#65DCD0] bg-white/[0.04] hover:bg-[#22A9A2]/10 transition-all duration-300 cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22A9A2] shadow-[0_0_14px_rgba(34,169,162,0.25)] hover:shadow-[0_0_24px_rgba(34,169,162,0.55)] ${
                client.logoSrc
                  ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square hover:scale-110'
                  : 'h-16 sm:h-20 px-5 sm:px-6 hover:scale-105'
              }`}
            >
              {client.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1 sm:p-1.5">
                  <Image
                    src={client.logoSrc}
                    alt={client.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain pointer-events-none transition-all duration-300"
                    style={{
                      filter: isHovered
                        ? 'brightness(1.1) contrast(1.05)'
                        : 'brightness(1) contrast(1)',
                    }}
                  />
                </div>
              ) : (
                <span
                  className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap transition-all duration-300 pointer-events-none"
                  style={{ opacity: isHovered ? 1 : 0.85 }}
                >
                  {client.name}
                </span>
              )}
              <span
                className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#22A9A2] ring-2 ring-[#050B17] shadow-[0_0_8px_#22A9A2] group-hover:scale-125 transition-transform shrink-0"
                title="Verified client testimonial"
              />
            </button>
          ) : (
            <div
              key={`${client.id}-${idx}`}
              data-cursor="DRAG"
              onMouseEnter={() => {
                setHoveredLogoId(`${client.id}-${idx}`);
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                setHoveredLogoId(null);
                isHoveredRef.current = false;
              }}
              className={`group relative flex items-center justify-center rounded-full border border-white/15 hover:border-white/40 bg-white/[0.04] hover:bg-white/[0.08] transition-all duration-300 shrink-0 shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.6)] ${
                client.logoSrc
                  ? 'w-16 h-16 sm:w-20 sm:h-20 aspect-square hover:scale-110'
                  : 'h-16 sm:h-20 px-5 sm:px-6 hover:scale-105'
              }`}
              title={client.name}
            >
              {client.logoSrc ? (
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1 sm:p-1.5">
                  <Image
                    src={client.logoSrc}
                    alt={client.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-contain pointer-events-none transition-all duration-300"
                    style={{
                      filter: isHovered
                        ? 'brightness(1.1) contrast(1.05)'
                        : 'brightness(1) contrast(1)',
                    }}
                  />
                </div>
              ) : (
                <span
                  className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap transition-all duration-300 pointer-events-none"
                  style={{ opacity: isHovered ? 1 : 0.8 }}
                >
                  {client.name}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});

export function Slides({ initialData }: { initialData?: HomepagePayload }) {
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [activeProofTab, setActiveProofTab] = useState<'testimonials' | 'cases' | 'insights'>('testimonials');
  const [activeActivateStep, setActiveActivateStep] = useState<number>(0);

  const serviceBySlug = React.useMemo(() => {
    const map = new Map<string, ServiceDTO>();
    for (const svc of initialData?.services || []) {
      map.set(svc.slug, svc);
    }
    return map;
  }, [initialData?.services]);

  const activateStages = initialData?.sapActivateStages?.length
    ? initialData.sapActivateStages
    : ENRICHED_ACTIVATE_STAGES;
  const activeStage = activateStages[activeActivateStep] || activateStages[0];
  const [activeHeroRecipe, setActiveHeroRecipe] = useState<number>(0);
  const [activeCaseCategory, setActiveCaseCategory] = useState<string>('All');
  const [activeInsightType, setActiveInsightType] = useState<'press' | 'blogs'>('press');
  const [activeClientSpotlight, setActiveClientSpotlight] = useState<string | null>(null);
  const [consultationDomain, setConsultationDomain] = useState<string>('S/4HANA Clean-Core');

  const cmsInsights = useMemo(() => getInsights(), []);
  const allCaseStudies = useMemo(
    () => (initialData?.caseStudies && initialData.caseStudies.length > 0 ? initialData.caseStudies : caseStudiesData),
    [initialData]
  );
  const [chapterStates, setChapterStates] = useState<ChapterState[]>([
    'idle',
    'idle',
    'idle',
    'idle',
    'idle',
    'idle',
    'idle',
    'idle',
  ]);
  const [activeFamilyIdx, setActiveFamilyIdx] = useState<number>(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);
  const [activePackagedIdx, setActivePackagedIdx] = useState<number>(0);
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);
  const [milestoneIdx, setMilestoneIdx] = useState<number>(0);
  const [showScrollCue, setShowScrollCue] = useState<boolean>(true);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [marqueePaused, setMarqueePaused] = useState<boolean>(false);

  const transitionTokenRef = useRef(0);
  const subscriberChapterRef = useRef(-1);
  const activeChapterRef = useRef(-1);
  const activeFamilyIdxRef = useRef(0);
  const showScrollCueRef = useRef(true);
  const milestoneScrubberRef = useRef<HTMLDivElement>(null);
  const isDraggingMilestoneRef = useRef(false);
  const touchStartXRef = useRef(0);
  const scrollCueIdleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const chapterWrapperCacheRef = useRef<Map<number, HTMLElement | null>>(new Map());
  const milestoneIdxRef = useRef(0);

  // Subscribe to ScrollDirector
  useEffect(() => {
    const unsubscribe = scrollDirector.subscribe((state) => {
      const scroll = state.currentScroll;
      const ch = state.activeChapter;
      if (subscriberChapterRef.current !== ch) {
        subscriberChapterRef.current = ch;
        setActiveChapter(ch);
      }

      // Synchronize sequential step sub-element states
      if (state.currentStepData) {
        const step = state.currentStepData;
        if (step.subType === 'milestone' && typeof step.subIndex === 'number') {
          milestoneIdxRef.current = step.subIndex;
          setMilestoneIdx(step.subIndex);
        } else if (step.subType === 'family' && typeof step.subIndex === 'number') {
          if (activeFamilyIdxRef.current !== step.subIndex) {
            activeFamilyIdxRef.current = step.subIndex;
            setActiveFamilyIdx(step.subIndex);
            if (typeof window !== 'undefined') {
              window.dispatchEvent(
                new CustomEvent('inkit-satellite-highlight', { detail: { index: step.subIndex } })
              );
            }
          }
        } else if (step.subType === 'packaged' && typeof step.subIndex === 'number') {
          setActivePackagedIdx(step.subIndex);
        } else if (step.subType === 'pillar' && typeof step.subIndex === 'number') {
          setActivePillarIdx(step.subIndex);
          if (typeof window !== 'undefined') {
            window.dispatchEvent(
              new CustomEvent('inkit-satellite-highlight', { detail: { index: step.subIndex } })
            );
          }
        } else if (step.subType === 'proofTab' && typeof step.subValue === 'string') {
          setActiveProofTab(step.subValue as 'testimonials' | 'cases' | 'insights');
        }
      }

      // Chapter 2 (Slide 2: Welcome & Milestones) continuous scroll scrub through all 12 key events
      const ch2Start = CHAPTER_STARTS[1] ?? 0.106;
      const ch2End = CHAPTER_STARTS[2] ?? 0.205;
      if (scroll >= ch2Start && scroll < ch2End) {
        const milestoneProgress = (scroll - ch2Start) / Math.max(0.001, ch2End - ch2Start);
        const targetIdx = Math.min(MILESTONES.length - 1, Math.max(0, Math.floor(milestoneProgress * MILESTONES.length)));
        if (milestoneIdxRef.current !== targetIdx) {
          milestoneIdxRef.current = targetIdx;
          setMilestoneIdx(targetIdx);
          if (typeof window !== 'undefined') {
            window.dispatchEvent(
              new CustomEvent('inkit-milestone-highlight', { detail: { index: targetIdx } })
            );
          }
        }
      }

      // Chapter 3 sub-beat synchronization (pillar & spotlight service)
      const ch3Start = CHAPTER_STARTS[2] ?? 0.205;
      const ch3End = CHAPTER_STARTS[3] ?? 0.467;
      if (scroll >= ch3Start && scroll < ch3End) {
        const beatProgress = (scroll - ch3Start) / Math.max(0.001, ch3End - ch3Start);
        const beat = Math.min(3, Math.max(0, Math.floor(beatProgress * 4)));
        if (activeFamilyIdxRef.current !== beat) {
          activeFamilyIdxRef.current = beat;
          setActiveFamilyIdx(beat);
          if (typeof window !== 'undefined') {
            window.dispatchEvent(
              new CustomEvent('inkit-satellite-highlight', { detail: { index: beat } })
            );
          }
        }
        const famServices = CAPABILITY_FAMILIES[beat].services;
        const subP = (beatProgress * 4) - beat;
        const sIdx = Math.min(famServices.length - 1, Math.max(0, Math.floor(subP * famServices.length)));
        setActiveServiceIdx(sIdx);
      }

      // Scroll cue visibility: hides after scroll > 0.02
      if (ch === 0) {
        if (scroll > 0.02) {
          if (showScrollCueRef.current) {
            showScrollCueRef.current = false;
            setShowScrollCue(false);
          }
          if (scrollCueIdleTimerRef.current) clearTimeout(scrollCueIdleTimerRef.current);
          scrollCueIdleTimerRef.current = setTimeout(() => {
            if (subscriberChapterRef.current === 0) {
              showScrollCueRef.current = true;
              setShowScrollCue(true);
            }
          }, 6000);
        } else {
          if (!showScrollCueRef.current) {
            showScrollCueRef.current = true;
            setShowScrollCue(true);
          }
        }
      } else {
        if (showScrollCueRef.current) {
          showScrollCueRef.current = false;
          setShowScrollCue(false);
        }
      }

      // Restrained chapter progress opacity (no scroll-tied skew or wave parallax)
      const isReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!isReduced && typeof document !== 'undefined') {
        const range = CHAPTER_RANGES[ch] || CHAPTER_RANGES[0];
        const span = Math.max(0.001, range.end - range.start);
        const p = Math.max(0, Math.min(1, (scroll - range.start) / span));

        // Opacity 1 until 88%, then fades cleanly to 0 by 100%
        const progressOpacity = p < 0.88 ? 1 : Math.max(0, 1 - (p - 0.88) / 0.12);

        let activeEl = chapterWrapperCacheRef.current.get(ch);
        if (activeEl === undefined) {
          activeEl = document.querySelector<HTMLElement>(
            `.chapter-safe-wrapper[data-chapter="${ch}"]`
          );
          chapterWrapperCacheRef.current.set(ch, activeEl);
        }
        if (activeEl) {
          activeEl.style.setProperty('--progress-opacity', `${progressOpacity.toFixed(3)}`);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Global Keyboard Navigation (↑/↓, PageUp/Down, Space, J/K, Home/End, digits 1–7)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if focus is in an input, textarea, select, or modal dialog
      const target = (e.target instanceof Element ? e.target : null) as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable ||
          target.closest?.('[role="dialog"]') ||
          target.closest?.('[role="combobox"]'))
      ) {
        return;
      }

      const key = e.key;

      // Digits 1-9 jump directly to chapters 0-8 (§4.1)
      if (/^[1-9]$/.test(key)) {
        e.preventDefault();
        const chTarget = parseInt(key, 10) - 1;
        scrollDirector.scrollToChapter(chTarget);
        return;
      }

      // Next step: ArrowDown, PageDown, j, J, Space (without Shift)
      if (
        key === 'ArrowDown' ||
        key === 'PageDown' ||
        key === 'j' ||
        key === 'J' ||
        (key === ' ' && !e.shiftKey)
      ) {
        e.preventDefault();
        scrollDirector.stepNext();
        return;
      }

      // Previous step: ArrowUp, PageUp, k, K, Shift+Space
      if (
        key === 'ArrowUp' ||
        key === 'PageUp' ||
        key === 'k' ||
        key === 'K' ||
        (key === ' ' && e.shiftKey)
      ) {
        e.preventDefault();
        scrollDirector.stepPrev();
        return;
      }

      // Home: First step (Hero)
      if (key === 'Home') {
        e.preventDefault();
        scrollDirector.goToStep(0);
        return;
      }

      // End: Last step (Footer)
      if (key === 'End') {
        e.preventDefault();
        scrollDirector.goToStep(scrollDirector.totalSteps - 1);
        return;
      }

      // Digits 1-8 jump directly to that chapter's primary step
      if (/^[1-8]$/.test(key)) {
        e.preventDefault();
        const chTarget = parseInt(key, 10) - 1;
        scrollDirector.goToChapterStep(chTarget);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Constellation synchronization for Chapter 2 Milestones
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-constellation-node', {
          detail: { type: 'milestones', index: milestoneIdx },
        })
      );
    }
  }, [milestoneIdx]);

  // Constellation synchronization for Chapter 3 Service Families
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-constellation-node', {
          detail: { type: 'families', index: -1, familyIndex: activeFamilyIdx },
        })
      );
    }
  }, [activeFamilyIdx]);

  // Intro Coordination (§D)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleEnterCh1 = () => {
      setChapterStates((states) => states.map((s, i) => (i === 0 ? 'entering' : s)));
    };

    const handleComplete = () => {
      setChapterStates(['active', 'idle', 'idle', 'idle', 'idle', 'idle', 'idle', 'idle']);
    };

    if (
      document.documentElement.getAttribute('data-chrome') === 'ready' ||
      (window as unknown as { __SCREENSHOT?: string }).__SCREENSHOT === '1' ||
      window.location.search.includes('intro=0')
    ) {
      handleComplete();
    }

    window.addEventListener('inkit-chrome-ready', handleComplete);
    window.addEventListener('inkit-intro-done', handleComplete);
    window.addEventListener('inkit-intro-enter-ch1', handleEnterCh1);
    window.addEventListener('inkit-intro-complete', handleComplete);

    return () => {
      window.removeEventListener('inkit-chrome-ready', handleComplete);
      window.removeEventListener('inkit-intro-done', handleComplete);
      window.removeEventListener('inkit-intro-enter-ch1', handleEnterCh1);
      window.removeEventListener('inkit-intro-complete', handleComplete);
    };
  }, []);

  // Kinetic Type State Machine (§B4)
  useEffect(() => {
    const prev = activeChapterRef.current;
    if (prev === activeChapter) return;
    activeChapterRef.current = activeChapter;

    if (prev === -1) {
      setChapterStates((states) =>
        states.map((_, i) => (i === activeChapter ? 'active' : 'idle'))
      );
      return;
    }

    const token = ++transitionTokenRef.current;

    // 1. If scroll jumped >= 1 chapter, snap skipped chapters to 'idle'
    // and start exiting on the previous active chapter
    setChapterStates((states) =>
      states.map((s, i) => {
        if (i === prev) return 'exiting';
        if (i === activeChapter) return s === 'active' ? 'active' : 'idle';
        return 'idle';
      })
    );

    // 2. Start entering when previous chapter reaches >= 70% of exit (≈ 180ms)
    const enterTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === activeChapter ? 'entering' : s))
      );
    }, 180);

    // 3. Complete exit for previous chapter (250ms)
    const exitTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === prev ? 'idle' : s))
      );
    }, 250);

    // 4. Complete entrance -> active state (650ms, filter guaranteed 'none')
    const activeTimer = setTimeout(() => {
      if (transitionTokenRef.current !== token) return;
      setChapterStates((states) =>
        states.map((s, i) => (i === activeChapter ? 'active' : s))
      );
    }, 650);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(exitTimer);
      clearTimeout(activeTimer);
    };
  }, [activeChapter]);

  // Ensure slides render at natural 1.0 scale without downscale degradation
  useEffect(() => {
    const handleFit = () => {
      const wrappers = document.querySelectorAll<HTMLElement>('.chapter-safe-wrapper');
      wrappers.forEach((wrapper) => {
        wrapper.style.setProperty('--fit', '1');
      });
    };

    handleFit();
  }, []);

  // Handle capability family tab click
  const handleFamilySelect = useCallback((idx: number) => {
    setActiveFamilyIdx(idx);
    const ch3Start = CHAPTER_STARTS[2] ?? 0.205;
    const ch3End = CHAPTER_STARTS[3] ?? 0.467;
    const target = ch3Start + (idx + 0.5) * ((ch3End - ch3Start) / 4);
    scrollDirector.scrollToPosition(target);
  }, []);

  // Capability family tab keyboard navigation (left/right for pillars, up/down for services)
  const handleFamilyKeyDown = (e: React.KeyboardEvent, currentIdx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIdx = (currentIdx + 1) % CAPABILITY_FAMILIES.length;
      handleFamilySelect(nextIdx);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIdx = (currentIdx - 1 + CAPABILITY_FAMILIES.length) % CAPABILITY_FAMILIES.length;
      handleFamilySelect(prevIdx);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const services = CAPABILITY_FAMILIES[currentIdx].services;
      setActiveServiceIdx((prev) => Math.min(services.length - 1, prev + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveServiceIdx((prev) => Math.max(0, prev - 1));
    }
  };

  // Milestone scrubber pointer / drag handler
  const handleScrubberPointer = (clientX: number) => {
    if (!milestoneScrubberRef.current) return;
    const rect = milestoneScrubberRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const idx = Math.min(MILESTONES.length - 1, Math.max(0, Math.round(ratio * (MILESTONES.length - 1))));
    milestoneIdxRef.current = idx;
    setMilestoneIdx(idx);
  };

  // Handler to smoothly jump to Chapter 6 and switch testimonial when client clicked from marquee (§4.3)
  const handleSelectTestimonialClient = useCallback((testimonialId: string) => {
    scrollDirector.scrollToChapter(5); // Chapter 6: Proof
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('inkit-select-testimonial', { detail: { id: testimonialId } })
      );
    }
  }, []);

  // Email copy handler for Consultation CTA
  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    const email = 'info@inkitsolutions.com.au';
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        setCopiedEmail(true);
        showToast('Copied: info@inkitsolutions.com.au');
        setTimeout(() => setCopiedEmail(false), 2000);
      }).catch(() => {
        showToast('info@inkitsolutions.com.au');
      });
    } else {
      showToast('info@inkitsolutions.com.au');
    }
  };

  return (
    <div className="slides-container fixed inset-0 pointer-events-none overflow-hidden z-10">
      {/* Polite Live Region for Screen Readers Announcing Chapter Transitions */}
      <div role="status" aria-live="polite" className="sr-only">
        {`Chapter ${activeChapter + 1} of 8: ${CHAPTER_TITLES[activeChapter]}`}
      </div>

      {/* Global Bottom-Left Interactive Chapter Wayfinder */}
      <nav
        aria-label="Chapter step navigation"
        className="chapter-counter fixed bottom-5 left-[var(--safe-x,24px)] z-20 pointer-events-auto flex items-center gap-1.5 rounded-full bg-[#050B17]/80 border border-white/15 backdrop-blur-md px-2 py-1 text-xs font-sans text-slate-300 shadow-lg select-none"
      >
        <button
          type="button"
          onClick={() => scrollDirector.scrollToChapter(Math.max(0, activeChapter - 1))}
          disabled={activeChapter === 0}
          aria-label="Previous chapter"
          className="w-6 h-6 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronUp className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-1.5 px-1.5">
          <span data-numeric className="font-semibold text-white tabular-nums tracking-wider text-xs">
            {activeChapter + 1}/8
          </span>
          <span className="text-white/25">·</span>
          <span className="text-xs font-medium text-[#65DCD0] max-w-[110px] sm:max-w-none truncate">
            {CHAPTER_RAIL_NAMES[activeChapter] || `Chapter ${activeChapter + 1}`}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            scrollDirector.scrollToChapter(activeChapter < 7 ? activeChapter + 1 : 0)
          }
          aria-label={
            activeChapter < 7
              ? `Next chapter: ${CHAPTER_RAIL_NAMES[activeChapter + 1]}`
              : 'Back to top'
          }
          className="inline-flex items-center gap-1 h-6 pl-2 pr-2.5 rounded-full bg-[#22A9A2]/15 hover:bg-[#22A9A2]/25 border border-[#22A9A2]/30 text-[#54F0E4] hover:text-white text-xs font-medium transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline">
            {activeChapter < 7 ? `Next: ${CHAPTER_RAIL_NAMES[activeChapter + 1]}` : 'Top'}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${
              activeChapter === 7 ? 'rotate-180' : ''
            }`}
          />
        </button>
      </nav>

      {/* Chapter 1 Interactive Scroll Cue (Bottom-Center) */}
      {activeChapter === 0 && (
        <button
          type="button"
          onClick={() => scrollDirector.scrollToChapter(1)}
          aria-label="Scroll to Who We Are section"
          className={`scroll-cue fixed bottom-5 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 transition-opacity duration-500 z-20 pointer-events-auto cursor-pointer group ${
            showScrollCue ? 'opacity-90 hover:opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          data-cursor="SCROLL"
        >
          <span className="text-xs font-sans font-semibold tracking-widest uppercase text-slate-300 group-hover:text-[#65DCD0] transition-colors drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            Explore Story
          </span>
          <ChevronDown className="w-4 h-4 text-[#54F0E4] animate-bounce" />
        </button>
      )}

      {/* ============================================================
          CHAPTER 1: HERO
          Range: [0.00, 0.14)
          Planet: Left (cx: 0.26, cy: 0.54, ⌀: 0.62)
          Text: Right (x: 0.52 - 0.94, centered vertically)
          ============================================================ */}
      <section
        id="slide-ch1-hero-left"
        aria-label="Chapter 1: Let’s do it Together"
        data-chapter="0"
        data-state={chapterStates[0]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[0] !== 'idle' ? 'active opacity-100 z-10' : 'opacity-0 z-0'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          display: 'grid',
          alignContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-end pointer-events-none"
          style={{
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[48%] xl:w-[46%] max-w-[620px] max-h-[calc(100vh-var(--safe-top)-var(--safe-bottom))] overflow-y-auto scrollbar-none space-y-2 sm:space-y-2.5 py-2 sm:py-3.5 px-3.5 sm:px-5 rounded-3xl pointer-events-auto text-left"
          >
            {/* Eyebrow Pill: Linear-grade with concentric radar beacon */}
            <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0] text-[11px] font-semibold tracking-[0.14em] uppercase shadow-[0_0_20px_rgba(34,169,162,0.12)]">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="radar-ping-ring absolute inline-flex h-full w-full rounded-full bg-[#22A9A2]/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22A9A2]" />
              </span>
              <span>SAP Gold Partner · Clean-Core &amp; Enterprise AI</span>
            </div>

            {/* Title: Display L (Uniform scale across all chapters) */}
            <SplitTitle
              text="Enterprise SAP & Cloud Transformation"
              as="h1"
              size="display-l"
            />

            {/* Lead: Clear Positioning (What, Who, Value) */}
            <p className="slide-desc chapter-lead text-slate-300 text-xs sm:text-sm leading-relaxed max-w-[48ch] font-normal">
              We help global enterprises modernize SAP S/4HANA, SuccessFactors, CX, PeopleSoft, and BTP—faster, upgrade-safe, and backed by ISO/IEC 27001 governance.
            </p>

            {/* Enterprise Delivery Highlights */}
            <div className="chapter-item-row grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-0.5" style={{ '--item-delay': '0.14s' } as React.CSSProperties}>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.035] border border-white/[0.06]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#54F0E4] shrink-0" />
                <span className="text-xs text-slate-200 font-medium truncate">Clean-Core BTP</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.035] border border-white/[0.06]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span className="text-xs text-slate-200 font-medium truncate">14-Wk Rapid Delivery</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.035] border border-white/[0.06]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9B6BFF] shrink-0" />
                <span className="text-xs text-slate-200 font-medium truncate">24/7 Managed AMS</span>
              </div>
            </div>

            {/* Live Telemetry Bar */}
            <div className="chapter-item-row telemetry-strip flex flex-wrap items-center gap-1.5 pt-0.5 font-mono text-xs" style={{ '--item-delay': '0.20s' } as React.CSSProperties}>
              <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#54F0E4] font-semibold text-[10.5px] select-none">
                50+ Global Deployments
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-white text-[10.5px] select-none">
                300+ Senior Consultants
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-sky-300 text-[10.5px] select-none">
                14-Wk Rapid Packages
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-teal-300 text-[10.5px] select-none">
                24/7 Managed AMS
              </span>
            </div>

            {/* CTAs: High-End Linear × Apple tactile buttons */}
            <div className="chapter-actions flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/contact-us"
                data-cursor="EXPLORE"
                className="magnetic-cta group inline-flex items-center gap-2 h-[42px] sm:h-[46px] px-5 sm:px-6 rounded-full specular-primary-btn text-[#04201E] font-semibold text-xs sm:text-sm tracking-normal cursor-pointer active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <span>Start Project Enquiry</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => scrollDirector.scrollToChapter(2)}
                data-cursor="VIEW"
                className="magnetic-cta inline-flex items-center gap-2 h-[42px] sm:h-[46px] px-5 sm:px-6 rounded-full specular-glass-btn text-[#F4F7FA] font-semibold text-xs sm:text-sm tracking-normal cursor-pointer active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <span>Explore Capabilities</span>
              </button>

              <a
                href="https://www.sap.com/australia/partner/partner-finder/ink-it-solutions-pty-ltd.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/[0.09] bg-white/[0.03] text-[10px] font-mono uppercase tracking-[0.15em] text-sky-300 hover:border-sky-300/30 hover:bg-sky-400/[0.08] hover:text-sky-200 transition-all duration-300"
              >
                <span>Verify SAP Profile</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 2: WELCOME (ABOUT)
          Range: [0.14, 0.28)
          Planet: Right (cx: 0.74, cy: 0.52, ⌀: 0.56, yaw: -28°)
          Text: Left (x: 0.06 - 0.46)
          Year scrubber from data/milestones.ts (12 ticks: 2014-2026)
          ============================================================ */}
      <section
        id="slide-ch2-clean-core"
        aria-label="Chapter 2: INK IT SOLUTIONS"
        data-chapter="1"
        data-state={chapterStates[1]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[1] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-start pointer-events-none"
          style={{
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[50%] xl:w-[48%] max-w-[640px] max-h-[calc(100vh-var(--safe-top)-var(--safe-bottom))] overflow-y-auto scrollbar-none space-y-2 sm:space-y-2.5 py-2 sm:py-3 px-3 sm:px-5 rounded-3xl pointer-events-auto text-left"
          >
            <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0] text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shadow-[0_0_6px_#22A9A2]" />
              <span>EST. 2014 · Melbourne, Australia</span>
            </div>

            {/* Title: Display L (Uniform scale across all chapters) */}
            <SplitTitle text="INK IT SOLUTIONS" tealPrefix="INK IT" whiteSuffix="SOLUTIONS" size="display-l" />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-medium text-[#65DCD0] tracking-tight">
                Enterprise scale with human precision.
              </p>
              <a
                href="https://www.sap.com/australia/partner/partner-finder/ink-it-solutions-pty-ltd.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-white/[0.09] bg-white/[0.03] text-[10px] font-mono uppercase tracking-[0.16em] text-sky-300 hover:border-sky-300/30 hover:bg-sky-400/[0.08] hover:text-sky-200 transition-all"
              >
                <span>Verify SAP Partner Profile</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            <p className="slide-desc chapter-lead text-slate-300 text-xs sm:text-sm leading-snug max-w-[50ch] font-normal">
              Global IT consultancy specialising in enterprise cloud architectures with a primary focus on SAP solutions.
            </p>

            {/* Strategic Credential & Delivery Points */}
            <div className="chapter-item-row grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5" style={{ '--item-delay': '0.12s' } as React.CSSProperties}>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#22A9A2]/35 transition-colors">
                <div className="w-14 h-8 rounded-md bg-white/95 flex items-center justify-center px-1.5 shrink-0 shadow-sm">
                  <Image src="/brand/sap-gold-logo.png" alt="SAP Gold Partner" width={56} height={24} className="w-auto h-5 object-contain" />
                </div>
                <span className="text-xs text-slate-100 truncate font-medium">SAP Gold &amp; PCOE Partner</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#22A9A2]/35 transition-colors">
                <div className="w-14 h-8 rounded-md bg-white/95 flex items-center justify-center px-1.5 shrink-0 shadow-sm">
                  <Image src="/brand/iso-27001-badge.svg" alt="ISO 27001" width={56} height={24} className="w-auto h-5 object-contain" />
                </div>
                <span className="text-xs text-slate-100 truncate font-medium">ISO/IEC 27001:2022 ISMS</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#38BDF8]/35 transition-colors">
                <div className="w-14 h-8 rounded-md bg-white/95 flex items-center justify-center px-1.5 shrink-0 shadow-sm">
                  <Image src="/brand/oracle-partner-logo.png" alt="Oracle Partner" width={56} height={24} className="w-auto h-5 object-contain" />
                </div>
                <span className="text-xs text-slate-100 truncate font-medium">Oracle Partner &amp; PeopleSoft</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#9B6BFF]/35 transition-colors">
                <div className="w-14 h-8 rounded-md bg-[#9B6BFF]/15 border border-[#9B6BFF]/30 flex items-center justify-center shrink-0">
                  <Globe2 className="w-4 h-4 text-[#9B6BFF]" />
                </div>
                <span className="text-xs text-slate-100 truncate font-medium">Australia · APAC · MEA · US</span>
              </div>
            </div>

            {/* Verified Animated Business Metrics Strip */}
            <div className="chapter-item-row telemetry-strip grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 sm:p-2 rounded-xl border border-white/[0.08] bg-gradient-to-r from-white/[0.035] via-white/[0.015] to-white/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-left" style={{ '--item-delay': '0.18s' } as React.CSSProperties}>
              <div className="p-1 sm:p-1.5 rounded-lg hover:bg-white/[0.06] transition-all">
                <AnimatedCounter
                  value="300+"
                  active={chapterStates[1] !== 'idle'}
                  className="text-sm sm:text-base font-extrabold font-mono text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)] block"
                />
                <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-wider text-white block mt-0.5">Consultants</span>
                <span className="text-[9px] text-slate-400 font-light block line-clamp-1">Certified SAP &amp; Cloud</span>
              </div>
              <div className="p-1 sm:p-1.5 rounded-lg hover:bg-white/[0.06] transition-all border-l border-white/[0.08]">
                <AnimatedCounter
                  value="50+"
                  active={chapterStates[1] !== 'idle'}
                  className="text-sm sm:text-base font-extrabold font-mono text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)] block"
                />
                <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-wider text-white block mt-0.5">Enterprise Clients</span>
                <span className="text-[9px] text-slate-400 font-light block line-clamp-1">Global Enterprises</span>
              </div>
              <div className="p-1 sm:p-1.5 rounded-lg hover:bg-white/[0.06] transition-all border-l border-white/[0.08]">
                <AnimatedCounter
                  value="30+"
                  active={chapterStates[1] !== 'idle'}
                  className="text-sm sm:text-base font-extrabold font-mono text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)] block"
                />
                <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-wider text-white block mt-0.5">Packaged Solutions</span>
                <span className="text-[9px] text-slate-400 font-light block line-clamp-1">SAP Qualified</span>
              </div>
              <div className="p-1 sm:p-1.5 rounded-lg hover:bg-white/[0.06] transition-all border-l border-white/[0.08]">
                <AnimatedCounter
                  value="45+"
                  active={chapterStates[1] !== 'idle'}
                  className="text-sm sm:text-base font-extrabold font-mono text-[#54F0E4] drop-shadow-[0_0_12px_rgba(84,240,228,0.25)] block"
                />
                <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-wider text-white block mt-0.5">Delivered PoCs</span>
                <span className="text-[9px] text-slate-400 font-light block line-clamp-1">Clean-Core ROI</span>
              </div>
            </div>

            {/* Interactive Milestone Year Scrubber */}
            <div className="chapter-item-row space-y-1 pt-0.5 border-t border-white/10" style={{ '--item-delay': '0.24s' } as React.CSSProperties}>
              <div className="flex items-center justify-between text-xs font-sans font-medium text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-[#22A9A2]/15 text-[#54F0E4] font-mono text-[10px] font-bold border border-[#22A9A2]/30">
                    {MILESTONES[milestoneIdx].year}
                  </span>
                  <span className="text-white text-xs font-semibold tracking-wide">
                    {MILESTONES[milestoneIdx].tag}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous milestone"
                    disabled={milestoneIdx === 0}
                    onClick={() => {
                      const next = Math.max(0, milestoneIdx - 1);
                      milestoneIdxRef.current = next;
                      setMilestoneIdx(next);
                    }}
                    className="w-5 h-5 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3 h-3" />
                  </button>
                  <span className="text-[11px] font-mono text-slate-400">
                    {milestoneIdx + 1}/{MILESTONES.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next milestone"
                    disabled={milestoneIdx === MILESTONES.length - 1}
                    onClick={() => {
                      const next = Math.min(MILESTONES.length - 1, milestoneIdx + 1);
                      milestoneIdxRef.current = next;
                      setMilestoneIdx(next);
                    }}
                    className="w-5 h-5 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* 12 Ticks Scrubber Slider with Glowing Connected Rail */}
              <div
                ref={milestoneScrubberRef}
                role="slider"
                tabIndex={0}
                aria-label="Ink IT Journey Milestones Scrubber"
                aria-valuemin={0}
                aria-valuemax={MILESTONES.length - 1}
                aria-valuenow={milestoneIdx}
                aria-valuetext={`${MILESTONES[milestoneIdx].year}: ${MILESTONES[milestoneIdx].title}`}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    const next = Math.min(MILESTONES.length - 1, milestoneIdx + 1);
                    milestoneIdxRef.current = next;
                    setMilestoneIdx(next);
                  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = Math.max(0, milestoneIdx - 1);
                    milestoneIdxRef.current = next;
                    setMilestoneIdx(next);
                  }
                }}
                onPointerDown={(e) => {
                  isDraggingMilestoneRef.current = true;
                  handleScrubberPointer(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (isDraggingMilestoneRef.current) {
                    handleScrubberPointer(e.clientX);
                  }
                }}
                onPointerUp={() => {
                  isDraggingMilestoneRef.current = false;
                }}
                onPointerCancel={() => {
                  isDraggingMilestoneRef.current = false;
                }}
                className="relative h-4 sm:h-5 flex items-center cursor-pointer select-none group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2] rounded-md px-1"
              >
                {/* Background Track Line */}
                <div className="absolute inset-x-1 h-[2px] bg-white/15 group-hover:bg-white/25 transition-colors" />

                {/* Active Filled Glowing Track */}
                <div
                  className="absolute left-1 h-[2px] bg-gradient-to-r from-[#22A9A2] to-[#65DCD0] shadow-[0_0_8px_rgba(34,169,162,0.6)] transition-all duration-150"
                  style={{
                    width: `${(milestoneIdx / (MILESTONES.length - 1)) * 100}%`,
                  }}
                />

                {/* 12 Ticks */}
                <div className="relative w-full flex justify-between items-center z-10 pointer-events-none">
                  {MILESTONES.map((m, idx) => {
                    const isSelected = milestoneIdx === idx;
                    const isPassed = idx <= milestoneIdx;
                    return (
                      <div
                        key={m.year}
                        className={`transition-all duration-200 flex flex-col items-center ${
                          isSelected
                            ? 'w-2.5 h-2.5 rounded-full bg-[#54F0E4] ring-2 ring-[#22A9A2]/50 shadow-[0_0_8px_#54F0E4] scale-110'
                            : isPassed
                            ? 'w-1.5 h-1.5 rounded-full bg-[#22A9A2]'
                            : 'w-1 h-1 rounded-full bg-white/30 group-hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Active Milestone Display Box */}
              <div className="p-2 sm:p-2.5 rounded-xl linear-surface border-l-2 border-l-[#22A9A2] transition-all duration-200">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                    {MILESTONES[milestoneIdx].title}
                  </h4>
                  <Link
                    href="/our-story"
                    data-cursor="VIEW"
                    className="group inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#21C9BE] hover:text-[#54F0E4] transition-colors shrink-0"
                  >
                    <span>Our Story</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed font-light line-clamp-2">
                  {MILESTONES[milestoneIdx].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 3: CAPABILITIES (DISCOVER WHAT WE DO)
          Range: [0.28, 0.58)
          Planet: Left (cx: 0.22, cy: 0.52, ⌀: 0.48)
          Text: Right (x: 0.50 - 0.95)
          WAI-ARIA tablist with Arrow Keys, Prev/Next buttons, touch swipe
          ============================================================ */}
      <section
        id="slide-ch3-capability-constellation"
        aria-label="Chapter 3: Discover What We Do"
        data-chapter="2"
        data-state={chapterStates[2]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[2] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-end pointer-events-none"
          style={{
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[50%] xl:w-[48%] max-w-[640px] max-h-[calc(100vh-var(--safe-top)-var(--safe-bottom))] overflow-y-auto scrollbar-none space-y-2 sm:space-y-2.5 py-2 sm:py-3 px-3 sm:px-5 rounded-3xl pointer-events-auto text-left"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const diff = e.changedTouches[0].clientX - touchStartXRef.current;
              if (diff > 50 && activeFamilyIdx > 0) {
                handleFamilySelect(activeFamilyIdx - 1);
              } else if (diff < -50 && activeFamilyIdx < 3) {
                handleFamilySelect(activeFamilyIdx + 1);
              }
            }}
          >
            {/* Uniform Eyebrow Pill */}
            <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0] text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shadow-[0_0_6px_#22A9A2]" />
              <span>Enterprise Ecosystem · 25 Solutions</span>
            </div>

            {/* Title: Display L (Uniform scale across all chapters) */}
            <SplitTitle text="What We Do" size="display-l" />

            <p className="slide-desc chapter-lead text-slate-300 text-xs sm:text-sm leading-snug max-w-[48ch] font-normal">
              Connected SAP and cloud capabilities across Customer Experience, Core ERP, People &amp; Workforce, and AI &amp; BTP.
            </p>

            {/* Domain navigation & Tablist row */}
            <div className="flex items-center justify-between gap-2 pb-1 border-b border-white/[0.08]">
              <div
                role="tablist"
                aria-label="Capability Families"
                className="flex flex-wrap gap-1.5"
              >
                {CAPABILITY_FAMILIES.map((fam, idx) => {
                  const isActive = activeFamilyIdx === idx;
                  return (
                    <button
                      key={fam.id}
                      role="tab"
                      id={`tab-${fam.id}`}
                      aria-selected={isActive}
                      aria-controls={`family-panel-${fam.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onKeyDown={(e) => handleFamilyKeyDown(e, idx)}
                      onClick={() => handleFamilySelect(idx)}
                      className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22A9A2] ${
                        isActive
                          ? 'bg-white/[0.12] text-white border shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                          : 'bg-white/[0.035] text-slate-300 hover:bg-white/[0.07] border border-transparent'
                      }`}
                      style={{
                        borderColor: isActive ? fam.color : 'transparent',
                        boxShadow: isActive ? `0 0 16px ${fam.color}35, inset 0 1px 0 rgba(255,255,255,0.2)` : undefined,
                      }}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? 'shadow-[0_0_8px_currentColor]' : ''}`}
                        style={{ backgroundColor: fam.color, color: fam.color }}
                      />
                      <span>{fam.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Previous capability family"
                  disabled={activeFamilyIdx === 0}
                  onClick={() => handleFamilySelect(Math.max(0, activeFamilyIdx - 1))}
                  className="w-6 h-6 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <span className="text-[11px] font-mono text-slate-300 font-semibold px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
                  {activeFamilyIdx + 1}/4
                </span>
                <button
                  type="button"
                  aria-label="Next capability family"
                  disabled={activeFamilyIdx === 3}
                  onClick={() => handleFamilySelect(Math.min(3, activeFamilyIdx + 1))}
                  className="w-6 h-6 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Active Family Services: Focused Spotlight Card */}
            {CAPABILITY_FAMILIES.map((family, idx) => {
              const isCurrent = activeFamilyIdx === idx;
              const safeSvcIdx = Math.min(activeServiceIdx, family.services.length - 1);
              const activeSvc = family.services[safeSvcIdx] || family.services[0];

              return (
                <div
                  key={family.id}
                  id={`family-panel-${family.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${family.id}`}
                  className={isCurrent ? 'space-y-2 animate-in fade-in-50 duration-300 ease-out' : 'hidden'}
                >
                  {/* Focused Spotlight Card */}
                  <div
                    className="p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 relative overflow-hidden backdrop-blur-2xl group linear-surface-elevated hover:border-white/20"
                    style={{
                      borderColor: `${family.color}80`,
                      boxShadow: `0 0 32px ${family.color}25, 0 16px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0 shadow-[0_0_8px_currentColor]"
                          style={{ backgroundColor: family.color, color: family.color }}
                        />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#65DCD0]">
                          {family.name}
                        </span>
                      </div>
                      {/* Sub-counter & Within-Pillar Prev/Next Arrows */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-slate-300 font-mono font-medium px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10">
                          {safeSvcIdx + 1}/{family.services.length}
                        </span>
                        <button
                          type="button"
                          aria-label="Previous capability"
                          disabled={safeSvcIdx === 0}
                          onClick={() => setActiveServiceIdx((prev) => Math.max(0, prev - 1))}
                          className="w-5 h-5 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next capability"
                          disabled={safeSvcIdx === family.services.length - 1}
                          onClick={() => setActiveServiceIdx((prev) => Math.min(family.services.length - 1, prev + 1))}
                          className="w-5 h-5 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#22A9A2] disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {(() => {
                      const activeSlug = activeSvc.href.replace(/^\/services\//, '').replace(/\/$/, '');
                      const liveSvc = serviceBySlug.get(activeSlug);
                      const familyMeta = CAPABILITY_PILLAR_META[family.id];
                      return (
                        <>
                          <div className="pt-1.5 space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug">
                                {liveSvc?.title || activeSvc.name}
                              </h3>
                              {liveSvc?.vendor && (
                                <span className="px-2 py-0.5 rounded-full bg-white/[0.08] border border-white/15 text-[10px] font-mono font-medium text-[#65DCD0]">
                                  {liveSvc.vendor}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-200 leading-snug font-normal line-clamp-2">
                              {liveSvc?.shortDescription || activeSvc.description}
                            </p>

                            {/* 3 Key Enterprise Benefits */}
                            {familyMeta?.benefits && familyMeta.benefits.length > 0 && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-0.5">
                                {familyMeta.benefits.map((b) => (
                                  <div key={b} className="flex items-center gap-1.5 text-xs text-slate-300">
                                    <Check className="w-3 h-3 text-[#54F0E4] shrink-0" />
                                    <span className="truncate">{b}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Featured Customer Case Study Spotlight */}
                            {familyMeta?.caseStudy && (
                              <div className="pt-0.5">
                                <Link
                                  href={`/case-study/${familyMeta.caseStudy.slug}`}
                                  className="group flex items-center justify-between gap-2 p-1.5 rounded-lg bg-white/[0.035] hover:bg-white/[0.07] border border-white/[0.08] hover:border-[#22A9A2]/40 transition-all"
                                >
                                  <div className="flex items-center gap-1.5 truncate">
                                    <span className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#22A9A2]/15 text-[#65DCD0] font-semibold shrink-0">
                                      Case Study
                                    </span>
                                    <span className="text-xs text-white font-medium truncate">
                                      {familyMeta.caseStudy.client} — {familyMeta.caseStudy.title}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1 shrink-0">
                                    {familyMeta.caseStudy.metric && (
                                      <span className="text-[10px] font-mono text-[#54F0E4] font-bold">
                                        {familyMeta.caseStudy.metric}
                                      </span>
                                    )}
                                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#54F0E4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                  </div>
                                </Link>
                              </div>
                            )}

                            {liveSvc?.integrationPillars && liveSvc.integrationPillars.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1 pt-0.5">
                                {liveSvc.integrationPillars.slice(0, 3).map((pillar) => (
                                  <span
                                    key={pillar}
                                    className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.09] text-[11px] font-mono text-slate-300"
                                  >
                                    {pillar}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10">
                            <div className="flex flex-wrap items-center gap-2">
                              <Link
                                href={activeSvc.href}
                                data-cursor="EXPLORE"
                                className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl specular-primary-btn text-[#050B17] font-semibold text-xs tracking-wide cursor-pointer active:scale-[0.98] transition-all"
                              >
                                <span>Explore architecture</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                              </Link>
                              <Link
                                href={`/contact-us?service=${encodeURIComponent(activeSlug)}`}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl specular-glass-btn text-xs font-semibold text-white cursor-pointer active:scale-[0.98] transition-all"
                              >
                                <span>Enquire</span>
                              </Link>
                            </div>

                            <Link
                              href="/services"
                              data-cursor="VIEW"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#21C9BE] hover:text-[#65DCD0] uppercase tracking-wider transition-colors"
                            >
                              <span>All services</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 4: PACKAGED SOLUTIONS
          Range: [0.58, 0.70)
          Planet: Right (cx: 0.76, cy: 0.58, ⌀: 0.52, yaw: -40°)
          Text: Left (x: 0.06 - 0.48)
          Hover-expand showing live facts
          ============================================================ */}
      <section
        id="slide-ch4-transformation-engine"
        aria-label="Chapter 4: Premium Packaged Solutions"
        data-chapter="3"
        data-state={chapterStates[3]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[3] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-start pointer-events-none"
          style={{
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[50%] xl:w-[48%] max-w-[640px] max-h-[calc(100vh-var(--safe-top)-var(--safe-bottom))] overflow-y-auto scrollbar-none space-y-2 sm:space-y-2.5 py-2 sm:py-3 px-3 sm:px-5 rounded-3xl pointer-events-auto text-left"
          >
            <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0] text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shadow-[0_0_6px_#22A9A2]" />
              <span>Pre-Built Accelerators · Rapid Go-Live</span>
            </div>

            <SplitTitle text="Packaged Solutions" size="display-l" />

            <p className="slide-desc chapter-lead text-slate-300 text-xs sm:text-sm leading-snug max-w-[48ch] font-normal">
              SAP-certified partner packages and proprietary enterprise accelerators engineered to compress go-live timelines from months to weeks.
            </p>

            {/* Rapid Delivery Highlights */}
            <div className="chapter-item-row grid grid-cols-2 gap-1.5 pt-0.5 text-xs text-slate-300" style={{ '--item-delay': '0.12s' } as React.CSSProperties}>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/[0.035] border border-white/[0.06]">
                <Check className="w-3 h-3 text-[#54F0E4] shrink-0" />
                <span className="truncate">SAP-Certified Pre-Built Templates</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/[0.035] border border-white/[0.06]">
                <Check className="w-3 h-3 text-[#38BDF8] shrink-0" />
                <span className="truncate">Zero-Modification Clean Core</span>
              </div>
            </div>

            {/* Fast Accelerator Selector Tabs (Linear Chips) */}
            <div className="chapter-item-row flex flex-wrap gap-1.5 pb-0.5" style={{ '--item-delay': '0.16s' } as React.CSSProperties}>
              {PACKAGED_SOLUTIONS.map((pkg, idx) => {
                const isActive = activePackagedIdx === idx;
                return (
                  <button
                    key={pkg.slug}
                    type="button"
                    onClick={() => setActivePackagedIdx(idx)}
                    className={`px-2.5 py-1 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-[0_0_12px_rgba(34,169,162,0.4)]'
                        : 'linear-pill text-slate-300 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <span>{pkg.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Packaged Solution Feature Card (High-End Linear Card) */}
            {(() => {
              const activePkg = PACKAGED_SOLUTIONS[activePackagedIdx] || PACKAGED_SOLUTIONS[0];
              const pkgBadge = activePkg.slug.includes('chatink')
                ? { src: '/images/brand/chatink-logo.png', alt: 'ChatInk' }
                : activePkg.slug.includes('sapblox')
                  ? { src: '/images/brand/sapblox-logo.png', alt: 'SAPBlox' }
                  : activePkg.slug.includes('peoplesoft')
                    ? { src: '/brand/oracle-partner-logo.png', alt: 'Oracle Partner' }
                    : { src: '/brand/sap-gold-logo.png', alt: 'SAP Gold Partner' };
              return (
                <div key={activePkg.slug} className="chapter-item-row p-3 sm:p-3.5 rounded-2xl linear-surface-elevated border border-[#22A9A2]/40 shadow-[0_16px_36px_-8px_rgba(34,169,162,0.25),inset_0_1px_0_rgba(255,255,255,0.18)] space-y-2 animate-in fade-in-50 duration-300 ease-out" style={{ '--item-delay': '0.22s' } as React.CSSProperties}>
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 px-2.5 rounded-lg bg-white/95 flex items-center justify-center shrink-0 shadow-sm">
                        <Image src={pkgBadge.src} alt={pkgBadge.alt} width={84} height={24} className="w-auto h-5 object-contain" />
                      </div>
                      <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-full bg-[#22A9A2]/15 text-[#65DCD0] border border-[#22A9A2]/30 uppercase font-semibold">
                        {activePkg.timeline}
                      </span>
                      <span className="text-xs text-slate-300 font-light hidden sm:inline">
                        {activePkg.badge}
                      </span>
                    </div>
                    <Link
                      href={activePkg.sourceUrl}
                      className="group inline-flex items-center gap-1 text-xs font-semibold text-[#54F0E4] hover:text-white transition-colors"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
                      {activePkg.name}
                    </h4>
                    <p className="text-xs text-slate-200 mt-0.5 leading-snug">
                      {activePkg.tagline}
                    </p>
                  </div>

                  {/* 3 Quantified Telemetry Metrics */}
                  <div className="grid grid-cols-3 gap-1.5 pt-0.5 border-t border-white/[0.08]">
                    {activePkg.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="px-2 py-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-center"
                      >
                        <span className="text-xs sm:text-sm font-bold font-mono text-[#54F0E4] block">
                          {m.value}
                        </span>
                        <span className="text-[9.5px] text-slate-300 font-sans truncate block mt-0.5">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <Link
                        href={activePkg.sourceUrl}
                        data-cursor="EXPLORE"
                        className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl specular-primary-btn text-[#050B17] font-semibold text-xs tracking-wide cursor-pointer active:scale-[0.98] transition-all"
                      >
                        <span>View Accelerator</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href={`/contact-us?package=${encodeURIComponent(activePkg.slug)}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl specular-glass-btn text-xs font-semibold text-white cursor-pointer active:scale-[0.98] transition-all"
                      >
                        <span>Enquire</span>
                      </Link>
                    </div>

                    <Link
                      href="/services/premium-packaged-solutions"
                      className="text-xs font-semibold text-[#21C9BE] hover:text-[#65DCD0] uppercase tracking-wider transition-colors inline-flex items-center gap-1"
                    >
                      <span>All Solutions</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 5: WHY CHOOSE US?
          Range: [0.70, 0.80)
          Planet: Top Right (cx: 0.80, cy: 0.30, ⌀: 0.34)
          Text: Title (top left), 4 Live Values across bottom
          Hover/focus on 4 values animates icon and pulses mapped satellite
          ============================================================ */}
      <section
        id="slide-ch5-trusted-enterprise"
        aria-label="Chapter 5: Why Choose Us"
        data-chapter="4"
        data-state={chapterStates[4]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[4] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full max-w-6xl mx-auto max-h-[calc(100vh-var(--safe-top)-var(--safe-bottom))] overflow-y-auto scrollbar-none space-y-2 sm:space-y-2.5"
          style={{
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="max-w-2xl space-y-1.5 p-1 sm:p-2 text-left"
          >
            {/* Verified Accreditation Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0] text-[11px] font-semibold tracking-[0.14em] uppercase">
                <Award className="w-3.5 h-3.5 text-[#54F0E4]" />
                <span>Accredited Excellence · ISO 27001 &amp; SAP Gold</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-medium linear-pill text-sky-300">
                SAP PCoE Partner
              </span>
            </div>

            <SplitTitle text="Why Choose Us?" size="display-l" />
            <p className="slide-desc chapter-lead text-slate-300 text-xs sm:text-sm leading-snug max-w-[48ch] font-normal">
              Experience unparalleled quality and commitment across mission-critical enterprise transformations.
            </p>
          </div>

          {/* Sequential Step Indicator for Chapter 5 */}
          <div className="flex items-center justify-between pt-0.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#65DCD0] flex items-center gap-1.5 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] animate-pulse" />
              <span>Value Pillar {activePillarIdx + 1} of 4</span>
            </span>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    const sIdx = SCROLL_STEPS.findIndex(
                      (s) => s.chapterIndex === 4 && s.subIndex === idx
                    );
                    if (sIdx !== -1) scrollDirector.goToStep(sIdx);
                  }}
                  aria-label={`View value pillar ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activePillarIdx === idx
                      ? 'w-6 bg-[#22A9A2] shadow-[0_0_8px_rgba(34,169,162,0.6)]'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 4 Architectural Value Pillar Cards with Mapped Satellite Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 py-1">
            {/* 0: Around the Clock Support */}
            <div
              tabIndex={0}
              aria-current={activePillarIdx === 0 ? 'true' : undefined}
              onMouseEnter={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 0 } })
                  );
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              onFocus={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 0 } })
                  );
                }
              }}
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className={`chapter-item-row p-3 sm:p-3.5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 rounded-xl linear-surface ${
                activePillarIdx === 0
                  ? 'border-teal-500/80 ring-1 ring-teal-500/50 shadow-[0_16px_40px_-8px_rgba(34,169,162,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-1 bg-white/[0.08]'
                  : 'hover:border-teal-500/50 hover:shadow-[0_16px_40px_-8px_rgba(34,169,162,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:-translate-y-1 opacity-85 hover:opacity-100'
              }`}
              style={{ '--item-delay': '0.04s' } as React.CSSProperties}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-[#65DCD0] flex items-center justify-center border border-teal-500/25 shrink-0 group-hover:scale-110 group-hover:border-[#22A9A2] transition-all duration-300">
                    <Clock className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <span className="text-[9.5px] font-mono tracking-wider uppercase text-teal-300/90 bg-teal-500/15 px-2 py-0.5 rounded border border-teal-500/25 font-medium">
                    24/7/365 Ops
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-xs sm:text-sm font-semibold text-white tracking-wide group-hover:text-[#65DCD0] transition-colors">
                    Around the Clock Support
                  </h4>
                  <p className="text-[10px] font-mono text-teal-400/80 uppercase tracking-wider mt-0.5">
                    Continuous Operations
                  </p>
                </div>
                <p className="text-[11.5px] text-slate-300/90 leading-snug font-light line-clamp-2">
                  Continuous technical and functional operational support to safeguard critical enterprise processes.
                </p>
              </div>

              <div className="pt-2 mt-2 border-t border-white/5 space-y-1 text-[11px] text-slate-400">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#22A9A2] shrink-0 mt-0.5" />
                  <span className="truncate">2 GDCs (India &amp; Malaysia) + AU</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#22A9A2] shrink-0 mt-0.5" />
                  <span className="truncate">Follow-the-sun L1–L3 SLA coverage</span>
                </div>
              </div>
            </div>

            {/* 1: Swift Implementation */}
            <div
              tabIndex={0}
              aria-current={activePillarIdx === 1 ? 'true' : undefined}
              onMouseEnter={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 1 } })
                  );
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              onFocus={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 1 } })
                  );
                }
              }}
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className={`chapter-item-row p-3 sm:p-3.5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 rounded-xl linear-surface ${
                activePillarIdx === 1
                  ? 'border-sky-500/80 ring-1 ring-sky-500/50 shadow-[0_16px_40px_-8px_rgba(56,189,248,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-1 bg-white/[0.08]'
                  : 'hover:border-blue-500/50 hover:shadow-[0_16px_40px_-8px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:-translate-y-1 opacity-85 hover:opacity-100'
              }`}
              style={{ '--item-delay': '0.08s' } as React.CSSProperties}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-[#38BDF8] flex items-center justify-center border border-blue-500/25 shrink-0 group-hover:scale-110 group-hover:border-[#38BDF8] transition-all duration-300">
                    <Zap className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <span className="text-[9.5px] font-mono tracking-wider uppercase text-sky-300/90 bg-sky-500/15 px-2 py-0.5 rounded border border-sky-500/25 font-medium">
                    30+ Accelerators
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-xs sm:text-sm font-semibold text-white tracking-wide group-hover:text-[#38BDF8] transition-colors">
                    Swift Implementation
                  </h4>
                  <p className="text-[10px] font-mono text-sky-400/80 uppercase tracking-wider mt-0.5">
                    Agile Accelerators
                  </p>
                </div>
                <p className="text-[11.5px] text-slate-300/90 leading-snug font-light line-clamp-2">
                  Agile implementation methodologies and pre-configured accelerators to ensure rapid time-to-value.
                </p>
              </div>

              <div className="pt-2 mt-2 border-t border-white/5 space-y-1 text-[11px] text-slate-400">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span className="truncate">HR Imprint &amp; PTF Automation</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span className="truncate">Fast-track S/4HANA &amp; BTP</span>
                </div>
              </div>
            </div>

            {/* 2: ROI Driven Strategy */}
            <div
              tabIndex={0}
              aria-current={activePillarIdx === 2 ? 'true' : undefined}
              onMouseEnter={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 2 } })
                  );
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              onFocus={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 2 } })
                  );
                }
              }}
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className={`chapter-item-row p-3 sm:p-3.5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 rounded-xl linear-surface ${
                activePillarIdx === 2
                  ? 'border-amber-500/80 ring-1 ring-amber-500/50 shadow-[0_16px_40px_-8px_rgba(255,181,71,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-1 bg-white/[0.08]'
                  : 'hover:border-amber-500/50 hover:shadow-[0_16px_40px_-8px_rgba(255,181,71,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:-translate-y-1 opacity-85 hover:opacity-100'
              }`}
              style={{ '--item-delay': '0.12s' } as React.CSSProperties}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-[#FFB547] flex items-center justify-center border border-amber-500/25 shrink-0 group-hover:scale-110 group-hover:border-[#FFB547] transition-all duration-300">
                    <TrendingUp className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <span className="text-[9.5px] font-mono tracking-wider uppercase text-amber-300/90 bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/25 font-medium">
                    Clean Core &amp; ALM
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-xs sm:text-sm font-semibold text-white tracking-wide group-hover:text-[#FFB547] transition-colors">
                    ROI Driven Strategy
                  </h4>
                  <p className="text-[10px] font-mono text-amber-400/80 uppercase tracking-wider mt-0.5">
                    TCO Reduction
                  </p>
                </div>
                <p className="text-[11.5px] text-slate-300/90 leading-snug font-light line-clamp-2">
                  Measurable business outcomes focused on total cost of ownership reduction and operational efficiency.
                </p>
              </div>

              <div className="pt-2 mt-2 border-t border-white/5 space-y-1 text-[11px] text-slate-400">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#FFB547] shrink-0 mt-0.5" />
                  <span className="truncate">TCO reduction across 50+ clients</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#FFB547] shrink-0 mt-0.5" />
                  <span className="truncate">Clean Core architecture for agility</span>
                </div>
              </div>
            </div>

            {/* 3: Customer Driven Focus */}
            <div
              tabIndex={0}
              aria-current={activePillarIdx === 3 ? 'true' : undefined}
              onMouseEnter={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 3 } })
                  );
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              onFocus={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('inkit-satellite-highlight', { detail: { index: 3 } })
                  );
                }
              }}
              onBlur={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('inkit-satellite-clear'));
                }
              }}
              className={`chapter-item-row p-3 sm:p-3.5 flex flex-col justify-between group cursor-pointer focus:outline-none focus-visible:bg-white/5 transition-all duration-300 rounded-xl linear-surface ${
                activePillarIdx === 3
                  ? 'border-violet-500/80 ring-1 ring-violet-500/50 shadow-[0_16px_40px_-8px_rgba(155,107,255,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] -translate-y-1 bg-white/[0.08]'
                  : 'hover:border-violet-500/50 hover:shadow-[0_16px_40px_-8px_rgba(155,107,255,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] hover:-translate-y-1 opacity-85 hover:opacity-100'
              }`}
              style={{ '--item-delay': '0.16s' } as React.CSSProperties}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/10 text-[#9B6BFF] flex items-center justify-center border border-violet-500/25 shrink-0 group-hover:scale-110 group-hover:border-[#9B6BFF] transition-all duration-300">
                    <Users2 className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <span className="text-[9.5px] font-mono tracking-wider uppercase text-purple-300/90 bg-purple-500/15 px-2 py-0.5 rounded border border-purple-500/25 font-medium">
                    Award Winner
                  </span>
                </div>
                <div>
                  <h4 className="chapter-row-title text-xs sm:text-sm font-semibold text-white tracking-wide group-hover:text-[#9B6BFF] transition-colors">
                    Customer Driven Focus
                  </h4>
                  <p className="text-[10px] font-mono text-purple-400/80 uppercase tracking-wider mt-0.5">
                    Embedded Culture
                  </p>
                </div>
                <p className="text-[11.5px] text-slate-300/90 leading-snug font-light line-clamp-2">
                  Dedicated collaborative consulting culture embedding our experts directly into client transformation teams.
                </p>
              </div>

              <div className="pt-2 mt-2 border-t border-white/5 space-y-1 text-[11px] text-slate-400">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#9B6BFF] shrink-0 mt-0.5" />
                  <span className="truncate">SAP ANZ Partner Maturity Award</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#9B6BFF] shrink-0 mt-0.5" />
                  <span className="truncate">SAP Direct Vendor &amp; PCoE Certified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Governance Footer Strip */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 text-xs text-slate-400">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
              <span>SAP Activate Framework · ISO/IEC 27001:2022 ISMS · Clean-Core Architecture</span>
            </span>
            <Link
              href="/about-us"
              className="group inline-flex items-center gap-1.5 text-xs text-[#65DCD0] hover:text-white transition-colors"
            >
              <span>Explore delivery governance</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 6: PROOF (SCALE METRICS + TESTIMONIALS)
          Range: [0.80, 0.92)
          Planet: Center Top (cx: 0.50, cy: 0.22, ⌀: 0.30)
          Testimonial: 9-item logo selector row, 7s auto-advance + progress bar,
          arrows, drag/swipe, aria-live switching
          ============================================================ */}
      <section
        id="slide-ch6-verified-scale"
        aria-label="Chapter 6: Enterprise Proof"
        data-chapter="5"
        data-state={chapterStates[5]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[5] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full max-w-6xl mx-auto max-h-[calc(100vh-var(--safe-top)-var(--safe-bottom))] overflow-y-auto scrollbar-none grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-stretch"
          style={{
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div className="lg:col-span-5 flex flex-col justify-between space-y-2.5 p-3.5 sm:p-4 rounded-2xl border border-white/10 linear-surface-elevated">
            <div className="space-y-1.5">
              <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0] text-[11px] font-semibold tracking-[0.14em] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#54F0E4]" />
                <span>Verified Enterprise Proof</span>
              </div>
              <SplitTitle text="The Inside Scoop" size="display-l" />
              <p className="slide-desc chapter-lead text-slate-300 text-xs sm:text-sm leading-snug font-normal">
                Verified client testimonials, case studies, and enterprise technical insights.
              </p>

              <div
                className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-white/[0.04] border border-white/10 pt-0.5"
                role="tablist"
                aria-label="Proof showcase view"
              >
                {(
                  [
                    { id: 'testimonials', label: 'Testimonials' },
                    { id: 'cases', label: 'Case Studies' },
                    { id: 'insights', label: 'Insights & Press' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeProofTab === tab.id}
                    onClick={() => setActiveProofTab(tab.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      activeProofTab === tab.id
                        ? 'bg-[#22A9A2] text-[#050B17] shadow-[0_0_12px_rgba(34,169,162,0.4)]'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 Stats Rows with Geist Mono tabular figures */}
            <StatTiles active={chapterStates[5] !== 'idle'} />
          </div>

          {/* Right: Dynamic Proof View (Testimonials | Case Studies | Insights) */}
          {activeProofTab === 'testimonials' && (
            <TestimonialPlate
              active={chapterStates[5] !== 'idle'}
              testimonials={initialData?.testimonials}
            />
          )}

          {activeProofTab === 'cases' && (
            <div
              className="chapter-item-row lg:col-span-7 flex flex-col justify-between space-y-3 animate-in fade-in-50 duration-300 ease-out"
              style={{ '--item-delay': '0.15s' } as React.CSSProperties}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#54F0E4]">
                    Production Case Studies · 11 Enterprise Deployments
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    Real Enterprise Transformations
                  </h3>
                </div>
                <Link
                  href="/case-study"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#54F0E4] hover:text-white transition-colors"
                >
                  <span>All Case Studies</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>

              {/* Category Filter Pills from inkit_v2 */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {['All', 'PeopleSoft', 'SuccessFactors', 'SAP FSM', 'INK IT Products'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCaseCategory(cat)}
                    className={`px-2.5 py-1 rounded-full text-xs font-mono transition-all cursor-pointer whitespace-nowrap ${
                      activeCaseCategory === cat
                        ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-[0_0_8px_rgba(34,169,162,0.4)]'
                        : 'bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Filtered Case Studies List */}
              {(() => {
                const filtered = allCaseStudies.filter((cs) => {
                  if (activeCaseCategory === 'All') return true;
                  const c = (cs.category || '').toLowerCase();
                  const target = activeCaseCategory.toLowerCase();
                  if (target === 'peoplesoft') return c.includes('peoplesoft');
                  if (target === 'successfactors') return c.includes('successfactors');
                  if (target === 'sap fsm') return c.includes('fsm');
                  if (target === 'ink it products') return c.includes('ink') || c.includes('product');
                  return true;
                });

                const displayList = filtered.slice(0, 3);
                const [leadCase, ...secondaryCases] = displayList;

                return displayList.length > 0 && leadCase ? (
                  <div className="space-y-3">
                    {/* Featured Lead Case Study Card */}
                    {(() => {
                      const leadRes = leadCase.results && leadCase.results.length > 0 ? leadCase.results[0] : null;
                      const leadImg = leadCase.mainImage || leadCase.thumbnailImage;
                      return (
                        <Link
                          href={`/case-study/${leadCase.slug}`}
                          data-surface="true"
                          className="group grid grid-cols-1 sm:grid-cols-12 rounded-2xl linear-surface-elevated border border-white/10 hover:border-[#22A9A2]/45 overflow-hidden transition-all"
                        >
                          {leadImg && (
                            <div className="sm:col-span-5 relative h-36 sm:h-auto sm:min-h-[148px] overflow-hidden bg-slate-900/80">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={leadImg}
                                alt={leadCase.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#050B17]/80 via-[#050B17]/20 to-transparent" />
                              {leadRes && (
                                <span className="absolute bottom-2.5 left-2.5 text-[11px] font-mono font-bold text-[#65DCD0] bg-[#050B17]/85 backdrop-blur-sm border border-[#22A9A2]/35 px-2 py-0.5 rounded-md">
                                  {leadRes.metric} {leadRes.label}
                                </span>
                              )}
                            </div>
                          )}
                          <div className={`${leadImg ? 'sm:col-span-7' : 'sm:col-span-12'} p-4 flex flex-col justify-between gap-2`}>
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-[#65DCD0]">
                                  {leadCase.client || leadCase.title}
                                </span>
                                <span className="text-[11px] text-slate-400 font-mono">
                                  {[leadCase.industry, leadCase.region].filter(Boolean).join(' • ') || 'Enterprise Cloud'}
                                </span>
                              </div>
                              <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-2">
                                {leadCase.title}
                              </h4>
                              {('clientOverview' in leadCase && leadCase.clientOverview) || ('summary' in leadCase && leadCase.summary) ? (
                                <p className="text-xs text-slate-300 font-light line-clamp-2">
                                  {('clientOverview' in leadCase && leadCase.clientOverview) || ('summary' in leadCase && leadCase.summary)}
                                </p>
                              ) : null}
                            </div>
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-[11px] font-semibold text-[#54F0E4] inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                                Read Case Study <ArrowRight className="w-3 h-3" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })()}

                    {/* Secondary Visual Cards */}
                    {secondaryCases.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {secondaryCases.map((cs) => {
                          const res = cs.results && cs.results.length > 0 ? cs.results[0] : null;
                          const thumb = cs.thumbnailImage || cs.mainImage;
                          return (
                            <Link
                              key={cs.slug}
                              href={`/case-study/${cs.slug}`}
                              data-surface="true"
                              className="group rounded-xl linear-surface-elevated border border-white/10 hover:border-[#22A9A2]/40 overflow-hidden flex flex-col transition-all"
                            >
                              {thumb && (
                                <div className="relative h-24 sm:h-28 w-full overflow-hidden bg-slate-900/80">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={thumb}
                                    alt={cs.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B17]/85 via-[#050B17]/20 to-transparent" />
                                  {res && (
                                    <span className="absolute bottom-2 left-2.5 text-[11px] font-mono font-bold text-[#65DCD0] bg-[#050B17]/85 backdrop-blur-sm border border-[#22A9A2]/30 px-2 py-0.5 rounded-md">
                                      {res.metric} {res.label}
                                    </span>
                                  )}
                                </div>
                              )}
                              <div className="p-3 flex-1 flex flex-col justify-between gap-1.5">
                                <div className="space-y-1">
                                  <span className="text-[11px] font-semibold text-[#65DCD0] block truncate">
                                    {cs.client || cs.industry || 'Enterprise Cloud'}
                                  </span>
                                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-2">
                                    {cs.title}
                                  </h4>
                                </div>
                                <span className="text-[11px] text-slate-400 font-mono truncate">
                                  {[cs.industry, cs.region].filter(Boolean).join(' • ') || 'Enterprise Cloud'}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-slate-400 linear-surface-elevated rounded-2xl border border-white/10">
                    No case studies found in this category.
                  </div>
                );
              })()}
            </div>
          )}

          {activeProofTab === 'insights' && (
            <div
              className="chapter-item-row lg:col-span-7 flex flex-col justify-between space-y-3"
              style={{ '--item-delay': '0.15s' } as React.CSSProperties}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#54F0E4]">
                    Editorial Telemetry · Press &amp; Architecture Briefs
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    Insights, Awards &amp; Tech Guides
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveInsightType('press')}
                    className={`px-2.5 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                      activeInsightType === 'press'
                        ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-[0_0_8px_rgba(34,169,162,0.4)]'
                        : 'bg-white/[0.04] text-slate-300 hover:text-white'
                    }`}
                  >
                    Press Releases
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveInsightType('blogs')}
                    className={`px-2.5 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                      activeInsightType === 'blogs'
                        ? 'bg-[#22A9A2] text-[#050B17] font-bold shadow-[0_0_8px_rgba(34,169,162,0.4)]'
                        : 'bg-white/[0.04] text-slate-300 hover:text-white'
                    }`}
                  >
                    Tech Blogs
                  </button>
                </div>
              </div>

              {activeInsightType === 'press' ? (
                <div className="divide-y divide-white/[0.08] space-y-1">
                  {cmsInsights.pressReleases.slice(0, 3).map((press) => (
                    <div
                      key={press.id}
                      className="group flex items-center gap-3 py-2.5 first:pt-0 last:pb-0 hover:bg-white/[0.035] px-2.5 -mx-2.5 rounded-xl transition-all"
                    >
                      {press.thumbnailImage && (
                        <div className="w-16 h-11 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-slate-900/60 hidden sm:block">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={press.thumbnailImage}
                            alt={press.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 text-xs mb-1">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#65DCD0] px-2 py-0.5 rounded bg-[#22A9A2]/10 border border-[#22A9A2]/20 font-semibold">
                            {press.type || 'Press Release'}
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono">
                            {press.publishedDate}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-1">
                          {press.title}
                        </h4>
                        {press.excerpt && (
                          <p className="text-[11px] text-slate-300 font-light line-clamp-1 mt-0.5">
                            {press.excerpt}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (() => {
                const blogList = cmsInsights.blogs.slice(0, 3);
                const [leadBlog, ...secondaryBlogs] = blogList;
                return leadBlog ? (
                  <div className="space-y-3">
                    {/* Featured Lead Article Card */}
                    <Link
                      href={`/blog/${leadBlog.slug}`}
                      data-surface="true"
                      className="group grid grid-cols-1 sm:grid-cols-12 rounded-2xl linear-surface-elevated border border-white/10 hover:border-[#22A9A2]/45 overflow-hidden transition-all"
                    >
                      {leadBlog.thumbnailImage && (
                        <div className="sm:col-span-5 relative h-36 sm:h-auto sm:min-h-[144px] overflow-hidden bg-slate-900/80">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={leadBlog.thumbnailImage}
                            alt={leadBlog.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#050B17]/75 via-[#050B17]/15 to-transparent" />
                        </div>
                      )}
                      <div className={`${leadBlog.thumbnailImage ? 'sm:col-span-7' : 'sm:col-span-12'} p-4 flex flex-col justify-between gap-2`}>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#65DCD0] px-2 py-0.5 rounded bg-[#22A9A2]/10 border border-[#22A9A2]/25 font-semibold">
                              {leadBlog.category}
                            </span>
                            <span className="text-[11px] text-slate-400 font-mono">
                              {leadBlog.publishedDate}
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-2">
                            {leadBlog.title}
                          </h4>
                          {leadBlog.excerpt && (
                            <p className="text-xs text-slate-300 font-light line-clamp-2">
                              {leadBlog.excerpt}
                            </p>
                          )}
                        </div>
                        <span className="text-[11px] font-semibold text-[#54F0E4] inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                          Read Guide <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>

                    {/* Secondary Visual Article Grid */}
                    {secondaryBlogs.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {secondaryBlogs.map((blog) => (
                          <Link
                            key={blog.id}
                            href={`/blog/${blog.slug}`}
                            data-surface="true"
                            className="group rounded-xl linear-surface-elevated border border-white/10 hover:border-[#22A9A2]/40 overflow-hidden flex flex-col transition-all"
                          >
                            {blog.thumbnailImage && (
                              <div className="relative h-24 sm:h-28 w-full overflow-hidden bg-slate-900/80">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={blog.thumbnailImage}
                                  alt={blog.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050B17]/80 via-[#050B17]/15 to-transparent" />
                                <span className="absolute bottom-2 left-2.5 font-mono text-[10px] uppercase tracking-wider text-[#65DCD0] bg-[#050B17]/85 backdrop-blur-sm border border-[#22A9A2]/25 px-2 py-0.5 rounded font-semibold">
                                  {blog.category}
                                </span>
                              </div>
                            )}
                            <div className="p-3 flex-1 flex flex-col justify-between gap-1.5">
                              <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#54F0E4] transition-colors line-clamp-2">
                                {blog.title}
                              </h4>
                              <span className="text-[11px] text-slate-400 font-mono">
                                {blog.publishedDate}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : null;
              })()}

              <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  {cmsInsights.pressReleases.length} Press Releases · {cmsInsights.blogs.length} Architecture Guides
                </span>
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#54F0E4] hover:text-white transition-colors"
                >
                  <span>Visit Insights Hub</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================
          CHAPTER 7: CLIENTS (LOGO WALL) (§4.3)
          Range: [CHAPTER_STARTS[6], CHAPTER_STARTS[7])
          Planet: Center Bottom (cx: 0.50, cy: 1.12, ⌀: 0.95, yaw: 0°, dim: 0.5)
          Text Zone: heading x 0.06 - 0.50 at top; full-bleed logo marquee at y 0.46 - 0.74
          Two opposing marquees with drag inertia, testimonial buttons -> Ch6
          ============================================================ */}
      <section
        id="slide-ch7-clients-wall"
        aria-label="Chapter 7: Our clients"
        data-chapter="6"
        data-state={chapterStates[6]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[6] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full max-w-6xl mx-auto max-h-[calc(100vh-var(--safe-top)-var(--safe-bottom))] overflow-y-auto scrollbar-none space-y-2.5 sm:space-y-3"
          style={{
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          {/* Header Row: Title & Pause Toggle (No eyebrow, no Ch6 proof line §4.3) */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 max-w-full">
            <div
              className="max-w-xl space-y-1"
            >
              <SplitTitle text="Our clients" size="display-l" />
              <p className="slide-desc chapter-lead text-slate-300 text-xs sm:text-sm leading-snug max-w-[48ch] font-normal">
                Trusted by enterprise leaders across Australia, New Zealand, and global markets.
              </p>
            </div>

            {/* Single a11y Pause / Play toggle button (WCAG 2.2 AA) */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMarqueePaused((prev) => !prev)}
                aria-label={marqueePaused ? 'Resume client marquee motion' : 'Pause client marquee motion'}
                title={marqueePaused ? 'Resume marquee' : 'Pause marquee'}
                className="apple-glass-btn inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-sans text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                {marqueePaused ? <Play className="w-3.5 h-3.5 text-[#65DCD0]" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{marqueePaused ? 'Resume motion' : 'Pause motion'}</span>
              </button>
            </div>
          </div>

          {/* Two Opposing Full-Bleed Marquees with Drag Inertia (§4.3) */}
          <div className="space-y-2 py-0.5">
            <DraggableMarquee
              clients={CLIENTS_ROW_1}
              direction="left"
              speedSec={60}
              paused={marqueePaused || chapterStates[6] === 'idle'}
              onSelectTestimonial={handleSelectTestimonialClient}
              isReducedMotion={Boolean(
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches
              )}
            />
            <DraggableMarquee
              clients={CLIENTS_ROW_2}
              direction="right"
              speedSec={72}
              paused={marqueePaused || chapterStates[6] === 'idle'}
              onSelectTestimonial={handleSelectTestimonialClient}
              isReducedMotion={Boolean(
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches
              )}
            />
          </div>

          {/* Linear-Grade Client Solution Scope Spotlight Bar */}
          <div className="pt-1.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#65DCD0] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shadow-[0_0_6px_#22A9A2]" />
                <span>Enterprise Solution Scope Highlights</span>
              </span>
              <span className="text-slate-400 text-[11px] hidden sm:inline">Click card to jump to case study or testimonial</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {CLIENT_SPOTLIGHTS.map((spotlight) => {
                if (spotlight.caseSlug) {
                  return (
                    <Link
                      key={spotlight.name}
                      href={`/case-study/${spotlight.caseSlug}`}
                      data-cursor="CASE"
                      className="p-2.5 rounded-xl linear-surface hover:border-[#22A9A2]/40 transition-all text-left group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-white group-hover:text-[#65DCD0] transition-colors truncate">
                            {spotlight.name}
                          </span>
                          <ArrowUpRight className="w-3 h-3 text-slate-500 group-hover:text-[#65DCD0] transition-colors shrink-0" />
                        </div>
                        <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{spotlight.scope}</div>
                      </div>
                      <div className="mt-2 pt-1.5 border-t border-white/5 flex items-center justify-between">
                        <span className="font-mono text-[9.5px] text-[#38BDF8] font-medium">{spotlight.metric}</span>
                        <span className="font-mono text-[8.5px] text-slate-500 uppercase">{spotlight.category}</span>
                      </div>
                    </Link>
                  );
                }
                return (
                  <button
                    key={spotlight.name}
                    type="button"
                    onClick={() => spotlight.testimonialId && handleSelectTestimonialClient(spotlight.testimonialId)}
                    data-cursor="VIEW"
                    className="p-2.5 rounded-xl linear-surface hover:border-[#22A9A2]/40 transition-all text-left group flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-white group-hover:text-[#65DCD0] transition-colors truncate">
                          {spotlight.name}
                        </span>
                        <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-[#65DCD0] transition-colors shrink-0" />
                      </div>
                      <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{spotlight.scope}</div>
                    </div>
                    <div className="mt-2 pt-1.5 border-t border-white/5 flex items-center justify-between">
                      <span className="font-mono text-[9.5px] text-[#38BDF8] font-medium">{spotlight.metric}</span>
                      <span className="font-mono text-[8.5px] text-slate-500 uppercase">{spotlight.category}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Testimonial Cue hint */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2]" />
              <span>Click highlighted client logos to read their verified testimonials</span>
            </span>
            <span className="text-slate-400 hidden sm:inline">Drag marquee horizontally to inspect</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 8: CONSULTATION CTA (§4.2)
          Range: [CHAPTER_STARTS[7], 1.00]
          Planet: Left (cx: 0.26, cy: 0.54, ⌀: 0.58) — Bookend with Hero
          Text: Right (x: 0.52 - 0.94), Satellites converge
          Magnetic CTA, satellite nudge on hover, email copy + toast, quick links
          ============================================================ */}
      <section
        id="slide-ch8-final-cta"
        aria-label="Chapter 8: Experience Premium and Personalised Consultations"
        data-chapter="7"
        data-state={chapterStates[7]}
        className={`slide chapter-safe-wrapper fixed inset-0 pointer-events-none transition-opacity duration-300 ease-out ${
          chapterStates[7] !== 'idle' ? 'active opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
        }`}
        style={{
          top: 'var(--safe-top)',
          bottom: 'var(--safe-bottom)',
          left: 'var(--safe-x)',
          right: 'var(--safe-x)',
          containerType: 'size',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div
          className="chapter-content-box w-full flex justify-end pointer-events-none"
          style={{
            opacity: 'var(--progress-opacity, 1)',
          }}
        >
          <div
            className="w-full lg:w-[50%] xl:w-[48%] max-w-[640px] max-h-[calc(100vh-var(--safe-top)-var(--safe-bottom))] overflow-y-auto scrollbar-none space-y-2 sm:space-y-2.5 py-2 sm:py-3 px-3 sm:px-5 rounded-3xl pointer-events-auto text-left"
          >
            <div className="chapter-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full linear-pill border-[#22A9A2]/30 text-[#65DCD0] text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22A9A2] shadow-[0_0_6px_#22A9A2]" />
              <span>Next Steps · Direct Architect Access</span>
            </div>

            {/* Title: Display L (Uniform scale across all chapters) */}
            <SplitTitle text="Experience Personalised Consultations" mobileText="Personalised Consultations" size="display-l" />

            <p className="slide-desc chapter-lead text-slate-300 text-xs sm:text-sm leading-snug max-w-[48ch] font-normal">
              Architecture-first advice and tailored enterprise roadmaps backed by SAP Gold &amp; PCOE and ISO/IEC 27001:2022 governance.
            </p>

            {/* Linear Enterprise Trust & Delivery Strip with Apple Micro-Interactions */}
            <div className="chapter-item-row grid grid-cols-3 gap-1.5" style={{ '--item-delay': '0.14s' } as React.CSSProperties}>
              {DELIVERY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className={`rounded-xl linear-surface p-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] border border-white/[0.06] ${pillar.borderHover}`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Icon className={`w-3.5 h-3.5 ${pillar.accent}`} />
                      <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-semibold truncate">
                        {pillar.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10.5px] font-medium text-white truncate">
                      {pillar.value}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Interactive Transformation Focus Selector Chips */}
            <div className="chapter-item-row space-y-1 pt-0.5" style={{ '--item-delay': '0.22s' } as React.CSSProperties}>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="text-[#65DCD0] uppercase tracking-wider">Transformation Focus:</span>
                <span className="text-slate-500 hidden sm:inline">Tailors consultation agenda</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {TRANSFORMATION_TOPICS.map((topic) => {
                  const isSelected = consultationDomain === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setConsultationDomain(topic)}
                      className={`px-2 py-0.5 rounded-full text-[11px] font-mono transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-[#22A9A2]/25 text-[#65DCD0] border border-[#22A9A2] shadow-[0_0_10px_rgba(34,169,162,0.3)]'
                          : 'linear-pill text-slate-300 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Global Delivery Hubs & Headquarters */}
            <div className="flex items-center gap-2 text-xs text-slate-300 pt-0.5 border-t border-white/10">
              <MapPin className="w-3.5 h-3.5 text-[#22A9A2] shrink-0" />
              <span className="truncate text-[11.5px]">{initialData?.siteConfig?.address || 'Melbourne (HQ) · Adelaide · Kuala Lumpur · Dubai · Riyadh · India · US'}</span>
            </div>

            {/* Quick Links Row (Email, Phone, LinkedIn) */}
            <div className="chapter-item-row grid grid-cols-3 gap-1.5" style={{ '--item-delay': '0.26s' } as React.CSSProperties}>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="VIEW"
                aria-label="Copy email address"
                className="flex items-center gap-1.5 p-1.5 rounded-xl linear-surface hover:border-[#22A9A2]/40 transition-all duration-200 text-left cursor-pointer group hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="w-5 h-5 rounded-md bg-[#22A9A2]/20 text-[#65DCD0] flex items-center justify-center shrink-0 border border-[#22A9A2]/30 group-hover:scale-105 transition-transform">
                  {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </div>
                <div className="truncate">
                  <div className="text-[8.5px] text-slate-400 uppercase font-mono">Email</div>
                  <div className="text-[10.5px] text-white font-medium truncate">info@inkitsolutions.com.au</div>
                </div>
              </button>

              <a
                href="tel:+61423297917"
                data-cursor="OPEN"
                aria-label="Call INK IT Solutions"
                className="flex items-center gap-1.5 p-1.5 rounded-xl linear-surface hover:border-[#38BDF8]/40 transition-all duration-200 text-left group hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="w-5 h-5 rounded-md bg-[#38BDF8]/20 text-[#38BDF8] flex items-center justify-center shrink-0 border border-[#38BDF8]/30 group-hover:scale-105 transition-transform">
                  <Phone className="w-3 h-3" />
                </div>
                <div className="truncate">
                  <div className="text-[8.5px] text-slate-400 uppercase font-mono">Phone</div>
                  <div className="text-[10.5px] text-white font-medium truncate">04 23297917</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/company/ink-it-solutions/?originalSubdomain=in"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                aria-label="Visit LinkedIn profile"
                className="flex items-center gap-1.5 p-1.5 rounded-xl linear-surface hover:border-[#9B6BFF]/40 transition-all duration-200 text-left group hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="w-5 h-5 rounded-md bg-[#9B6BFF]/20 text-[#9B6BFF] flex items-center justify-center shrink-0 border border-[#9B6BFF]/30 group-hover:scale-105 transition-transform">
                  <LinkedinIcon className="w-3 h-3" />
                </div>
                <div className="truncate">
                  <div className="text-[8.5px] text-slate-400 uppercase font-mono">LinkedIn</div>
                  <div className="text-[10.5px] text-white font-medium truncate">Connect</div>
                </div>
              </a>
            </div>

            {/* Specular Action Buttons */}
            <div className="chapter-actions pt-0.5 flex flex-wrap items-center gap-2.5">
              <Link
                href={`/contact-us?topic=${encodeURIComponent(consultationDomain)}`}
                data-cursor="EXPLORE"
                onMouseEnter={() => {
                  scrollDirector.setSatellitesNudged(true);
                }}
                onMouseLeave={() => {
                  scrollDirector.setSatellitesNudged(false);
                }}
                className="magnetic-cta group inline-flex items-center gap-2 h-[40px] sm:h-[44px] px-4.5 rounded-full specular-primary-btn text-[#04201E] font-semibold text-xs sm:text-sm tracking-normal cursor-pointer active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <span>Start Project Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/contact-us?mode=consultation&topic=${encodeURIComponent(consultationDomain)}`}
                className="inline-flex items-center gap-1.5 h-[40px] sm:h-[44px] px-4 rounded-full specular-glass-btn text-xs sm:text-sm font-semibold text-white cursor-pointer active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
