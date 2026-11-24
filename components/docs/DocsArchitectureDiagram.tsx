'use client';

import React, { useState } from 'react';
import { 
  Bot, 
  Database, 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  Server, 
  Smartphone, 
  Workflow, 
  Cpu,
  Lock,
  Zap,
  Globe
} from 'lucide-react';

interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
  icon: 'phone' | 'server' | 'bot' | 'database' | 'lock' | 'workflow' | 'globe';
  badge?: string;
  specs: { label: string; value: string }[];
  description: string;
}

interface DocsArchitectureDiagramProps {
  product: 'chatink' | 'sapblox';
}

const CHATINK_NODES: DiagramNode[] = [
  {
    id: 'channel',
    label: 'End-User Channel',
    sublabel: 'Bi-directional SMS / WhatsApp',
    icon: 'phone',
    badge: 'Mobile Native',
    specs: [
      { label: 'Protocols', value: 'SMPP / REST Webhook' },
      { label: 'Delivery Latency', value: '< 2.4s average' },
      { label: 'App Requirement', value: 'Zero candidate download' },
    ],
    description: 'Candidates and employees receive prompt notification alerts and reply via native device SMS or WhatsApp without logging into a web portal.',
  },
  {
    id: 'gateway',
    label: 'Carrier Gateway',
    sublabel: 'Tier 1 Global Telecom Routing',
    icon: 'globe',
    badge: '180+ Countries',
    specs: [
      { label: 'Carrier Redundancy', value: 'Multi-route failover' },
      { label: 'Delivery SLA', value: '99.99% guaranteed' },
      { label: 'Masking', value: 'Virtual long-code masking' },
    ],
    description: 'Global carrier aggregation network routes conversational payloads to local telecoms while preserving privacy and masking recruiter numbers.',
  },
  {
    id: 'btp-core',
    label: 'ChatInk BTP Engine',
    sublabel: 'SAP BTP Cloud Foundry & Kyma',
    icon: 'bot',
    badge: 'SAP Clean Core',
    specs: [
      { label: 'Runtime', value: 'Cloud Foundry Node/Java' },
      { label: 'Event Mesh', value: 'SAP Advanced Event Mesh' },
      { label: 'Security', value: 'OAuth 2.0 mTLS Token Exchange' },
    ],
    description: 'The core orchestration engine hosted on SAP BTP. Parses intent from incoming messages, checks user authorization, and triggers automated workflows.',
  },
  {
    id: 'sf-backend',
    label: 'SAP SuccessFactors',
    sublabel: 'Recruiting (RCM) & Core HR (EC)',
    icon: 'server',
    badge: 'Official SAP System',
    specs: [
      { label: 'API Layer', value: 'OData V4 & RESTful Services' },
      { label: 'Permissions', value: 'Strict SAP RBAC mapping' },
      { label: 'Audit Trail', value: 'Synchronized ATS activity log' },
    ],
    description: 'The authoritative HR system of record. ChatInk updates candidate statuses, confirms interviews, and syncs conversations directly to the ATS profile.',
  },
];

const SAPBLOX_NODES: DiagramNode[] = [
  {
    id: 's4-erp',
    label: 'SAP S/4HANA Core',
    sublabel: 'Clean Core Master Records',
    icon: 'server',
    badge: 'System of Record',
    specs: [
      { label: 'Event Triggers', value: 'Business Object Change Events' },
      { label: 'Objects Monitored', value: 'BP (Vendor/Customer), Materials' },
      { label: 'Footprint', value: 'Zero core modifications' },
    ],
    description: 'Enterprise master data events (e.g. vendor bank account modifications, component serial receipts) fire real-time change triggers into the BTP connector.',
  },
  {
    id: 'btp-connector',
    label: 'SAPBlox BTP SDK',
    sublabel: 'Side-by-Side Extension',
    icon: 'workflow',
    badge: 'Side-by-Side',
    specs: [
      { label: 'Hashing Engine', value: 'SHA-256 Merkle Tree' },
      { label: 'Throughput', value: '1,500+ records/sec' },
      { label: 'Key Storage', value: 'Hardware Security Module (HSM)' },
    ],
    description: 'Intercepts master data changes, computes tamper-proof cryptographic proofs, and submits transactions to consensus nodes before final persistence.',
  },
  {
    id: 'consensus',
    label: 'Consensus Engine',
    sublabel: 'Decentralized Validator Mesh',
    icon: 'lock',
    badge: 'Zero Trust',
    specs: [
      { label: 'Consensus', value: 'Raft / PBFT Proof-of-Authority' },
      { label: 'Block Time', value: '400ms confirmation' },
      { label: 'Multi-ERP Sync', value: 'S/4HANA + ECC + Ariba' },
    ],
    description: 'Distributed ledger nodes evaluate multi-signature rules and corporate policies to validate supplier legitimacy and component authenticity.',
  },
  {
    id: 'ledger',
    label: 'Immutable Ledger',
    sublabel: 'Tamper-Proof Audit Trail',
    icon: 'database',
    badge: 'Cryptographic Proof',
    specs: [
      { label: 'Storage', value: 'Encrypted Distributed State' },
      { label: 'Receipts', value: 'Verifiable cryptographic receipts' },
      { label: 'Compliance', value: 'ISO/IEC 27001 & SOC 2' },
    ],
    description: 'Immutable historical ledger providing verifiable supply chain provenance, instantaneous product recall scoping, and fraud-proof vendor audits.',
  },
];

