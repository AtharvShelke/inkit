import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Cpu, Lock, Server, Globe, KeyRound } from 'lucide-react';
import { 
  DocsCallout, 
  DocsArchitectureDiagram, 
  DocsPrevNext, 
  DocsCodeBlock 
} from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs/chatink/architecture" },
  title: 'ChatInk Architecture & Security | INKIT Documentation',
  description: 'Technical architecture deep-dive: SAP BTP Event Mesh, OAuth 2.0 SAML Bearer authentication, and ISO 27001 data isolation.',
};

export default function ChatInkArchitecturePage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <Link href="/docs/chatink" className="hover:text-[var(--docs-text)] transition-colors">ChatInk</Link>
        <span>/</span>
        <span className="text-[var(--docs-text)]">Architecture</span>
      </nav>

      {/* Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          System Architecture &amp; Security Controls
        </h1>
        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-2xl">
          Detailed breakdown of ChatInk&apos;s cloud-native architecture on SAP BTP, event-driven messaging pipelines, and ISO/IEC 27001:2022 compliant data isolation controls.
        </p>
      </div>

      {/* Interactive Architecture Diagram */}
      <div className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          System Topology &amp; Boundary Mapping
        </h2>
        <DocsArchitectureDiagram product="chatink" />
      </div>

      {/* Deep-Dive Architectural Subsections */}
      <div className="space-y-6 pt-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Core Architectural Subsystems
        </h2>

        {/* 1. SAP BTP Event Mesh */}
        <div className="p-4 sm:p-5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[var(--docs-accent)]" />
            <h3 className="text-sm font-bold text-[var(--docs-text)]">
              1. Event-Driven Asynchronous Mesh
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
            When a recruiter changes a candidate status in SAP SuccessFactors (e.g. from <em>&quot;Screening&quot;</em> to <em>&quot;Interview Requested&quot;</em>), SuccessFactors emits an asynchronous CloudEvent via the SAP BTP Event Mesh. ChatInk captures this event in real-time, eliminating poll-based latency and saving API quota.
          </p>
        </div>

        {/* 2. Authentication & Token Exchange */}
        <div className="p-4 sm:p-5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[var(--docs-accent)]" />
            <h3 className="text-sm font-bold text-[var(--docs-text)]">
              2. OAuth 2.0 SAML Bearer Token Exchange
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
            All bi-directional mutations to SuccessFactors OData endpoints use SAML Bearer Assertion grants. The caller identity is verified against SAP Cloud Identity Services (IAS), strictly enforcing existing SuccessFactors Role-Based Access Control (RBAC). Recruiter personal credentials never leave the corporate boundary.
          </p>
        </div>

        {/* 3. Carrier Redundancy & Masking */}
        <div className="p-4 sm:p-5 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-2">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[var(--docs-accent)]" />
            <h3 className="text-sm font-bold text-[var(--docs-text)]">
              3. Telecommunication Carrier Gateway &amp; Privacy Masking
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)] leading-relaxed">
            ChatInk partners with Tier-1 telecommunication aggregators across 180+ countries. Candidate telephone numbers are cryptographically hashed and masked using virtual corporate long-codes, guaranteeing compliance with global spam regulations and GDPR / Australian Privacy Principles.
          </p>
        </div>
      </div>

      {/* Architectural Security Token Spec */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Authentication Assertion Payload Schema
        </h2>
        <DocsCodeBlock
          title="SAML Bearer Assertion (OData V4 Handshake)"
          language="xml"
          code={`<saml2:Assertion xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
  ID="_inkit_assertion_893274921"
  IssueInstant="2026-03-24T10:00:00Z"
  Version="2.0">
  <saml2:Issuer>https://identity.inkitsolutions.com</saml2:Issuer>
  <saml2:Subject>
    <saml2:NameID Format="urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified">
      TECH_USER_CHATINK
    </saml2:NameID>
  </saml2:Subject>
  <saml2:Conditions NotBefore="2026-03-24T09:55:00Z" NotOnOrAfter="2026-03-24T10:05:00Z">
    <saml2:AudienceRestriction>
      <saml2:Audience>https://www.successfactors.com</saml2:Audience>
    </saml2:AudienceRestriction>
  </saml2:Conditions>
</saml2:Assertion>`}
        />
      </div>

      <DocsCallout type="important" title="Zero Modification Guarantee">
        ChatInk conforms strictly to the SAP Clean Core manifesto. No proprietary tables, custom ABAP classes, or database triggers are installed on your HCM tenant.
      </DocsCallout>

      {/* Prev / Next */}
      <DocsPrevNext
        prev={{
          title: 'Quick Start & Setup',
          href: '/docs/chatink/getting-started',
          description: 'Deploy ChatInk on SAP BTP.',
        }}
        next={{
          title: 'Configuration & Workflows',
          href: '/docs/chatink/configuration',
          description: 'Set up status triggers and conversational prompts.',
        }}
      />

    </div>
  );
}
