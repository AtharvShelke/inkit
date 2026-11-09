'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Check, 
  Workflow, 
  Zap, 
  Lock, 
  Activity,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOTION } from '@/lib/motion';

interface ArchitectureNode {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  corePillars: string[];
  metrics: { value: string; label: string }[];
  nodes: { label: string; role: string; type: 'core' | 'ai' | 'integration' | 'cx' }[];
  slug: string;
}

const architectureModes: ArchitectureNode[] = [
  {
    id: 's4hana',
    name: 'Clean Core S/4HANA Fabric',
    category: 'Cloud ERP Modernization',
    tagline: 'Zero-technical-debt ERP architecture powered by SAP BTP side-by-side extensibility.',
    description: 'Traditional ERP implementations suffered from heavy custom ABAP modifications that blocked upgrades for years. Our Clean Core methodology decouples proprietary business logic onto SAP BTP, allowing instantaneous semi-annual cloud updates while running real-time financials and operations.',
    corePillars: [
      'In-memory real-time analytical ledger with zero batch ETL latency',
      'Decoupled BTP microservice extensions preserving vanilla ERP core',
      'Automated regression testing via SAP Cloud ALM & Tricentis',
      'Selective Data Transition safeguarding historical business records'
    ],
    metrics: [
      { value: '45%', label: 'Faster Financial Month-End Close' },
      { value: 'Zero', label: 'Custom Code Debt in Core ERP' },
      { value: '99.9%', label: 'Cloud Hyperscaler Uptime SLA' }
    ],
    nodes: [
      { label: 'SAP S/4HANA Cloud', role: 'In-Memory Transactional Core', type: 'core' },
      { label: 'SAP BTP Kyma / Cloud Foundry', role: 'Side-by-Side Clean Extensions', type: 'integration' },
      { label: 'SAP Signavio Engine', role: 'Live Process Mining & Anomaly Detection', type: 'ai' },
      { label: 'SAP Cloud ALM', role: 'Zero-Overhead Lifecycle & API Telemetry', type: 'core' }
    ],
    slug: '/services/sap-s-4-hana'
  },
  {
    id: 'joule',
    name: 'SAP Joule & Business AI Agents',
    category: 'Autonomous Enterprise Intelligence',
    tagline: 'Contextual generative AI copilot grounded natively in harmonized SAP enterprise data.',
    description: 'Unlike consumer LLMs that lack enterprise context or compromise confidential data, SAP Joule operates natively inside your SAP workflows. It interprets complex natural language prompts, synthesizes ERP transactions, drafts quotations, and coordinates autonomous multi-agent task execution.',
    corePillars: [
      'Grounded in SAP harmonized business data with zero external data leakage',
      'Proactive recommendations embedded across Sales, Service, and Procurement',
      'Natural language SQL query execution with enterprise role masking',
      'Autonomous agent execution coordinating cross-functional approvals'
    ],
    metrics: [
      { value: '60%', label: 'Reduction in Service Ticket Resolution Time' },
      { value: '3.5x', label: 'Faster Sales Proposal Generation' },
      { value: '100%', label: 'Data Sovereignty & ISO 27001 Alignment' }
    ],
    nodes: [
      { label: 'SAP Joule Generative Copilot', role: 'Natural Language Workflow Assistant', type: 'ai' },
      { label: 'Generative AI Hub (BTP)', role: 'Enterprise Model Orchestration & Safety Guardrails', type: 'integration' },
      { label: 'SAP Harmonized Business Data', role: 'Semantically Rich Context Grounding', type: 'core' },
      { label: 'Cross-App Agent Runtime', role: 'Autonomous Multi-System Action Triggers', type: 'ai' }
    ],
    slug: '/services/sap-joule-service'
  },
  {
    id: 'cx',
    name: 'Unified CX & Emarsys Omnichannel',
    category: 'Front-to-Back Customer Journey',
    tagline: 'Seamless connection between front-office customer engagement and back-office supply chains.',
    description: 'Eliminate customer experience disconnects by synchronizing sales opportunities, customer service tickets, first-party customer profiles, and personalized marketing with real-time ERP inventory and pricing rules.',
    corePillars: [
      'Real-time customer 360 profile harmonization via SAP Customer Data Platform',
      'AI-driven predictive churn scoring and automated 1-to-1 personalization',
      'Field engineer dispatching with live GPS route optimization and offline tablets',
      'Direct revenue attribution tracing marketing touchpoints to ERP invoices'
    ],
    metrics: [
      { value: '35%', label: 'Increase in First-Contact Service Resolution' },
      { value: '18%', label: 'Revenue Uplift from Omnichannel Journeys' },
      { value: '42%', label: 'Boost in Field Service First-Time Fix Rates' }
    ],
    nodes: [
      { label: 'SAP Sales & Service Cloud', role: 'Omnichannel Agent Inbox & Pipeline', type: 'cx' },
      { label: 'SAP Emarsys Marketing', role: 'Triggered 1-to-1 Customer Journey Automation', type: 'cx' },
      { label: 'SAP Field Service (FSM)', role: 'AI Technician Dispatch & Offline Mobile', type: 'core' },
      { label: 'SAP Customer Data Cloud', role: 'Privacy-Compliant CIAM & Consent Engine', type: 'integration' }
    ],
    slug: '/services/sap-sales-service-cloud'
  },
  {
    id: 'products',
    name: 'ChatINK & SAPBlox Proprietary Tech',
    category: 'Proprietary Innovation Suite',
    tagline: 'SAP Store certified bi-directional messaging and blockchain enterprise connectors.',
    description: 'Our in-house product engineering division builds breakthrough enterprise software extensions that solve high-friction bottlenecks in talent acquisition (ChatINK) and multi-party provenance validation (SAPBlox).',
    corePillars: [
      'ChatINK: Bi-directional SMS candidate engagement natively integrated with SuccessFactors',
      'SAPBlox: Tamper-proof master record and supply chain provenance on SAP BTP',
      'Certified on official SAP Store with strict enterprise security audits',
      'Sub-second message delivery across 180+ global carrier networks'
    ],
    metrics: [
      { value: '1 in 3', label: 'Candidates Respond Within 60 Seconds' },
      { value: '45%', label: 'Reduction in Recruitment Interview Ghosting' },
      { value: '100%', label: 'Immutable Audit Trail Verification' }
    ],
    nodes: [
      { label: 'ChatINK Engine (BTP)', role: 'Bi-Directional Messaging Orchestrator', type: 'integration' },
      { label: 'SAP SuccessFactors ATS', role: 'Recruitment & Employee Central Record', type: 'core' },
      { label: 'SAPBlox Consensus Connector', role: 'Cryptographic Ledger Verification', type: 'ai' },
      { label: 'Global Carrier Gateway', role: 'Sub-Second SMS/WhatsApp Delivery Tier', type: 'cx' }
    ],
    slug: '/products'
  }
];

