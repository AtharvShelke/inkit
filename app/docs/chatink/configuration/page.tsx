import React from 'react';
import Link from 'next/link';
import { Settings, Sliders, Workflow, MessageSquare, ArrowRight } from 'lucide-react';
import { DocsCallout, DocsCodeBlock, DocsPrevNext } from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs/chatink/configuration" },
  title: 'ChatInk Configuration & Lifecycle Workflows | INKIT Documentation',
  description: 'Configure automated status triggers, multi-channel fallback rules, and natural language intent thresholds in ChatInk.',
};

export default function ChatInkConfigurationPage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <Link href="/docs/chatink" className="hover:text-[var(--docs-text)] transition-colors">ChatInk</Link>
        <span>/</span>
        <span className="text-[var(--docs-text)]">Configuration</span>
      </nav>

      {/* Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          Configuration &amp; Lifecycle Workflows
        </h1>
        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-2xl">
          Learn how to customize recruitment lifecycle triggers, fallback channel priority, and automated intent recognition thresholds.
        </p>
      </div>

      {/* Workflow Triggers */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          1. Status-Driven Trigger Policy
        </h2>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
          ChatInk listens for standard SAP SuccessFactors status transition events. When a candidate record updates in the ATS, the workflow engine automatically matches rules defined in your tenant configuration file:
        </p>

        <DocsCodeBlock
          title="tenant-triggers.yaml"
          language="yaml"
          code={`version: "2.4"
tenant: "cust-aus-01"

triggers:
  - event: "RCM_STATUS_CHANGE"
    target_status: "SHORTLISTED"
    action: "DISPATCH_SMS"
    template_id: "tpl_interview_invite_v2"
    timeout_hours: 24
    fallback_channel: "WHATSAPP"

  - event: "RCM_STATUS_CHANGE"
    target_status: "INTERVIEW_CONFIRMED"
    action: "DISPATCH_CALENDAR_INVITE"
    template_id: "tpl_calendar_sync"
    reminder_offsets: ["24h", "2h"]

  - event: "ONBOARDING_DOCUMENT_PENDING"
    action: "DISPATCH_SMS_CHECKLIST"
    template_id: "tpl_onboard_docs"
    auto_escalate_to_recruiter: true`}
        />
      </div>

      {/* Intent Parsing Thresholds */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          2. Natural Language Intent Thresholds
        </h2>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
          When candidates respond with freeform text (e.g. <em>&quot;Can I do 3 PM on Thursday instead?&quot;</em>), ChatInk&apos;s intent parsing engine maps the text to an operational intent. You can adjust confidence sensitivity to control when to auto-execute or escalate to a human recruiter:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-1">
            <span className="text-[11px] font-mono font-bold text-teal-600 dark:text-teal-400">
              Confidence &gt; 88%
            </span>
            <h4 className="text-xs font-bold text-[var(--docs-text)]">Direct Auto-Execution</h4>
            <p className="text-xs text-[var(--docs-text-secondary)]">
              Instant calendar slot reservation and SuccessFactors status update.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-1">
            <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400">
              Confidence 65% – 88%
            </span>
            <h4 className="text-xs font-bold text-[var(--docs-text)]">Clarification Prompt</h4>
            <p className="text-xs text-[var(--docs-text-secondary)]">
              Dispatches a conversational confirmation asking the candidate to verify choice.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-1">
            <span className="text-[11px] font-mono font-bold text-purple-600 dark:text-purple-400">
              Confidence &lt; 65%
            </span>
            <h4 className="text-xs font-bold text-[var(--docs-text)]">Recruiter Routing</h4>
            <p className="text-xs text-[var(--docs-text-secondary)]">
              Tags recruiter with priority notification in the SuccessFactors inbox.
            </p>
          </div>
        </div>
      </div>

      {/* Multi-channel fallback policy */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          3. Multi-Channel Fallback Policy
        </h2>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
          If an SMS message fails delivery (e.g. out-of-coverage area or telecom routing restriction), ChatInk automatically steps through the configured fallback chain:
        </p>

        <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-bg-secondary)] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">1</span>
            <span className="text-[var(--docs-text)] font-semibold">Tier 1 SMS</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[var(--docs-text-tertiary)]" />
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">2</span>
            <span className="text-[var(--docs-text)] font-semibold">WhatsApp Business</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[var(--docs-text-tertiary)]" />
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">3</span>
            <span className="text-[var(--docs-text)] font-semibold">Standard Email Alert</span>
          </div>
        </div>
      </div>

      <DocsCallout type="tip" title="Audit Logging">
        Every message dispatch, retry event, and candidate response is stamped with a cryptographic hash and retained in the tenant audit log for 365 days.
      </DocsCallout>

      {/* Prev / Next */}
      <DocsPrevNext
        prev={{
          title: 'System Architecture',
          href: '/docs/chatink/architecture',
          description: 'Review BTP Event Mesh and security protocols.',
        }}
        next={{
          title: 'API & Webhooks Reference',
          href: '/docs/chatink/api-reference',
          description: 'Explore REST endpoints, schemas, and cURL examples.',
        }}
      />

    </div>
  );
}