export function DocsArchitectureDiagram({ product }: DocsArchitectureDiagramProps) {
  const nodes = product === 'chatink' ? CHATINK_NODES : SAPBLOX_NODES;
  const [selectedNodeId, setSelectedNodeId] = useState<string>(nodes[0].id);

  const activeNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'phone': return <Smartphone className="w-4 h-4 text-teal-500" />;
      case 'server': return <Server className="w-4 h-4 text-blue-500" />;
      case 'bot': return <Bot className="w-4 h-4 text-[var(--docs-accent)]" />;
      case 'database': return <Database className="w-4 h-4 text-purple-500" />;
      case 'lock': return <Lock className="w-4 h-4 text-amber-500" />;
      case 'workflow': return <Workflow className="w-4 h-4 text-teal-500" />;
      case 'globe': return <Globe className="w-4 h-4 text-indigo-500" />;
      default: return <Cpu className="w-4 h-4 text-[var(--docs-accent)]" />;
    }
  };

  return (
    <div className="my-6 rounded-2xl border border-[var(--docs-border)] bg-[var(--docs-surface)] overflow-hidden shadow-sm">
      {/* Diagram Header */}
      <div className="p-4 border-b border-[var(--docs-border)] bg-[var(--docs-bg-secondary)] flex items-center justify-between">
        <div>
          <h3 className="text-xs sm:text-sm font-bold text-[var(--docs-text)] uppercase tracking-wider flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[var(--docs-accent)]" />
            <span>Interactive Architecture &amp; Data Flow</span>
          </h3>
          <p className="text-[11px] text-[var(--docs-text-secondary)] mt-0.5">
            Click any pipeline node to inspect protocols, latency, and security contracts.
          </p>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--docs-accent-subtle)] text-[var(--docs-accent)] border border-[var(--docs-accent-border)] font-semibold">
          {product === 'chatink' ? 'SAP BTP Clean Core' : 'Side-by-Side S/4HANA'}
        </span>
      </div>

      {/* Nodes Pipeline Flow */}
      <div className="p-4 sm:p-6 bg-[var(--docs-bg)] border-b border-[var(--docs-border)] overflow-x-auto ink-docs-scrollbar">
        <div className="flex items-center justify-between min-w-[620px] gap-2">
          {nodes.map((node, idx) => {
            const isSelected = node.id === selectedNodeId;
            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`flex-1 p-3 rounded-xl border text-left transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-[var(--docs-surface)] border-[var(--docs-accent)] shadow-md ring-2 ring-[var(--docs-accent-border)]'
                      : 'bg-[var(--docs-surface)] border-[var(--docs-border)] hover:border-[var(--docs-border-strong)] opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-7 h-7 rounded-lg bg-[var(--docs-bg-secondary)] flex items-center justify-center border border-[var(--docs-border)]">
                      {getIcon(node.icon)}
                    </div>
                    {node.badge && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[var(--docs-bg-secondary)] text-[var(--docs-text-tertiary)] border border-[var(--docs-border)]">
                        {node.badge}
                      </span>
                    )}
                  </div>

                  <div className="text-xs font-bold text-[var(--docs-text)] truncate">
                    {node.label}
                  </div>
                  <div className="text-[10px] text-[var(--docs-text-tertiary)] truncate mt-0.5">
                    {node.sublabel}
                  </div>
                </button>

                {idx < nodes.length - 1 && (
                  <div className="flex items-center justify-center px-1 text-[var(--docs-text-tertiary)] shrink-0">
                    <ArrowRight className="w-4 h-4 text-[var(--docs-accent)] animate-pulse" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Node Deep Dive HUD */}
      <div className="p-4 sm:p-5 bg-[var(--docs-surface)] text-xs">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--docs-border-subtle)] pb-3 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--docs-accent)] font-semibold">
                Inspecting Node:
              </span>
              <span className="font-bold text-sm text-[var(--docs-text)]">
                {activeNode.label}
              </span>
            </div>
            <p className="text-xs text-[var(--docs-text-secondary)] mt-1 max-w-2xl leading-relaxed">
              {activeNode.description}
            </p>
          </div>
        </div>

        {/* Technical Specs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {activeNode.specs.map((spec, i) => (
            <div
              key={i}
              className="p-2.5 rounded-lg bg-[var(--docs-bg-secondary)] border border-[var(--docs-border-subtle)] space-y-0.5"
            >
              <div className="text-[10px] font-mono uppercase text-[var(--docs-text-tertiary)]">
                {spec.label}
              </div>
              <div className="text-xs font-semibold text-[var(--docs-text)] font-mono">
                {spec.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
