import React from 'react';
import Link from 'next/link';
import { 
  Bot, 
  ShieldCheck, 
  Zap, 
  Workflow, 
  Lock, 
  ExternalLink, 
  ArrowRight, 
  MessageSquare, 
  Clock, 
  Sparkles,
  Users
} from 'lucide-react';
import { 
  DocsCallout, 
  DocsComparisonTable, 
  DocsPrevNext, 
  DocsArchitectureDiagram 
} from '@/components/docs';
import { productsData } from '@/data/products';

export const metadata = {
  alternates: { canonical: "/docs/chatink" },
  title: 'ChatInk Documentation | Overview & Capabilities',
  description: 'Two-way conversational AI for SAP SuccessFactors: real-time SMS engagement, automated interview scheduling, and instant leave approvals.',
};

export default function ChatInkOverviewPage() {
  const chatink = productsData.find((p) => p.id === 'chatink');

  const comparisonRows = [
    {
      feature: 'Candidate Communication Channel',
      traditional: 'Email (average 24–48h response delay)',
      inkit: 'Direct bi-directional SMS & WhatsApp (<60s)',
      highlight: true,
    },
    {
      feature: 'ATS System Sync',
      traditional: 'Manual notes entry by recruiter',
      inkit: 'Real-time two-way sync to SuccessFactors ATS',
      highlight: true,
    },
    {
      feature: 'Candidate App Requirement',
      traditional: 'Third-party portal login or app install',
      inkit: 'Zero download (native phone messaging)',
    },
    {
      feature: 'Interview Confirmation Velocity',
      traditional: 'Calendar coordination over 3–5 days',
      inkit: 'Automated conversational calendar booking',
    },
    {
      feature: 'SAP Clean Core Compatibility',
      traditional: 'Custom ABAP modifications or middleware',
      inkit: '100% SAP BTP Side-by-Side Extension',
    },
    {
      feature: 'Information Security & RBAC',
      traditional: 'Isolated external SaaS database',
      inkit: 'Native SuccessFactors RBAC & ISO 27001',
    },
  ];

  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <span className="text-[var(--docs-accent)] font-semibold">ChatInk</span>
        <span>/</span>
        <span className="text-[var(--docs-text)]">Overview</span>
      </nav>

      {/* Page Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 text-xs font-semibold border border-teal-500/20">
            <Bot className="w-3.5 h-3.5" />
            <span>Official SAP Store App</span>
          </span>
          <span className="text-xs font-mono text-[var(--docs-text-tertiary)]">
            v2.4 LTS · Production Ready
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          ChatInk: Two-Way Conversational AI for SAP SuccessFactors
        </h1>

        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-3xl">
          ChatInk is an SAP Store–certified conversational automation platform built natively on SAP Business Technology Platform (BTP). It replaces sluggish email workflows with instant, two-way SMS and multichannel dialogues for recruiting, candidate screening, interview scheduling, and employee self-service.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href="/docs/chatink/getting-started"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--docs-accent)] text-white text-xs font-semibold shadow-sm hover:opacity-90 transition-all cursor-pointer"
          >
            <span>Quick Start Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <a
            href={chatink?.sourceUrl || 'https://www.sap.com/australia/partner-finder.html'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--docs-border)] bg-[var(--docs-surface)] hover:bg-[var(--docs-surface-hover)] text-[var(--docs-text)] text-xs font-semibold transition-all cursor-pointer"
          >
            <span>View SAP Partner Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-[var(--docs-text-tertiary)]" />
          </a>
        </div>
      </div>

      {/* Core Operational Capabilities */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Enterprise Value Pillars
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-[var(--docs-accent)] flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[var(--docs-text)]">Instant Multichannel Dialogues</h3>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              Dispatch candidate interview requests and screening prompts via SMS or WhatsApp with an average response time of under 60 seconds.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-[var(--docs-accent)] flex items-center justify-center">
              <Workflow className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[var(--docs-text)]">Two-Way ATS Synchronization</h3>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              Every conversational response is parsed and written directly into the SAP SuccessFactors candidate activity log without recruiter manual data entry.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-[var(--docs-accent)] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[var(--docs-text)]">SAP RBAC &amp; Clean Core</h3>
            <p className="text-xs text-[var(--docs-text-secondary)] leading-relaxed">
              Inherits user role permissions directly from SuccessFactors. Zero custom code is deployed inside your core HCM tenant.
            </p>
          </div>
        </div>
      </div>

      {/* Architecture Snapshot */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          High-Level Integration Pipeline
        </h2>
        <DocsArchitectureDiagram product="chatink" />
      </div>

      {/* Comparison Matrix */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Traditional Candidate Outreach vs. ChatInk
        </h2>
        <DocsComparisonTable
          title="Process Comparison Matrix"
          traditionalHeader="Email & Manual Portals"
          inkitHeader="ChatInk on SAP BTP"
          rows={comparisonRows}
        />
      </div>

      {/* Security Note */}
      <DocsCallout type="note" title="Data Privacy & ISO 27001 Certification">
        Candidate telephone numbers and conversation transcripts are handled in strict adherence to the Australian Privacy Act 1988 (APPs) and audited under INKIT Solutions&apos; ISO/IEC 27001:2022 certified Information Security Management System (ISMS).
      </DocsCallout>

      {/* Previous / Next Navigation */}
      <DocsPrevNext
        prev={{
          title: 'Documentation Hub',
          href: '/docs',
          description: 'Explore all INKIT enterprise cloud products.',
        }}
        next={{
          title: 'Quick Start & Setup',
          href: '/docs/chatink/getting-started',
          description: 'Deploy ChatInk on SAP BTP and configure SuccessFactors.',
        }}
      />

    </div>
  );
}
