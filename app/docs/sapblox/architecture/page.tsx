import React from 'react';
import Link from 'next/link';
import { Database, ShieldCheck, Lock, Cpu, Server, KeyRound, Workflow } from 'lucide-react';
import { 
  DocsCallout, 
  DocsArchitectureDiagram, 
  DocsPrevNext, 
  DocsCodeBlock 
} from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs/sapblox/architecture" },
  title: 'SAPBlox Architecture & Cryptographic Consensus | INKIT Documentation',
  description: 'Deep-dive into SAPBlox consensus engine: SHA-256 Merkle trees, Raft/PBFT validator networks, and HSM hardware security.',
};

export default function SapBloxArchitecturePage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <Link href="/docs/sapblox" className="hover:text-[var(--docs-text)] transition-colors">SAPBlox</Link>
        <span>/</span>
        <span className="text-[var(--docs-text)]">Architecture</span>
      </nav>

      {/* Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          Consensus &amp; Cryptographic Architecture
        </h1>
        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-2xl">
          Learn how SAPBlox creates immutable state proofs, executes decentralized multi-party validation rules, and isolates cryptographic keys using Hardware Security Modules.
        </p>
      </div>

      {/* Interactive Architecture Diagram */}
      <div className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          S/4HANA to Consensus Pipeline
        </h2>
        <DocsArchitectureDiagram product="sapblox" />
      </div>

      {/* Architectural Pillars */}
      <div className="space-y-6 pt-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Core Cryptographic Mechanics
        </h2>

        {/* 1. SHA-256 Merkle State Tree */}
        <div className="p-4 sm:p-5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-purple-500" />
            <h3 className="text-sm font-bold text-[var(--docs-text)]">
              1. SHA-256 Merkle State Roots
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
            When a critical ERP master record is committed (e.g., modifying bank routing numbers for an international vendor), SAPBlox constructs a normalized canonical JSON representation of the change, computes its SHA-256 hash, and inserts it into a Merkle tree. Any unauthorized modification to the database tables invalidates the Merkle root immediately.
          </p>
        </div>

        {/* 2. Decentralized Consensus Protocol */}
        <div className="p-4 sm:p-5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-purple-500" />
            <h3 className="text-sm font-bold text-[var(--docs-text)]">
              2. Raft / PBFT Proof-of-Authority Consensus
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
            Transactions are evaluated by geographically distributed validator nodes running in sovereign regions. Rather than wasteful energy-intensive mining, SAPBlox uses enterprise Proof-of-Authority (PoA) with sub-400ms finality, achieving over <strong>1,500 validated transactions per second</strong>.
          </p>
        </div>

        {/* 3. Hardware Security Modules (HSM) */}
        <div className="p-4 sm:p-5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-purple-500" />
            <h3 className="text-sm font-bold text-[var(--docs-text)]">
              3. FIPS 140-2 Level 3 Key Protection
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
            Validator signatures and ERP client certificates are safeguarded inside dedicated cloud HSM appliances. The private keys cannot be extracted, copied, or exported, ensuring zero-trust governance even in multi-tenant environments.
          </p>
        </div>
      </div>

      {/* Merkle Proof JSON Schema */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Cryptographic Receipt Proof Schema
        </h2>
        <DocsCodeBlock
          title="Cryptographic Receipt (Merkle Proof)"
          language="json"
          code={`{
  "receipt_id": "rcpt_798201948",
  "block_height": 1849204,
  "transaction_hash": "0x3a8f90b2c1d4e7f8a9b0c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3",
  "merkle_root": "0x7f8a9b0c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a8f90b2c1d4e",
  "master_data_payload": {
    "entity_type": "BUS1006_VENDOR",
    "sap_id": "10008492",
    "bank_iban_hash": "0x9c0d1e2f3a8f90b2c1d4e7f8a9b0c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b",
    "iso_currency": "AUD"
  },
  "signatures": [
    { "validator": "val-aus-melbourne-01", "sig": "0x892a...f4" },
    { "validator": "val-aus-sydney-02", "sig": "0x341c...b2" }
  ],
  "verified_at": "2026-03-24T10:22:15.004Z"
}`}
        />
      </div>

      <DocsCallout type="important" title="Regulatory Audit Guarantee">
        All Merkle proofs can be independently audited using public cryptographic primitives without revealing confidential pricing or vendor contact information.
      </DocsCallout>

      {/* Prev / Next */}
      <DocsPrevNext
        prev={{
          title: 'Installation & Setup',
          href: '/docs/sapblox/getting-started',
          description: 'Deploy ABAP connector and configure BTP destinations.',
        }}
        next={{
          title: 'Multi-ERP Governance',
          href: '/docs/sapblox/configuration',
          description: 'Configure validation rules and multi-system synchronization.',
        }}
      />

    </div>
  );
}
