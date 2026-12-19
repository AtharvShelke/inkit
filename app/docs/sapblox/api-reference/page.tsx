import React from 'react';
import Link from 'next/link';
import { Database, Code2, Terminal, ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import { DocsCallout, DocsCodeBlock, DocsPrevNext } from '@/components/docs';

export const metadata = {
  alternates: { canonical: "/docs/sapblox/api-reference" },
  title: 'SAPBlox Ledger RPC & REST API Reference | INKIT Documentation',
  description: 'Complete API reference for SAPBlox: record verification, cryptographic receipt queries, and ABAP BTP invocation wrappers.',
};

export default function SapBloxApiReferencePage() {
  const verifyCurl = `curl -X POST "https://api.inkitsolutions.com/sapblox/v1/records/verify" \\
  -H "Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "entity_type": "BUS1006_VENDOR",
    "sap_object_id": "10008492",
    "system_id": "PRD_CLIENT_100",
    "payload_hash": "0x3a8f90b2c1d4e7f8a9b0c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3",
    "required_quorum": 2,
    "timestamp": "2026-03-24T10:22:14Z"
  }'`;

  const verifyAbap = `* Calling SAPBlox Consensus Verification via ABAP SDK
DATA: lo_client TYPE REF TO /inkit/if_blox_client,
      ls_request TYPE /inkit/s_verify_req,
      ls_response TYPE /inkit/s_verify_res,
      lx_error TYPE REF TO /inkit/cx_blox_exception.

TRY.
    lo_client = /inkit/cl_blox_factory=>get_instance( iv_dest = 'SAPBLOX_BTP' ).
    ls_request-entity_type = 'BUS1006_VENDOR'.
    ls_request-sap_object_id = '10008492'.
    ls_request-payload_hash = lv_computed_sha256.

    ls_response = lo_client->verify_record( ls_request ).

    IF ls_response-status = 'COMMITTED'.
      MESSAGE 'Master record validated by decentralized consensus' TYPE 'S'.
    ENDIF.
  CATCH /inkit/cx_blox_exception INTO lx_error.
    MESSAGE lx_error->get_text( ) TYPE 'E'.
ENDTRY.`;

  const verifyResponse = `{
  "transaction_id": "tx_84920194821",
  "status": "COMMITTED",
  "block_height": 1849204,
  "consensus_latency_ms": 384,
  "merkle_root": "0x7f8a9b0c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a8f90b2c1d4e",
  "receipt_url": "https://api.inkitsolutions.com/sapblox/v1/audit/proof/0x3a8f90b2c1d4e7f8a9b0c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3",
  "signatures": 2,
  "quorum_satisfied": true
}`;

  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--docs-text-tertiary)] font-mono">
        <Link href="/docs" className="hover:text-[var(--docs-text)] transition-colors">Docs</Link>
        <span>/</span>
        <Link href="/docs/sapblox" className="hover:text-[var(--docs-text)] transition-colors">SAPBlox</Link>
        <span>/</span>
        <span className="text-[var(--docs-text)]">API Reference</span>
      </nav>

      {/* Header */}
      <div className="space-y-3 border-b border-[var(--docs-border)] pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            RPC / REST v1
          </span>
          <span className="text-xs font-mono text-[var(--docs-text-tertiary)]">
            Base URL: https://api.inkitsolutions.com/sapblox/v1
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--docs-text)]">
          Ledger RPC &amp; REST API Reference
        </h1>
        <p className="text-sm sm:text-base text-[var(--docs-text-secondary)] leading-relaxed max-w-2xl">
          Programmatic interface for submitting SAP master data mutations for consensus verification, evaluating smart contract policies, and retrieving Merkle proofs.
        </p>
      </div>

      {/* Endpoint 1: Verify Record */}
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30">
            POST
          </span>
          <h2 className="text-lg sm:text-xl font-bold font-mono text-[var(--docs-text)] tracking-tight">
            /records/verify
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)]">
          Submits a canonical master data hash for decentralized validator consensus and commits the cryptographic receipt to the distributed state tree.
        </p>

        <DocsCodeBlock
          title="Record Verification Request"
          tabs={[
            { label: 'ABAP SDK Wrapper', code: verifyAbap, language: 'abap' },
            { label: 'cURL', code: verifyCurl, language: 'bash' },
            { label: 'HTTP 200 OK Response', code: verifyResponse, language: 'json' },
          ]}
        />
      </div>

      {/* Endpoint 2: Fetch Cryptographic Proof */}
      <div className="space-y-4 pt-6 border-t border-[var(--docs-border)]">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
            GET
          </span>
          <h2 className="text-lg sm:text-xl font-bold font-mono text-[var(--docs-text)] tracking-tight">
            /audit/proof/&#123;recordHash&#125;
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--docs-text-secondary)]">
          Retrieves the tamper-proof Merkle proof receipt, block height, validator digital signatures, and timestamp for auditor verification.
        </p>

        <DocsCodeBlock
          title="Retrieve Audit Proof"
          language="bash"
          code={`curl -X GET "https://api.inkitsolutions.com/sapblox/v1/audit/proof/0x3a8f90b2c1d4e7f8a9b0c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"`}
        />
      </div>

      <DocsCallout type="note" title="Throughput & Enterprise SLA">
        SAPBlox clusters support up to <strong>1,500 validated master record transactions per second</strong> with 99.999% consensus network uptime.
      </DocsCallout>

      {/* Prev / Next */}
      <DocsPrevNext
        prev={{
          title: 'Multi-ERP Governance',
          href: '/docs/sapblox/configuration',
          description: 'Return to validation policy and rules setup.',
        }}
        next={{
          title: 'Documentation Portal Hub',
          href: '/docs',
          description: 'Return to all INKIT product documentation.',
        }}
      />

    </div>
  );
}
