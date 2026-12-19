import React from 'react';
import Link from 'next/link';
import { 
  Bot, 
  Database, 
  ShieldCheck, 
  Cpu, 
  ArrowRight, 
  Zap, 
  Lock, 
  Layers, 
  ExternalLink,
  BookOpen,
  Code2
} from 'lucide-react';
import { DocsCallout, DocsCodeBlock } from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs" },
  title: 'INKIT Product Documentation | ChatInk & SAPBlox',
  description: 'Official technical documentation, architecture blueprints, and developer API reference for INKIT enterprise cloud products: ChatInk and SAPBlox.',
};

export default function DocsHomePage() {
  return (
    <div className="space-y-10 sm:space-y-12">
      
      {/* Hero Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-8">
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[var(--docs-accent-subtle)] border border-[var(--docs-accent-border)] text-xs font-semibold text-[var(--docs-accent)]">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Official Product Documentation · v2026</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--docs-text)] leading-[1.12]">
          INK IT Solutions Documentation
        </h1>

        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-2xl">
          Comprehensive technical guides, architecture specifications, API references, and deployment pipelines for INKIT proprietary SAP cloud products.
        </p>
      </div>

      {/* Featured Products Grid */}
      <div className="space-y-4">
        <h2 id="select-a-product" className="text-lg sm:text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Select a Product
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* ChatInk Product Card */}
          <div className="p-5 sm:p-6 rounded-2xl border border-[var(--docs-border)] bg-[var(--docs-surface)] hover:border-[var(--docs-accent)] hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-[var(--docs-accent)] flex items-center justify-center border border-teal-500/20">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
                  SAP Store Certified
                </span>
              </div>

              <div>
                <h3 id="chatink" className="text-lg font-bold text-[var(--docs-text)] group-hover:text-[var(--docs-accent)] transition-colors">
                  ChatInk
                </h3>
                <p className="text-xs text-[var(--docs-text-tertiary)] font-mono">
                  Two-Way Conversational AI · v2.4 LTS
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
                Connects directly to SAP SuccessFactors via SAP BTP to resolve workforce inquiries, automate interview confirmations via SMS/WhatsApp, and sync candidate responses natively into the ATS.
              </p>

              <div className="space-y-1.5 pt-2 text-xs text-[var(--docs-text-secondary)]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--docs-accent)]" />
                  <span>SAP BTP Kyma &amp; Cloud Foundry Native</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--docs-accent)]" />
                  <span>Bi-directional Candidate SMS / WhatsApp Gateway</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--docs-accent)]" />
                  <span>Full SuccessFactors RBAC Mapping &amp; ISO 27001</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-[var(--docs-border-subtle)] flex items-center justify-between">
              <Link
                href="/docs/chatink"
                className="inline-flex items-center gap-2 text-xs font-bold text-[var(--docs-accent)] hover:underline"
              >
                <span>Read ChatInk Docs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/docs/chatink/getting-started"
                className="text-xs text-[var(--docs-text-tertiary)] hover:text-[var(--docs-text)]"
              >
                Quick Start →
              </Link>
            </div>
          </div>

          {/* SAPBlox Product Card */}
          <div className="p-5 sm:p-6 rounded-2xl border border-[var(--docs-border)] bg-[var(--docs-surface)] hover:border-[var(--docs-accent)] hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-[var(--docs-accent)] flex items-center justify-center border border-teal-500/20">
                  <Database className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
                  BTP Side-by-Side
                </span>
              </div>

              <div>
                <h3 id="sapblox" className="text-lg font-bold text-[var(--docs-text)] group-hover:text-[var(--docs-accent)] transition-colors">
                  SAPBlox
                </h3>
                <p className="text-xs text-[var(--docs-text-tertiary)] font-mono">
                  Blockchain Master Data Ledger · v1.8 Core
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
                Decentralized blockchain connector and immutable master data ledger for SAP S/4HANA. Validates vendor bank accounts, materials, and provenance proofs before commit.
              </p>

              <div className="space-y-1.5 pt-2 text-xs text-[var(--docs-text-secondary)]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--docs-accent)]" />
                  <span>SHA-256 Merkle State Consensus Engine</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--docs-accent)]" />
                  <span>Multi-ERP Sync (S/4HANA, ECC 6.0, Ariba)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--docs-accent)]" />
                  <span>Zero Modifications to SAP Core System</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-[var(--docs-border-subtle)] flex items-center justify-between">
              <Link
                href="/docs/sapblox"
                className="inline-flex items-center gap-2 text-xs font-bold text-[var(--docs-accent)] hover:underline"
              >
                <span>Read SAPBlox Docs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/docs/sapblox/getting-started"
                className="text-xs text-[var(--docs-text-tertiary)] hover:text-[var(--docs-text)]"
              >
                Quick Start →
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Enterprise Architecture Principles Callout */}
      <DocsCallout type="tip" title="Clean Core Architectural Standard">
        All INKIT software products are built on <strong>SAP Business Technology Platform (BTP)</strong> and adhere strictly to SAP’s official Clean Core extensibility guidelines. No proprietary ABAP modifications are made to standard ERP or HCM core tables, so bi-annual cloud upgrades proceed without core conflicts.
      </DocsCallout>

      {/* Developer API Preview Section */}
      <div className="space-y-4">
        <h2 id="developer-quick-start-authentication" className="text-lg sm:text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Developer Quick Start: Authentication
        </h2>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)]">
          All INKIT APIs authenticate through OAuth 2.0 Client Credentials with mTLS verification against your provisioned SAP BTP tenant:
        </p>

        <DocsCodeBlock
          title="OAuth 2.0 Token Exchange"
          language="bash"
          code={`curl -X POST "https://auth.inkitsolutions.com/oauth/token" \\
  -H "Content-Type: application/x-www-form-urlencoded" \\
  -d "grant_type=client_credentials" \\
  -d "client_id=YOUR_INKIT_CLIENT_ID" \\
  -d "client_secret=YOUR_INKIT_CLIENT_SECRET" \\
  -d "scope=chatink.dispatch sapblox.verify"`}
        />
      </div>

      {/* Core Architectural Guarantees Grid */}
      <div className="space-y-4 pt-4 border-t border-[var(--docs-border)]">
        <h2 id="enterprise-compliance-trust" className="text-lg sm:text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Enterprise Compliance &amp; Trust
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <ShieldCheck className="w-5 h-5 text-[var(--docs-accent)]" />
            <h4 className="text-sm font-bold text-[var(--docs-text)]">ISO/IEC 27001 Certified</h4>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              Audited Information Security Management System (ISMS) protecting candidate PII and master data.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <Cpu className="w-5 h-5 text-[var(--docs-accent)]" />
            <h4 className="text-sm font-bold text-[var(--docs-text)]">SAP BTP Native</h4>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              Containerized workloads running within SAP-managed hyperscaler availability zones.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <Lock className="w-5 h-5 text-[var(--docs-accent)]" />
            <h4 className="text-sm font-bold text-[var(--docs-text)]">End-to-End Encryption</h4>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              TLS 1.3 in-transit and AES-256 / SHA-256 cryptographic persistence across all ledger transactions.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
