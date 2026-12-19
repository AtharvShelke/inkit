import React from 'react';
import Link from 'next/link';
import { Code2, Terminal, Send, ArrowRight, Webhook, Database } from 'lucide-react';
import { DocsCallout, DocsCodeBlock, DocsPrevNext } from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs/chatink/api-reference" },
  title: 'ChatInk REST API & Webhooks Reference | INKIT Documentation',
  description: 'Complete API reference for ChatInk: message dispatch, inbound candidate webhook payloads, and chat transcript retrieval.',
};

export default function ChatInkApiReferencePage() {
  const dispatchCurl = `curl -X POST "https://api.inkitsolutions.com/chatink/v2/messages/dispatch" \\
  -H "Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "candidate_id": "SF_CAND_90821",
    "application_id": "APP_38921",
    "channel": "SMS",
    "phone_e164": "+61412345678",
    "template_id": "tpl_interview_invite_v2",
    "parameters": {
      "candidate_first_name": "Sarah",
      "job_title": "Senior SAP BTP Architect",
      "available_slots": ["2026-04-02T10:00:00Z", "2026-04-02T14:30:00Z"]
    }
  }'`;

  const dispatchTs = `import { ChatInkClient } from '@inkit/chatink-sdk';

const client = new ChatInkClient({
  clientId: process.env.INKIT_CLIENT_ID,
  clientSecret: process.env.INKIT_CLIENT_SECRET,
  region: 'ap21',
});

const response = await client.messages.dispatch({
  candidateId: 'SF_CAND_90821',
  applicationId: 'APP_38921',
  channel: 'SMS',
  phoneE164: '+61412345678',
  templateId: 'tpl_interview_invite_v2',
  parameters: {
    candidateFirstName: 'Sarah',
    jobTitle: 'Senior SAP BTP Architect',
    availableSlots: ['2026-04-02T10:00:00Z', '2026-04-02T14:30:00Z'],
  },
});

console.log('Dispatch status:', response.status); // "DELIVERED"`;

  const dispatchResponse = `{
  "dispatch_id": "dsp_93810294821",
  "status": "DELIVERED",
  "carrier_ref": "msg_tw_8492019",
  "channel": "SMS",
  "candidate_id": "SF_CAND_90821",
  "timestamp": "2026-03-24T10:14:02.129Z",
  "sf_sync": {
    "status": "SUCCESS",
    "activity_log_id": "ACT_482910"
  }
}`;

  const webhookPayload = `{
  "event": "message.received",
  "dispatch_id": "dsp_93810294821",
  "from_e164": "+61412345678",
  "text": "Yes, 2 PM on Thursday works perfectly for me. Thanks!",
  "parsed_intent": {
    "intent": "CONFIRM_INTERVIEW_SLOT",
    "confidence": 0.94,
    "matched_slot": "2026-04-02T14:30:00Z"
  },
  "timestamp": "2026-03-24T10:14:38.840Z"
}`;

  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <Link href="/docs/chatink" className="hover:text-[var(--docs-text)] transition-colors">ChatInk</Link>
        <span>/</span>
        <span className="text-[var(--docs-text)]">API Reference</span>
      </nav>

      {/* Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
            REST v2
          </span>
          <span className="text-xs font-mono text-[var(--docs-text-tertiary)]">
            Base URL: https://api.inkitsolutions.com/chatink/v2
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          REST API &amp; Webhooks Reference
        </h1>
        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-2xl">
          Use these REST endpoints to trigger outbound conversational prompts, query candidate transcripts, and register webhook receivers for inbound messages.
        </p>
      </div>

      {/* Endpoint 1: Dispatch Message */}
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30">
            POST
          </span>
          <h2 className="text-lg sm:text-xl font-bold font-mono text-[var(--docs-text)] tracking-tight">
            /messages/dispatch
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)]">
          Dispatches a personalized, templated message to a candidate via SMS or WhatsApp, tracking carrier delivery receipts.
        </p>

        <DocsCodeBlock
          title="Dispatch Message Request"
          tabs={[
            { label: 'cURL', code: dispatchCurl, language: 'bash' },
            { label: 'TypeScript SDK', code: dispatchTs, language: 'typescript' },
            { label: 'HTTP 200 OK Response', code: dispatchResponse, language: 'json' },
          ]}
        />
      </div>

      {/* Endpoint 2: Carrier Inbound Webhook */}
      <div className="space-y-4 pt-6 border-t border-[var(--docs-border)]">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
            WEBHOOK
          </span>
          <h2 className="text-lg sm:text-xl font-bold font-mono text-[var(--docs-text)] tracking-tight">
            message.received
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)]">
          Payload posted to your configured webhook endpoint whenever a candidate replies to a conversational thread.
        </p>

        <DocsCodeBlock
          title="Inbound Candidate Webhook Payload"
          code={webhookPayload}
          language="json"
        />
      </div>

      {/* Endpoint 3: Candidate Transcript */}
      <div className="space-y-4 pt-6 border-t border-[var(--docs-border)]">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
            GET
          </span>
          <h2 className="text-lg sm:text-xl font-bold font-mono text-[var(--docs-text)] tracking-tight">
            /candidates/&#123;candidateId&#125;/transcript
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)]">
          Retrieves the full conversational audit history between recruiters and the specified candidate ID.
        </p>

        <DocsCodeBlock
          title="Get Transcript"
          language="bash"
          code={`curl -X GET "https://api.inkitsolutions.com/chatink/v2/candidates/SF_CAND_90821/transcript" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"`}
        />
      </div>

      <DocsCallout type="note" title="Rate Limits & Quota">
        Standard enterprise tiers permit up to <strong>1,200 requests/minute</strong> per subaccount with automatic burst absorption via SAP Advanced Event Mesh.
      </DocsCallout>

      {/* Prev / Next */}
      <DocsPrevNext
        prev={{
          title: 'Configuration & Workflows',
          href: '/docs/chatink/configuration',
          description: 'Return to lifecycle trigger setup.',
        }}
        next={{
          title: 'SAPBlox Overview',
          href: '/docs/sapblox',
          description: 'Explore blockchain master data ledger for SAP S/4HANA.',
        }}
      />

    </div>
  );
}
