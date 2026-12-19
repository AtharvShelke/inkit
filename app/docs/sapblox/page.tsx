import React from 'react';
import Link from 'next/link';
import { 
  Database, 
  ShieldCheck, 
  Zap, 
  Workflow, 
  Lock, 
  ExternalLink, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Fingerprint
} from 'lucide-react';
import { 
  DocsCallout, 
  DocsComparisonTable, 
  DocsPrevNext, 
  DocsArchitectureDiagram 
} from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs/sapblox" },
  title: 'SAPBlox Documentation | Cryptographic Ledger for SAP S/4HANA',
  description: 'Decentralized blockchain connector and immutable master data ledger for SAP S/4HANA, validating vendor bank accounts and supply chain provenance.',
};

export default function SapBloxOverviewPage() {
  const comparisonRows = [
    {
      feature: 'Master Record Immutability',
      traditional: 'Mutable database rows (vulnerable to rogue internal updates)',
      inkit: 'Cryptographically hashed on distributed ledger (tamper-proof)',
      highlight: true,
    },
    {
      feature: 'Vendor Bank Account Fraud Prevention',
      traditional: 'Manual dual-approval emails and PDF forms',
      inkit: 'Multi-sig smart contract approval consensus',
      highlight: true,
    },
    {
      feature: 'Component Serial Traceability',
      traditional: 'Siloed database records across tier-1/tier-2 suppliers',
      inkit: 'Single immutable provenance chain across all suppliers',
    },
    {
      feature: 'Product Recall Scoping Velocity',
      traditional: 'Manual audits taking 2–4 weeks',
      inkit: 'Instant cryptographic query in < 5 seconds',
    },
    {
      feature: 'S/4HANA Clean Core Architecture',
      traditional: 'Custom Z-tables and heavy ABAP modifications',
      inkit: 'Zero core modifications (SAP BTP Side-by-Side Extension)',
    },
    {
      feature: 'Multi-ERP Interoperability',
      traditional: 'Fragile point-to-point batch interfaces (ALE/IDocs)',
      inkit: 'Unified real-time consensus across S/4HANA, ECC, and Ariba',
    },
  ];

  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[var(--docs-accent)] font-semibold">SAPBlox</span>
        <span>/</span>
        <span className="text-[var(--docs-text)]">Overview</span>
      </nav>

      {/* Page Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold border border-purple-500/20">
            <Database className="w-3.5 h-3.5" />
            <span>BTP Side-by-Side Extension</span>
          </span>
          <span className="text-xs font-mono text-[var(--docs-text-tertiary)]">
            v1.8 Core · Enterprise Grade
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          SAPBlox: Cryptographic Master Data Ledger for SAP S/4HANA
        </h1>

        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-3xl">
          SAPBlox connects SAP S/4HANA and SAP ECC to distributed cryptographic ledgers. It guarantees immutable master record validity, prevents enterprise vendor bank account fraud, and provides end-to-end component traceability across multi-tier supply networks without modifying the SAP core.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href="/docs/sapblox/getting-started"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--docs-accent)] text-white text-xs font-semibold shadow-sm hover:opacity-90 transition-all cursor-pointer"
          >
            <span>Installation Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/docs/sapblox/architecture"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-surface)] hover:bg-[var(--docs-surface-hover)] text-[var(--docs-text)] text-xs font-semibold transition-all cursor-pointer"
          >
            <span>Consensus Architecture</span>
            <Layers className="w-3.5 h-3.5 text-[var(--docs-text-tertiary)]" />
          </Link>
        </div>
      </div>

      {/* Core Operational Capabilities */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Enterprise Value Pillars
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[var(--docs-text)]">Immutable Master Records</h3>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              Every critical master record change (Business Partner, Vendor Bank Details, Bill of Materials) is hashed into an immutable Merkle state tree.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Workflow className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[var(--docs-text)]">Supply Chain Traceability</h3>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              Track raw material certificates and serial lot numbers across decentralized multi-tier supplier networks with cryptographic proof of provenance.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[var(--docs-text)]">Zero Core Modification</h3>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              Built as an SAP BTP side-by-side extension. Operates on SAP S/4HANA Cloud, On-Premise, and SAP ECC 6.0 without touching the standard ERP schema.
            </p>
          </div>
        </div>
      </div>

      {/* Architecture Snapshot */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Ledger Consensus &amp; S/4HANA Pipeline
        </h2>
        <DocsArchitectureDiagram product="sapblox" />
      </div>

      {/* Comparison Matrix */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Standard ERP Tables vs. SAPBlox Immutable Ledger
        </h2>
        <DocsComparisonTable
          title="Master Data Governance Comparison"
          traditionalHeader="Standard SAP ERP Master Data"
          inkitHeader="SAPBlox Cryptographic Ledger"
          rows={comparisonRows}
        />
      </div>

      {/* Security Note */}
      <DocsCallout type="tip" title="Enterprise Key Management">
        Cryptographic transaction signing is secured through Hardware Security Modules (HSM) compliant with FIPS 140-2 Level 3 standards. Private signing keys never touch application memory.
      </DocsCallout>

      {/* Previous / Next Navigation */}
      <DocsPrevNext
        prev={{
          title: 'ChatInk API Reference',
          href: '/docs/chatink/api-reference',
          description: 'Return to ChatInk developer endpoints.',
        }}
        next={{
          title: 'Installation & ABAP Connector',
          href: '/docs/sapblox/getting-started',
          description: 'Deploy ABAP wrappers and configure BTP destinations.',
        }}
      />

    </div>
  );
}