export function ArchitectureExplorer() {
  const [activeTab, setActiveTab] = useState<string>('s4hana');
  const [hoveredNodeIdx, setHoveredNodeIdx] = useState<number | null>(null);

  const current = architectureModes.find((m) => m.id === activeTab) || architectureModes[0];

  return (
    <div className="relative rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.05)] overflow-hidden">
      {/* Top Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/[0.06]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#00a397] animate-pulse" />
            <span className="text-[11px] font-mono tracking-widest text-[#00a397] font-semibold uppercase flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#00a397]" />
              Interactive Force Cluster
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Enterprise Architecture Explorer
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-xl">
            Explore how INK IT Solutions designs resilient, modern architectures that decouple legacy debt and unlock cognitive intelligence. Hover nodes to see force interactions.
          </p>
        </div>

        {/* Mode Selector Buttons */}
        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#f5f4f0] border border-black/[0.06]">
          {architectureModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveTab(mode.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeTab === mode.id
                  ? 'bg-white text-[#00a397] shadow-xs border border-black/[0.06]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {mode.name.split(' ')[0]} {mode.name.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      {/* Active Architecture Display with Motion Presence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: MOTION.durations.base, ease: MOTION.easings.smooth }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start"
        >
          {/* Left Column: Architecture Blueprint & Interactive Force Nodes */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#f8f9fa] border border-black/[0.06] relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 font-semibold flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#00a397]" />
                  Live Force Cluster Topography
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#00a397]/10 text-[#00a397] font-bold border border-[#00a397]/20">
                  Active &amp; Synced
                </span>
              </div>

              {/* Visual Interactive Force Nodes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {current.nodes.map((node, idx) => {
                  const isHovered = hoveredNodeIdx === idx;
                  const isOtherHovered = hoveredNodeIdx !== null && hoveredNodeIdx !== idx;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredNodeIdx(idx)}
                      onMouseLeave={() => setHoveredNodeIdx(null)}
                      style={{
                        transform: isHovered ? 'scale(1.03) translateY(-2px)' : isOtherHovered ? 'scale(0.97)' : 'scale(1)',
                        opacity: isOtherHovered ? 0.65 : 1,
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                      className={`p-4 rounded-xl bg-white border cursor-pointer relative shadow-xs ${
                        isHovered
                          ? 'border-[#00a397] ring-2 ring-[#00a397]/20 shadow-md'
                          : 'border-black/[0.06]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono text-slate-400 font-semibold">
                          NODE 0{idx + 1}
                        </span>
                        <span className={`w-2.5 h-2.5 rounded-full transition-transform ${
                          node.type === 'ai' ? 'bg-[#1976d2]' :
                          node.type === 'core' ? 'bg-[#00a397]' :
                          node.type === 'cx' ? 'bg-teal-500' :
                          'bg-[#41704c]'
                        } ${isHovered ? 'scale-125 ring-4 ring-[#00a397]/20' : ''}`} />
                      </div>
                      <h4 className={`text-xs font-bold transition-colors ${
                        isHovered ? 'text-[#00a397]' : 'text-slate-900'
                      }`}>
                        {node.label}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                        {node.role}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Architecture Data Pipeline Bar */}
              <div className="mt-4 pt-4 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-[#00a397]" />
                  End-to-End Latency: &lt; 40ms
                </span>
                <span className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  ISO 27001 TLS 1.3
                </span>
              </div>
            </div>

            {/* Deep Architectural Narrative */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Architectural Deep Dive
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {current.description}
              </p>
            </div>
          </div>

          {/* Right Column: Key Pillars, Metrics & Action */}
          <div className="lg:col-span-5 space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#f0f7f5] border border-[#00a397]/20">
              {current.metrics.map((m, idx) => (
                <div key={idx} className="text-center">
                  <span className="text-lg sm:text-xl font-bold font-mono text-[#00a397] block">
                    {m.value}
                  </span>
                  <span className="text-[10px] text-slate-600 font-medium leading-tight block mt-0.5">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Pillars Checklist */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block">
                Core Capabilities
              </span>
              <div className="space-y-2">
                {current.corePillars.map((pillar, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <div className="w-4 h-4 rounded-full bg-[#00a397]/15 text-[#00a397] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Link */}
            <div className="pt-2">
              <Link
                href={current.slug}
                className="group flex items-center justify-between w-full p-4 rounded-xl bg-[#00a397] hover:bg-[#00857b] text-white transition-all text-xs font-bold shadow-sm cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-white" />
                  <span>Deep Dive into {current.name}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
