import React from 'react';
import Link from 'next/link';
import { Settings, ShieldCheck, Sliders, Database, ArrowRight, Layers } from 'lucide-react';
import { DocsCallout, DocsCodeBlock, DocsPrevNext } from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs/sapblox/configuration" },
  title: 'SAPBlox Multi-ERP Governance & Validation Rules | INKIT Documentation',
  description: 'Configure multi-signature approval rules, vendor bank fraud prevention policies, and cross-ERP synchronization in SAPBlox.',
};

export default function SapBloxConfigurationPage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <Link href="/docs/sapblox" className="hover:text-[var(--docs-text)] transition-colors">SAPBlox</Link>
        <span>/</span>
        <span className="text-[var(--docs-text)]">Configuration</span>
      </nav>

      {/* Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          Multi-ERP Governance &amp; Validation Rules
        </h1>
        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-2xl">
          Learn how to define automated smart contract validation rules, enforce multi-signature corporate authorizations, and synchronize master data across disparate SAP landscapes.
        </p>
      </div>

      {/* Multi-Signature Policy Configuration */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          1. Multi-Signature Vendor Bank Verification Rule
        </h2>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
          To eliminate business email compromise (BEC) and unauthorized vendor bank modifications, you can require cryptographic multi-signature quorum before SAP S/4HANA commits bank changes to the active ledger:
        </p>

        <DocsCodeBlock
          title="blox-governance.yaml"
          language="yaml"
          code={`version: "1.8"
network: "inkit-mainnet-aus"

governance_policies:
  - id: "POL_VENDOR_BANK_MODIFICATION"
    description: "Requires dual CFO/Controller cryptographic signature for bank changes"
    target_entity: "BUS1006_VENDOR"
    target_field: "BANK_DETAILS"
    quorum_rule:
      required_signatures: 2
      authorized_roles: ["CHIEF_FINANCIAL_OFFICER", "CORPORATE_CONTROLLER"]
      timeout_window_hours: 48
    on_timeout: "REJECT_AND_ALERT_INTERNAL_AUDIT"
    validation_checks:
      - rule: "AUSTRALIAN_BSB_VALIDATION"
      - rule: "GLOBAL_SWIFT_BIC_SANCTION_CHECK"

  - id: "POL_MATERIAL_SERIAL_RECEIPT"
    description: "Verifies tier-1 supplier cryptographic batch certificate before GR"
    target_entity: "MARC_MATERIAL"
    validation_checks:
      - rule: "SUPPLIER_PKI_CERTIFICATE_VALID"
      - rule: "BATCH_LOT_NOT_PREVIOUSLY_COMMITTED"`}
        />
      </div>

      {/* Disparate ERP Synchronization */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          2. Cross-ERP Synchronization Architecture
        </h2>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
          Enterprises with multiple ERPs (such as an SAP S/4HANA core in Australia and legacy SAP ECC 6.0 in North America) can synchronize verified master records in real-time through SAPBlox without complex custom batch jobs:
        </p>

        <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-500" />
            <h3 className="text-xs sm:text-sm font-bold text-[var(--docs-text)]">
              Real-Time Cross-System Consensus
            </h3>
          </div>
          <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
            When Master Data Governance (MDG) publishes a new verified business partner in Melbourne, SAPBlox broadcasts the signed Merkle proof across all connected instances. The remote ECC system consumes the event via SAP BTP Event Mesh and persists the synchronized record within 800ms.
          </p>
        </div>
      </div>

      <DocsCallout type="tip" title="Fraud Detection Heuristics">
        SAPBlox includes built-in anomaly detection that automatically flags bank accounts that were created or modified within 72 hours of large invoice disbursements.
      </DocsCallout>

      {/* Prev / Next */}
      <DocsPrevNext
        prev={{
          title: 'Consensus Architecture',
          href: '/docs/sapblox/architecture',
          description: 'Review Merkle state trees and validator protocols.',
        }}
        next={{
          title: 'Ledger RPC & API Reference',
          href: '/docs/sapblox/api-reference',
          description: 'Explore RPC endpoints, receipts, and ABAP wrappers.',
        }}
      />

    </div>
  );
}
