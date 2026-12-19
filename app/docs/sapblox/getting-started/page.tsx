import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Terminal, ArrowRight, ShieldCheck, Database } from 'lucide-react';
import { 
  DocsCallout, 
  DocsStepList, 
  DocsCodeBlock, 
  DocsPrevNext 
} from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs/sapblox/getting-started" },
  title: 'SAPBlox Installation & ABAP Connector Guide | INKIT Documentation',
  description: 'Guide to importing the SAPBlox ABAP transport, setting up SAP BTP Integration Suite destinations, and pairing with ledger nodes.',
};

export default function SapBloxGettingStartedPage() {
  const steps = [
    {
      number: 1,
      title: 'Import ABAP Connector Transport Request',
      description: 'Import transport package INK_SAPBLOX_V18 into your SAP S/4HANA or ECC staging system. The package contains event exit routines and side-by-side BTP wrappers.',
      codeSnippet: {
        language: 'bash',
        code: `# Using SAP Transport Management System (STMS) CLI
tp addtobuffer INKK904821 SID=PRD
tp import INKK904821 PRD client=100 u128`,
      },
      note: 'The ABAP connector uses standard SAP Business Partner BAdIs (BADI_PARTNER_ALL) with zero modification of standard tables.',
    },
    {
      number: 2,
      title: 'Configure SAP BTP Destination to Ledger Validator Node',
      description: 'Create an RFC/HTTP destination in the SAP BTP cockpit pointing to the nearest sovereign consensus validator cluster with client certificate authentication.',
      codeSnippet: {
        language: 'json',
        code: `{
  "Name": "SAPBLOX_CONSENSUS_NODE",
  "Type": "HTTP",
  "URL": "https://node01.validator.inkitsolutions.com/rpc/v1",
  "Authentication": "ClientCertificateAuthentication",
  "KeyStoreLocation": "inkit-hsm-keystore",
  "TrustStoreLocation": "inkit-root-ca"
}`,
      },
    },
    {
      number: 3,
      title: 'Initialize Master Data Verification Event Hooks',
      description: 'Activate the transaction interception rule in transaction /N/INKIT/BLOX_CONF for the desired business objects (e.g. LFA1/KNA1 for Vendor/Customer, MARC for Material).',
      codeSnippet: {
        language: 'abap',
        code: `* ABAP Event Hook Registration
CALL METHOD /inkit/cl_blox_engine=>register_object_hook
  EXPORTING
    iv_object_type = 'BUS1006' " Business Partner
    iv_consensus_mode = 'SYNC_BLOCKING'
    iv_hashing_algo  = 'SHA256'.`,
      },
    },
    {
      number: 4,
      title: 'Verify Ledger Connection & Run Cryptographic Ping',
      description: 'Execute the test transaction to ensure block state synchronization, Merkle root verification, and sub-500ms confirmation times.',
      codeSnippet: {
        language: 'bash',
        code: `curl -X POST "https://node01.validator.inkitsolutions.com/rpc/v1/ping" \\
  --cert /etc/ssl/certs/sapblox_client.crt \\
  --key /etc/ssl/certs/sapblox_client.key`,
      },
    },
  ];

  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <Link href="/docs/sapblox" className="hover:text-[var(--docs-text)] transition-colors">SAPBlox</Link>
        <span>/</span>
        <span className="text-[var(--docs-text)]">Getting Started</span>
      </nav>

      {/* Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          Installation &amp; ABAP Connector Setup
        </h1>
        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-2xl">
          Learn how to import the SAPBlox ABAP connector transport, configure SAP BTP destination services, and establish cryptographic ledger consensus.
        </p>
      </div>

      {/* Prerequisites Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Prerequisites Checklist
        </h2>

        <div className="p-4 rounded-xl border border-[var(--docs-border)] bg-[var(--docs-surface)] space-y-3 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[var(--docs-text)]">Supported SAP ERP Releases:</span>
              <span className="text-[var(--docs-text-secondary)] ml-1">SAP S/4HANA Cloud, SAP S/4HANA On-Premise (1909+), or SAP ECC 6.0 EHP7+.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[var(--docs-text)]">SAP BTP Subaccount:</span>
              <span className="text-[var(--docs-text-secondary)] ml-1">Destination Service and Cloud Connector enabled for secure on-premise tunneling.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[var(--docs-text)]">Validator Node Authorization:</span>
              <span className="text-[var(--docs-text-secondary)] ml-1">Client mTLS certificate issued by the INKIT Root CA for consensus network access.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Step List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--docs-text)] tracking-tight">
          Deployment Steps
        </h2>
        <DocsStepList steps={steps} />
      </div>

      <DocsCallout type="note" title="Zero Downtime Deployment">
        Importing the ABAP connector does not require an SAP system restart. The event hooks remain dormant until explicitly activated in transaction <code>/N/INKIT/BLOX_CONF</code>.
      </DocsCallout>

      {/* Prev / Next */}
      <DocsPrevNext
        prev={{
          title: 'SAPBlox Overview',
          href: '/docs/sapblox',
          description: 'Return to SAPBlox product overview.',
        }}
        next={{
          title: 'Consensus & Provenance',
          href: '/docs/sapblox/architecture',
          description: 'Explore cryptographic consensus and Merkle state trees.',
        }}
      />

    </div>
  );
}
