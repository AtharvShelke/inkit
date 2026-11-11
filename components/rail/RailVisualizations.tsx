'use client';

import React from 'react';

interface VisualizerProps {
  serviceId: string;
  isHovered: boolean;
  accent: {
    primary: string;
    secondary: string;
    glow: string;
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. SAP Cloud ALM: Requirement-to-Deploy & Detect-to-Correct Lifecycle Pipeline
// ─────────────────────────────────────────────────────────────────────────────
function AlmVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      <defs>
        <linearGradient id="alm-bus-line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={accent.secondary} stopOpacity="0.4" />
          <stop offset="50%" stopColor={accent.primary} stopOpacity="0.9" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        ALM LIFECYCLE PIPELINE · REQUIREMENT-TO-DEPLOY
      </text>

      {/* Continuous Progression Bus */}
      <line x1="28" y1="56" x2="292" y2="56" stroke="url(#alm-bus-line)" strokeWidth="1.8" strokeDasharray="4 3" strokeOpacity="0.5" />

      {/* Stage 1: DESIGN */}
      <g transform="translate(12, 28)">
        <rect width="62" height="56" rx="5" fill="#071b15" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <rect width="62" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="6" y="11" fill="rgba(255,255,255,0.7)" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">01 DESIGN</text>
        <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Fit-to-Std</text>
        <text x="6" y="38" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="var(--font-sans, sans-serif)">BPMN Flows</text>
        <circle cx="52" cy="46" r="3.5" fill={accent.secondary} fillOpacity="0.8" />
      </g>

      {/* Stage 2: BUILD */}
      <g transform="translate(86, 28)">
        <rect width="62" height="56" rx="5" fill="#071b15" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <rect width="62" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="6" y="11" fill="rgba(255,255,255,0.7)" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">02 BUILD</text>
        <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Sprint Backlog</text>
        <text x="6" y="38" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="var(--font-sans, sans-serif)">Automated Test</text>
        <path d="M 48 47 L 51 50 L 56 43" stroke="#34d399" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Stage 3: DEPLOY */}
      <g transform="translate(160, 28)">
        <rect width="64" height="56" rx="5" fill="#071b15" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <rect width="64" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="6" y="11" fill="rgba(255,255,255,0.7)" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">03 DEPLOY</text>
        <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">CTM Release</text>
        <text x="6" y="38" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="var(--font-sans, sans-serif)">Zero-Downtime</text>
        <polygon points="53,42 49,49 57,49" fill={accent.primary} />
      </g>

      {/* Stage 4: OPERATE (Active Health Telemetry) */}
      <g transform="translate(236, 28)">
        <rect width="72" height="56" rx="5" fill="#0a261c" stroke={accent.primary} strokeWidth="1.2" />
        <rect width="72" height="15" rx="5" fill="rgba(34,169,162,0.15)" />
        <text x="6" y="11" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">04 OPERATE</text>
        <circle cx="62" cy="7.5" r="2.5" fill="#34d399" className="animate-pulse" />
        <text x="6" y="27" fill="#ffffff" fontSize="8.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">99.98%</text>
        <text x="6" y="38" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">HEALTHY</text>
        {/* Real-time mini sparkline */}
        <polyline points="6,48 18,46 28,49 38,44 48,46 64,43" stroke="#34d399" strokeWidth="1.2" fill="none" />
      </g>

      {/* Traveling Deployment Packet along bus */}
      <circle cy="56" r="3.5" fill="#ffffff" stroke={accent.primary} strokeWidth="1.5">
        <animate attributeName="cx" values="42;116;190;268" dur={isHovered ? "2.2s" : "4.5s"} repeatCount="indefinite" />
      </circle>

      {/* Detect-to-Correct Bottom Closed Feedback Loop */}
      <path d="M 272 88 C 272 104, 42 104, 42 88" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" fill="none" />
      <polygon points="40,88 44,88 42,83" fill="rgba(255,255,255,0.5)" />
      <text x="160" y="106" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        DETECT-TO-CORRECT CONTINUOUS FEEDBACK
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. SAP Signavio: BPMN 2.0 Process Mining Flowchart & Bottleneck Discovery
// ─────────────────────────────────────────────────────────────────────────────
function SignavioVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        BPMN 2.0 PROCESS INTELLIGENCE · VARIANT MINING
      </text>

      {/* START Event (Green circle) */}
      <circle cx="24" cy="56" r="9" fill="#082218" stroke="#34d399" strokeWidth="1.8" />
      <circle cx="24" cy="56" r="4" fill="#34d399" />
      <text x="24" y="74" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">START</text>

      {/* Connector: Start -> Task 1 */}
      <line x1="33" y1="56" x2="48" y2="56" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />

      {/* Task 1: Capture Order */}
      <g transform="translate(48, 40)">
        <rect width="64" height="32" rx="5" fill="#092019" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <text x="32" y="16" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Capture Order</text>
        <text x="32" y="25" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">ERP Intake</text>
      </g>

      {/* Connector: Task 1 -> Gateway */}
      <line x1="112" y1="56" x2="128" y2="56" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />

      {/* BPMN Exclusive Decision Gateway (Diamond) */}
      <g transform="translate(140, 56)">
        <rect x="-11" y="-11" width="22" height="22" rx="3" fill="#0c261e" stroke={accent.primary} strokeWidth="1.6" transform="rotate(45)" />
        <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Branch 1 (Top): 92% Happy Path (Automated Approval) */}
      <path d="M 152 56 L 164 36 L 178 36" stroke="#34d399" strokeWidth="1.6" fill="none" />
      <g transform="translate(178, 22)">
        <rect width="80" height="28" rx="5" fill="#09261d" stroke="#34d399" strokeWidth="1.2" />
        <text x="6" y="13" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Auto-Approve</text>
        <rect x="6" y="16" width="34" height="8" rx="2" fill="#34d399" fillOpacity="0.2" />
        <text x="8" y="22.5" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="700">92% FLOW</text>
        <text x="50" y="22" fill="rgba(255,255,255,0.5)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">0.4s</text>
      </g>
      <path d="M 258 36 L 270 36 L 282 56" stroke="#34d399" strokeWidth="1.4" fill="none" />

      {/* Branch 2 (Bottom): 8% Mined Bottleneck (Manual Review) */}
      <path d="M 152 56 L 164 76 L 178 76" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 2" fill="none" />
      <g transform="translate(178, 62)">
        <rect width="80" height="28" rx="5" fill="#1c160a" stroke="#fbbf24" strokeWidth="1.2" strokeOpacity="0.8" />
        <text x="6" y="13" fill="#fbbf24" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Manual Audit</text>
        <rect x="6" y="16" width="46" height="8" rx="2" fill="#fbbf24" fillOpacity="0.25" />
        <text x="8" y="22.5" fill="#fbbf24" fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="700">+1.8d BOTTLENECK</text>
      </g>
      <path d="M 258 76 L 270 76 L 282 56" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 2" fill="none" />

      {/* END Event (Double Circle) */}
      <circle cx="294" cy="56" r="10" fill="#082218" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
      <circle cx="294" cy="56" r="7" fill="#082218" stroke="#34d399" strokeWidth="1.6" />
      <circle cx="294" cy="56" r="3.5" fill="#34d399" />
      <text x="294" y="74" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">END</text>

      {/* Dynamic Process Mining Particles */}
      <circle r="2.8" fill="#34d399">
        <animateMotion path="M 24 56 L 80 56 L 140 56 L 164 36 L 218 36 L 258 36 L 282 56 L 294 56" dur={isHovered ? "1.8s" : "3.4s"} repeatCount="indefinite" />
      </circle>
      <circle r="2.4" fill="#fbbf24">
        <animateMotion path="M 140 56 L 164 76 L 218 76 L 258 76 L 282 56 L 294 56" dur={isHovered ? "3.2s" : "5.8s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="107" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        REAL-TIME EVENT LOG MINING · PROCESS CONFORMANCE
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. SAP Ariba & Fieldglass: Procure-to-Pay (P2P) & Supplier / Talent Matrix
// ─────────────────────────────────────────────────────────────────────────────
function AribaVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        PROCURE-TO-PAY (P2P) · GLOBAL SUPPLIER NETWORK
      </text>

      {/* Left: ENTERPRISE BUYER */}
      <g transform="translate(12, 28)">
        <rect width="78" height="64" rx="5" fill="#081e18" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <rect width="78" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="6" y="11" fill="rgba(255,255,255,0.7)" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">ENTERPRISE BUYER</text>
        <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">PO #84920</text>
        <text x="6" y="38" fill={accent.primary} fontSize="8.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">$148,500</text>
        <rect x="6" y="44" width="48" height="11" rx="2" fill="#34d399" fillOpacity="0.2" />
        <text x="9" y="52" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">APPROVED ✓</text>
      </g>

      {/* Connectors to Network Hub */}
      <path d="M 90 48 L 118 42" stroke={accent.primary} strokeWidth="1.3" />
      <path d="M 90 72 L 118 78" stroke={accent.secondary} strokeWidth="1.3" />

      {/* Center: ARIBA & FIELDGLASS NETWORK HUB */}
      <g transform="translate(118, 25)">
        {/* Tier-1 Supplier Portal */}
        <g transform="translate(0, 0)">
          <rect width="92" height="30" rx="5" fill="#0b241c" stroke={accent.primary} strokeWidth="1.2" />
          <text x="6" y="12" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">ARIBA NETWORK</text>
          <text x="6" y="23" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)">Tier-1 Catalogs</text>
          <circle cx="82" cy="15" r="3" fill="#34d399" className="animate-pulse" />
        </g>
        {/* Fieldglass Contingent Workforce */}
        <g transform="translate(0, 38)">
          <rect width="92" height="30" rx="5" fill="#0b241c" stroke={accent.secondary} strokeWidth="1.2" />
          <text x="6" y="12" fill={accent.secondary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">FIELDGLASS SOW</text>
          <text x="6" y="23" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)">Contingent Talent</text>
          <circle cx="82" cy="15" r="3" fill="#38bdf8" />
        </g>
      </g>

      {/* Connectors to Reconciliation */}
      <path d="M 210 40 L 234 50" stroke={accent.primary} strokeWidth="1.3" />
      <path d="M 210 78 L 234 68" stroke={accent.secondary} strokeWidth="1.3" />

      {/* Right: AUTOMATED 3-WAY RECONCILIATION */}
      <g transform="translate(234, 28)">
        <rect width="74" height="64" rx="5" fill="#0a261c" stroke="#34d399" strokeWidth="1.2" />
        <rect width="74" height="15" rx="5" fill="rgba(52,211,153,0.15)" />
        <text x="6" y="11" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">INVOICE MATCH</text>
        <text x="6" y="28" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">3-Way Match</text>
        <text x="6" y="39" fill="rgba(255,255,255,0.5)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">PO = GR = INV</text>
        <rect x="6" y="44" width="56" height="11" rx="2" fill="#34d399" fillOpacity="0.25" />
        <text x="9" y="52" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">VERIFIED 100%</text>
      </g>

      {/* Traveling Procurement Token */}
      <circle r="3" fill="#ffffff" stroke={accent.primary} strokeWidth="1.2">
        <animateMotion path="M 90 48 L 118 42 L 210 40 L 234 50" dur={isHovered ? "2s" : "3.8s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="107" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        AUTOMATED SOURCING · COMPLIANT SPEND GOVERNANCE
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. SAP Integration Suite (BTP): iFlow & Decoupled Event Mesh Architecture
// ─────────────────────────────────────────────────────────────────────────────
function BtpVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        INTEGRATION SUITE · iFLOW & EVENT MESH ROUTING
      </text>

      {/* Sender System (e.g. S/4HANA OData) */}
      <g transform="translate(10, 32)">
        <rect width="58" height="60" rx="5" fill="#071b15" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <rect width="58" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="5" y="11" fill="rgba(255,255,255,0.7)" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">SENDER</text>
        <text x="5" y="27" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">S/4HANA</text>
        <rect x="5" y="34" width="46" height="10" rx="2" fill="rgba(127,149,216,0.2)" />
        <text x="7" y="41.5" fill="#7f95d8" fontSize="6" fontFamily="var(--font-mono, monospace)">OData v4</text>
        <circle cx="48" cy="50" r="3" fill="#34d399" className="animate-pulse" />
      </g>

      {/* Bus connector to iFlow */}
      <line x1="68" y1="62" x2="82" y2="62" stroke="#7f95d8" strokeWidth="1.5" />

      {/* Central Integration Flow (iFlow Container) */}
      <g transform="translate(82, 25)">
        <rect width="144" height="72" rx="6" fill="#091f24" stroke="#7f95d8" strokeWidth="1.2" strokeDasharray="6 3" />
        <rect width="144" height="15" rx="5" fill="rgba(127,149,216,0.15)" />
        <text x="6" y="11" fill="#7f95d8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">SAP CLOUD INTEGRATION (iFlow)</text>

        {/* Component 1: Adapter */}
        <g transform="translate(8, 22)">
          <rect width="36" height="38" rx="4" fill="#07181d" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="4" y="12" fill="rgba(255,255,255,0.7)" fontSize="6" fontFamily="var(--font-mono, monospace)">ADAPTER</text>
          <text x="4" y="24" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">HTTPS</text>
          <text x="4" y="32" fill="#7f95d8" fontSize="5.5" fontFamily="var(--font-mono, monospace)">Inbound</text>
        </g>

        <line x1="44" y1="41" x2="52" y2="41" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />

        {/* Component 2: Mapping / Transformer */}
        <g transform="translate(52, 22)">
          <rect width="40" height="38" rx="4" fill="#07181d" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="4" y="12" fill="rgba(255,255,255,0.7)" fontSize="6" fontFamily="var(--font-mono, monospace)">MAPPER</text>
          <text x="4" y="24" fill="#ffffff" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">JSON⇄XML</text>
          <text x="4" y="32" fill="#34d399" fontSize="5.5" fontFamily="var(--font-mono, monospace)">Transformed</text>
        </g>

        <line x1="92" y1="41" x2="100" y2="41" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />

        {/* Component 3: Event Mesh Queue */}
        <g transform="translate(100, 22)">
          <rect width="36" height="38" rx="4" fill="#0a251e" stroke="#34d399" strokeWidth="1" />
          <text x="4" y="12" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)">EVENT MESH</text>
          <text x="4" y="23" fill="#ffffff" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Topic</text>
          <text x="4" y="32" fill="rgba(255,255,255,0.5)" fontSize="5.5" fontFamily="var(--font-mono, monospace)">Queue Pub</text>
        </g>
      </g>

      {/* Connectors to Receivers */}
      <path d="M 226 50 L 242 42" stroke="#7f95d8" strokeWidth="1.3" />
      <path d="M 226 72 L 242 80" stroke="#34d399" strokeWidth="1.3" />

      {/* Receiver Systems */}
      <g transform="translate(242, 26)">
        <rect width="68" height="30" rx="4" fill="#071b15" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <text x="6" y="12" fill="rgba(255,255,255,0.6)" fontSize="6" fontFamily="var(--font-mono, monospace)">RECEIVER 01</text>
        <text x="6" y="23" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Non-SAP Cloud API</text>
      </g>
      <g transform="translate(242, 64)">
        <rect width="68" height="30" rx="4" fill="#071b15" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <text x="6" y="12" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)">RECEIVER 02</text>
        <text x="6" y="23" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Warehouse Sub</text>
      </g>

      {/* Flowing Event Payload Data Packet */}
      <circle r="3" fill="#ffffff" stroke="#7f95d8" strokeWidth="1.5">
        <animateMotion path="M 68 62 L 98 62 L 134 62 L 182 62 L 226 50 L 242 42" dur={isHovered ? "2s" : "3.6s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="108" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        DECOUPLED ASYNCHRONOUS PUBSUB · 100% CLEAN CORE BUS
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. SAP S/4HANA Cloud: Clean Core Architecture (Extensibility Tier vs Core)
// ─────────────────────────────────────────────────────────────────────────────
function S4HanaVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        CLEAN CORE ARCHITECTURE · ZERO-MODIFICATION ERP
      </text>

      {/* Top Tier: SAP BTP Side-by-Side Extensions */}
      <g transform="translate(12, 23)">
        <rect width="296" height="24" rx="4" fill="#0b241c" stroke={accent.primary} strokeWidth="1" />
        <text x="8" y="15" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">EXTENSIBILITY TIER</text>
        <rect x="110" y="5" width="76" height="14" rx="3" fill="rgba(255,255,255,0.08)" />
        <text x="114" y="15" fill="#ffffff" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)">Side-by-Side Apps</text>
        <rect x="192" y="5" width="56" height="14" rx="3" fill="rgba(255,255,255,0.08)" />
        <text x="196" y="15" fill="#ffffff" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)">Fiori Apps</text>
        <rect x="254" y="5" width="48" height="14" rx="3" fill="rgba(52,211,153,0.15)" />
        <text x="257" y="15" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)">AI Core</text>
      </g>

      {/* Middle Tier: Clean Core Isolation Barrier (Public APIs & CDS Views) */}
      <g transform="translate(12, 51)">
        <line x1="0" y1="8" x2="296" y2="8" stroke="#34d399" strokeWidth="1.2" strokeDasharray="5 4" strokeOpacity="0.8" />
        {/* Gateway sync blocks */}
        <g transform="translate(40, 0)">
          <rect width="90" height="16" rx="3" fill="#04140f" stroke="#34d399" strokeWidth="1" />
          <text x="8" y="11" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">PUBLIC OData v4 APIs</text>
        </g>
        <g transform="translate(160, 0)">
          <rect width="96" height="16" rx="3" fill="#04140f" stroke="#34d399" strokeWidth="1" />
          <text x="8" y="11" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">STANDARD CDS VIEWS</text>
        </g>
      </g>

      {/* Bottom Tier: S/4HANA In-Memory Digital Core */}
      <g transform="translate(12, 72)">
        <rect width="296" height="34" rx="4" fill="#071b15" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <text x="8" y="14" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">S/4HANA DIGITAL CORE</text>
        <text x="8" y="24" fill="rgba(255,255,255,0.45)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">Zero Core Modifications</text>

        {/* In-Memory Columnar Database Pillars */}
        <g transform="translate(136, 6)">
          <rect width="48" height="22" rx="3" fill="#0a261c" stroke={accent.primary} strokeWidth="1" />
          <text x="5" y="11" fill={accent.primary} fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="700">FINANCE</text>
          <text x="5" y="18" fill="rgba(255,255,255,0.6)" fontSize="5.5" fontFamily="var(--font-sans, sans-serif)">GL / Universal</text>
        </g>
        <g transform="translate(190, 6)">
          <rect width="48" height="22" rx="3" fill="#0a261c" stroke={accent.primary} strokeWidth="1" />
          <text x="5" y="11" fill={accent.primary} fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="700">LOGISTICS</text>
          <text x="5" y="18" fill="rgba(255,255,255,0.6)" fontSize="5.5" fontFamily="var(--font-sans, sans-serif)">MM / SD Matrix</text>
        </g>
        <g transform="translate(244, 6)">
          <rect width="46" height="22" rx="3" fill="#082218" stroke="#34d399" strokeWidth="1" />
          <text x="4" y="11" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="700">HANA DB</text>
          <text x="4" y="18" fill="#ffffff" fontSize="5.5" fontFamily="var(--font-mono, monospace)">In-Memory</text>
        </g>
      </g>

      {/* Bidirectional Clean Sync Pulses */}
      <circle cx="85" cy="51" r="2.5" fill="#ffffff">
        <animate attributeName="cy" values="47;59;47" dur={isHovered ? "1.5s" : "3s"} repeatCount="indefinite" />
      </circle>
      <circle cx="208" cy="51" r="2.5" fill="#34d399">
        <animate attributeName="cy" values="59;47;59" dur={isHovered ? "1.5s" : "3s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="114" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        SECURE EXTENSION TIER · ZERO UPGRADE DEBT
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. SAP Joule & Business AI: Copilot Reasoning & Semantic Data Fabric Grounding
// ─────────────────────────────────────────────────────────────────────────────
function JouleVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        SAP JOULE · ENTERPRISE COPILOT & SEMANTIC FABRIC
      </text>

      {/* Left: NATURAL LANGUAGE PROMPT */}
      <g transform="translate(10, 28)">
        <rect width="90" height="64" rx="6" fill="#091f1b" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <rect width="90" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="6" y="11" fill="rgba(255,255,255,0.7)" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">BUSINESS PROMPT</text>
        <rect x="6" y="22" width="78" height="24" rx="4" fill="#061612" stroke="rgba(255,255,255,0.1)" />
        <text x="10" y="34" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)">"Approve supplier PO</text>
        <text x="10" y="42" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)">under $150K SLA"</text>
        <text x="6" y="56" fill="rgba(255,255,255,0.45)" fontSize="6" fontFamily="var(--font-mono, monospace)">Natural Language Context</text>
      </g>

      {/* Beam from Prompt to Joule */}
      <line x1="100" y1="60" x2="116" y2="60" stroke="#818cf8" strokeWidth="1.5" />

      {/* Center: JOULE COPILOT ENGINE & BUSINESS DATA FABRIC */}
      <g transform="translate(116, 22)">
        <rect width="98" height="74" rx="6" fill="#0e172a" stroke="#818cf8" strokeWidth="1.4" />
        <rect width="98" height="15" rx="5" fill="rgba(129,140,248,0.18)" />
        <text x="6" y="11" fill="#818cf8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">JOULE REASONING CORE</text>

        {/* Neural Nucleus */}
        <g transform="translate(49, 36)">
          <circle r="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <circle r="5" fill="#ffffff" className="animate-pulse" />
        </g>

        {/* Grounding Badge */}
        <rect x="6" y="52" width="86" height="16" rx="3" fill="rgba(129,140,248,0.1)" stroke="#818cf8" strokeWidth="0.8" />
        <text x="12" y="61" fill="#c7d2fe" fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="600">SEMANTIC FABRIC GROUNDED</text>
        <text x="12" y="66" fill="#34d399" fontSize="5.5" fontFamily="var(--font-mono, monospace)">ZERO DATA LEAKAGE ✓</text>
      </g>

      {/* Beam from Joule to Action */}
      <line x1="214" y1="60" x2="230" y2="60" stroke="#34d399" strokeWidth="1.5" />

      {/* Right: EXECUTED ERP TRANSACTION */}
      <g transform="translate(230, 28)">
        <rect width="80" height="64" rx="6" fill="#09221a" stroke="#34d399" strokeWidth="1.2" />
        <rect width="80" height="15" rx="5" fill="rgba(52,211,153,0.15)" />
        <text x="6" y="11" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">ERP ACTION</text>
        <text x="6" y="27" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">PO #84920 Synced</text>
        <text x="6" y="37" fill="rgba(255,255,255,0.6)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">S/4HANA GL Posted</text>
        <rect x="6" y="44" width="58" height="11" rx="2" fill="#34d399" fillOpacity="0.25" />
        <text x="9" y="52" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">COMPLETED ✓</text>
      </g>

      {/* Animated Thought Particle */}
      <circle r="3" fill="#ffffff" stroke="#818cf8" strokeWidth="1.5">
        <animateMotion path="M 100 60 L 165 60 L 230 60" dur={isHovered ? "1.6s" : "3.2s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="108" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        BUSINESS AI AGENTS · AUTOMATED CROSS-APP WORKFLOWS
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. SAP Sales & Service Cloud: Customer 360 & Omnichannel SLA Dispatch
// ─────────────────────────────────────────────────────────────────────────────
function SalesServiceVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        CUSTOMER EXPERIENCE · 360° SERVICE DISPATCH
      </text>

      {/* Left: Omnichannel Inbound Channels */}
      <g transform="translate(10, 26)">
        <g transform="translate(0, 0)">
          <rect width="64" height="20" rx="4" fill="#081e18" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="6" y="13" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)">Web Portal</text>
          <circle cx="56" cy="10" r="2.5" fill="#38bdf8" />
        </g>
        <g transform="translate(0, 24)">
          <rect width="64" height="20" rx="4" fill="#081e18" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="6" y="13" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)">Mobile App</text>
          <circle cx="56" cy="10" r="2.5" fill="#34d399" />
        </g>
        <g transform="translate(0, 48)">
          <rect width="64" height="20" rx="4" fill="#081e18" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="6" y="13" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)">IoT Telemetry</text>
          <circle cx="56" cy="10" r="2.5" fill="#f59e0b" className="animate-pulse" />
        </g>
      </g>

      {/* Connectors into 360 Hub */}
      <path d="M 74 36 L 94 48" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
      <path d="M 74 60 L 94 60" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
      <path d="M 74 84 L 94 72" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />

      {/* Center: CUSTOMER 360 PROFILE HUB */}
      <g transform="translate(94, 24)">
        <rect width="118" height="72" rx="6" fill="#0b241c" stroke={accent.primary} strokeWidth="1.3" />
        <rect width="118" height="15" rx="5" fill="rgba(34,169,162,0.15)" />
        <text x="6" y="11" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">CUSTOMER 360 PROFILE</text>
        <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Enterprise Acct #4092</text>
        <text x="6" y="38" fill="rgba(255,255,255,0.6)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">SLA Tier 1 · Gold 24/7</text>
        <rect x="6" y="46" width="106" height="18" rx="3" fill="#071b15" stroke="rgba(255,255,255,0.1)" />
        <text x="10" y="55" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)">ACTIVE CONTRACT: YES</text>
        <text x="10" y="61" fill="rgba(255,255,255,0.5)" fontSize="5.5" fontFamily="var(--font-sans, sans-serif)">Asset Health: 100% Verified</text>
      </g>

      {/* Connector from 360 to SLA Output */}
      <line x1="212" y1="60" x2="230" y2="60" stroke="#34d399" strokeWidth="1.4" />

      {/* Right: SERVICE RESOLUTION & SLA METRIC */}
      <g transform="translate(230, 24)">
        <rect width="80" height="72" rx="6" fill="#0a261a" stroke="#34d399" strokeWidth="1.2" />
        <rect width="80" height="15" rx="5" fill="rgba(52,211,153,0.15)" />
        <text x="6" y="11" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">SERVICE SLA</text>
        <text x="6" y="30" fill="#ffffff" fontSize="11" fontFamily="var(--font-mono, monospace)" fontWeight="700">99.8%</text>
        <text x="6" y="42" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">SLA MET &lt; 2h</text>
        <rect x="6" y="50" width="68" height="14" rx="3" fill="#34d399" fillOpacity="0.2" />
        <text x="9" y="60" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">RESOLVED ✓</text>
      </g>

      {/* Flowing Resolution Token */}
      <circle r="3" fill="#ffffff" stroke="#34d399" strokeWidth="1.5">
        <animateMotion path="M 74 60 L 94 60 L 212 60 L 230 60" dur={isHovered ? "1.8s" : "3.5s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="108" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        OMNICHANNEL ENGAGEMENT · AUTOMATED FIELD DISPATCH
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. SAP Field Service Management (FSM): Mobile Scheduling Gantt & GPS Dispatch
// ─────────────────────────────────────────────────────────────────────────────
function FsmVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        FIELD SERVICE (FSM) · REAL-TIME GPS ROUTE DISPATCH
      </text>

      {/* Left: TECHNICIAN SCHEDULE GANTT BOARD */}
      <g transform="translate(10, 24)">
        <rect width="130" height="74" rx="6" fill="#071b15" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <rect width="130" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="6" y="11" fill="rgba(255,255,255,0.7)" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">DISPATCH TIMELINE</text>

        {/* Row 1: Technician Miller */}
        <g transform="translate(6, 22)">
          <text x="0" y="10" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)">T1: A. Miller</text>
          <rect x="52" y="2" width="66" height="12" rx="3" fill="#0a2e22" stroke="#34d399" strokeWidth="1" />
          <text x="56" y="10.5" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="700">EN ROUTE ➔ 24m</text>
        </g>

        {/* Row 2: Technician Chen */}
        <g transform="translate(6, 44)">
          <text x="0" y="10" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)">T2: S. Chen</text>
          <rect x="52" y="2" width="66" height="12" rx="3" fill="#072018" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="56" y="10.5" fill="rgba(255,255,255,0.8)" fontSize="6" fontFamily="var(--font-mono, monospace)">ON SITE ✓ WO#203</text>
        </g>

        <line x1="6" y1="62" x2="124" y2="62" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
        <text x="6" y="69" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="var(--font-mono, monospace)">Next SLA Window: 45 min</text>
      </g>

      {/* Right: GPS DISPATCH ROUTE MAP */}
      <g transform="translate(148, 24)">
        <rect width="162" height="74" rx="6" fill="#061712" stroke={accent.primary} strokeWidth="1.2" />
        <rect width="162" height="15" rx="5" fill="rgba(34,169,162,0.15)" />
        <text x="6" y="11" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">GPS TELEMATICS & ROUTE</text>

        {/* Subtle Map Grid */}
        <line x1="8" y1="36" x2="154" y2="36" stroke="rgba(255,255,255,0.06)" />
        <line x1="8" y1="56" x2="154" y2="56" stroke="rgba(255,255,255,0.06)" />
        <line x1="50" y1="20" x2="50" y2="70" stroke="rgba(255,255,255,0.06)" />
        <line x1="110" y1="20" x2="110" y2="70" stroke="rgba(255,255,255,0.06)" />

        {/* Depot Node */}
        <g transform="translate(24, 38)">
          <circle r="5" fill="#082017" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
          <circle r="2" fill="#ffffff" />
          <text x="-12" y="12" fill="rgba(255,255,255,0.5)" fontSize="5.5" fontFamily="var(--font-mono, monospace)">DEPOT</text>
        </g>

        {/* Customer Site Destination Node */}
        <g transform="translate(136, 54)">
          <circle r="6" fill="#082017" stroke="#34d399" strokeWidth="1.4" />
          <circle r="2.5" fill="#34d399" className="animate-pulse" />
          <text x="-16" y="13" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="700">CLIENT SITE</text>
        </g>

        {/* Optimized Vector Route Path */}
        <path d="M 24 38 L 60 38 L 96 54 L 136 54" stroke="#34d399" strokeWidth="1.6" strokeDasharray="4 3" fill="none" />

        {/* Moving Field Vehicle Pin */}
        <circle r="3.5" fill="#ffffff" stroke={accent.primary} strokeWidth="1.5">
          <animateMotion path="M 24 38 L 60 38 L 96 54 L 136 54" dur={isHovered ? "2s" : "3.8s"} repeatCount="indefinite" />
        </circle>
      </g>

      {/* Bottom Subtitle */}
      <text x="160" y="108" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        REAL-TIME INVENTORY & MOBILE TECHNICIAN DISPATCH
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. SAP Integrated Business Planning (IBP): S&OP Demand-Supply Balancing
// ─────────────────────────────────────────────────────────────────────────────
function IbpVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        INTEGRATED BUSINESS PLANNING · S&OP BALANCING
      </text>

      {/* Left: S&OP CHART (Histogram + Supply Ceiling) */}
      <g transform="translate(10, 24)">
        <rect width="206" height="74" rx="6" fill="#071a22" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <rect width="206" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="6" y="11" fill="rgba(255,255,255,0.7)" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">S&OP DEMAND-SUPPLY HARMONIZATION</text>

        {/* Chart Y Gridlines */}
        <line x1="24" y1="36" x2="198" y2="36" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
        <line x1="24" y1="52" x2="198" y2="52" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
        <line x1="24" y1="64" x2="198" y2="64" stroke="rgba(255,255,255,0.2)" />

        {/* Demand Bars Across Periods (Q1-Q4) */}
        {/* Q1 */}
        <rect x="36" y="44" width="18" height="20" rx="2" fill="#0c323f" stroke="#38bdf8" strokeWidth="1" />
        <text x="45" y="71" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="var(--font-mono, monospace)">Q1</text>
        {/* Q2 */}
        <rect x="80" y="34" width="18" height="30" rx="2" fill="#0c323f" stroke="#38bdf8" strokeWidth="1" />
        <text x="89" y="71" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="var(--font-mono, monospace)">Q2</text>
        {/* Q3 (Peak) */}
        <rect x="124" y="26" width="18" height="38" rx="2" fill="#0c323f" stroke="#38bdf8" strokeWidth="1" />
        <text x="133" y="71" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="var(--font-mono, monospace)">Q3</text>
        {/* Q4 */}
        <rect x="168" y="38" width="18" height="26" rx="2" fill="#0c323f" stroke="#38bdf8" strokeWidth="1" />
        <text x="177" y="71" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="var(--font-mono, monospace)">Q4</text>

        {/* Synchronized Supply Capacity Trendline */}
        <path d="M 28 48 Q 80 32, 133 26 T 194 36" stroke="#34d399" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Equilibrium Point at Q3 Peak */}
        <circle cx="133" cy="26" r="4.5" fill="#34d399" className="animate-pulse" />
        <circle cx="133" cy="26" r="2" fill="#ffffff" />
      </g>

      {/* Right: PLANNING KPIs SCORECARD */}
      <g transform="translate(224, 24)">
        <rect width="86" height="74" rx="6" fill="#08221d" stroke="#34d399" strokeWidth="1.2" />
        <rect width="86" height="15" rx="5" fill="rgba(52,211,153,0.15)" />
        <text x="6" y="11" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">S&OP SCORECARD</text>
        <text x="6" y="28" fill="#ffffff" fontSize="9" fontFamily="var(--font-mono, monospace)" fontWeight="700">98.4%</text>
        <text x="6" y="37" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="var(--font-mono, monospace)">Forecast Accuracy</text>
        <rect x="6" y="44" width="74" height="22" rx="3" fill="#051713" stroke="rgba(255,255,255,0.1)" />
        <text x="10" y="53" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)">ZERO STOCKOUT ✓</text>
        <text x="10" y="61" fill="#38bdf8" fontSize="6" fontFamily="var(--font-sans, sans-serif)">Inventory Balanced</text>
      </g>

      {/* Bottom Subtitle */}
      <text x="160" y="108" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        MULTI-ECHELON INVENTORY OPTIMIZATION · CONSENSUS FORECASTING
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 10. SAP SuccessFactors HXM: Total Workforce Lifecycle & STP Phase 2
// ─────────────────────────────────────────────────────────────────────────────
function SuccessFactorsVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        TOTAL WORKFORCE HXM · HIRE-TO-RETIRE & STP PHASE 2
      </text>

      {/* Top Lifecycle Stepper */}
      <g transform="translate(10, 24)">
        <line x1="30" y1="14" x2="270" y2="14" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" />

        {/* Milestone 1: HIRE */}
        <g transform="translate(10, 0)">
          <rect width="60" height="28" rx="4" fill="#081e18" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="6" y="12" fill="rgba(255,255,255,0.6)" fontSize="6" fontFamily="var(--font-mono, monospace)">01 RECRUIT</text>
          <text x="6" y="22" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Talent Source</text>
        </g>

        {/* Milestone 2: ONBOARD */}
        <g transform="translate(85, 0)">
          <rect width="64" height="28" rx="4" fill="#081e18" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="6" y="12" fill="rgba(255,255,255,0.6)" fontSize="6" fontFamily="var(--font-mono, monospace)">02 ONBOARD</text>
          <text x="6" y="22" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Goal Alignment</text>
        </g>

        {/* Milestone 3: DEVELOP */}
        <g transform="translate(164, 0)">
          <rect width="64" height="28" rx="4" fill="#081e18" stroke={accent.primary} strokeWidth="1.2" />
          <text x="6" y="12" fill={accent.primary} fontSize="6" fontFamily="var(--font-mono, monospace)">03 DEVELOP</text>
          <text x="6" y="22" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Skills Matrix</text>
        </g>

        {/* Milestone 4: RETENTION */}
        <g transform="translate(242, 0)">
          <rect width="58" height="28" rx="4" fill="#081e18" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="6" y="12" fill="rgba(255,255,255,0.6)" fontSize="6" fontFamily="var(--font-mono, monospace)">04 LEAD</text>
          <text x="6" y="22" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Succession</text>
        </g>
      </g>

      {/* Bottom Dual Pillars: Skills Constellation & STP Phase 2 */}
      <g transform="translate(10, 58)">
        {/* Left: Skills Constellation */}
        <g transform="translate(0, 0)">
          <rect width="144" height="38" rx="5" fill="#0b241c" stroke={accent.primary} strokeWidth="1" />
          <text x="8" y="13" fill={accent.primary} fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">SKILLS ARCHITECTURE</text>
          <rect x="8" y="18" width="38" height="13" rx="2" fill="rgba(255,255,255,0.08)" />
          <text x="11" y="27" fill="#ffffff" fontSize="6" fontFamily="var(--font-sans, sans-serif)">SAP Core</text>
          <rect x="50" y="18" width="46" height="13" rx="2" fill="rgba(255,255,255,0.08)" />
          <text x="53" y="27" fill="#ffffff" fontSize="6" fontFamily="var(--font-sans, sans-serif)">BTP Cloud</text>
          <rect x="100" y="18" width="38" height="13" rx="2" fill="rgba(52,211,153,0.15)" />
          <text x="103" y="27" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)">AI Ready</text>
        </g>

        {/* Right: Australian STP Phase 2 Compliance */}
        <g transform="translate(154, 0)">
          <rect width="146" height="38" rx="5" fill="#0a261c" stroke="#34d399" strokeWidth="1.2" />
          <text x="8" y="13" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">AUSTRALIAN COMPLIANCE</text>
          <text x="8" y="24" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">ATO STP Phase 2 Certified</text>
          <text x="8" y="32" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="var(--font-mono, monospace)">Single Touch Payroll Shield ✓</text>
          <circle cx="132" cy="19" r="4" fill="#34d399" className="animate-pulse" />
        </g>
      </g>

      {/* Traveling Talent Progression Token */}
      <circle r="3" fill="#ffffff" stroke={accent.primary} strokeWidth="1.5">
        <animateMotion path="M 40 38 L 117 38 L 196 38 L 271 38" dur={isHovered ? "2s" : "3.8s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="108" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        EXPERIENCE-LED HR · EMPLOYEE LIFECYCLE OPTIMIZATION
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 11. Oracle PeopleSoft: Campus Solutions & Australian CoE Governance
// ─────────────────────────────────────────────────────────────────────────────
function PeopleSoftVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        PEOPLESOFT CAMPUS & HCM · AUSTRALIAN CoE GOVERNANCE
      </text>

      {/* Left: HIGHER-ED STUDENT LIFECYCLE */}
      <g transform="translate(10, 24)">
        <rect width="180" height="74" rx="6" fill="#081e18" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <rect width="180" height="15" rx="5" fill="rgba(255,255,255,0.04)" />
        <text x="6" y="11" fill="rgba(255,255,255,0.7)" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">CAMPUS STUDENT LIFECYCLE</text>

        {/* 3 Step Track */}
        <g transform="translate(6, 22)">
          <rect width="50" height="26" rx="3" fill="#061713" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <text x="4" y="11" fill="rgba(255,255,255,0.6)" fontSize="5.5" fontFamily="var(--font-mono, monospace)">PHASE 01</text>
          <text x="4" y="20" fill="#ffffff" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Admissions</text>
        </g>
        <line x1="56" y1="35" x2="64" y2="35" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

        <g transform="translate(64, 22)">
          <rect width="50" height="26" rx="3" fill="#061713" stroke={accent.primary} strokeWidth="1.2" />
          <text x="4" y="11" fill={accent.primary} fontSize="5.5" fontFamily="var(--font-mono, monospace)">PHASE 02</text>
          <text x="4" y="20" fill="#ffffff" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Enrolment</text>
        </g>
        <line x1="114" y1="35" x2="122" y2="35" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

        <g transform="translate(122, 22)">
          <rect width="50" height="26" rx="3" fill="#061713" stroke="#34d399" strokeWidth="1" />
          <text x="4" y="11" fill="#34d399" fontSize="5.5" fontFamily="var(--font-mono, monospace)">PHASE 03</text>
          <text x="4" y="20" fill="#ffffff" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Graduation</text>
        </g>

        {/* Subtext */}
        <line x1="6" y1="56" x2="174" y2="56" stroke="rgba(255,255,255,0.08)" />
        <text x="6" y="66" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="var(--font-mono, monospace)">Academic Progression & WAM Automated</text>
      </g>

      {/* Right: AUSTRALIAN CoE GOVERNANCE SHIELD */}
      <g transform="translate(200, 24)">
        <rect width="110" height="74" rx="6" fill="#1c1808" stroke="#fbbf24" strokeWidth="1.2" />
        <rect width="110" height="15" rx="5" fill="rgba(251,191,36,0.15)" />
        <text x="6" y="11" fill="#fbbf24" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">AU CoE GOVERNANCE</text>

        {/* CoE Shield Stamp */}
        <g transform="translate(10, 24)">
          <path d="M 12 2 L 22 6 L 22 16 C 22 22, 12 26, 12 26 C 12 26, 2 22, 2 16 L 2 6 Z" fill="#2d240a" stroke="#fbbf24" strokeWidth="1.2" />
          <path d="M 7 13 L 10 16 L 17 9" stroke="#fbbf24" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g transform="translate(38, 24)">
          <text x="0" y="10" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">TCSI & ATO</text>
          <text x="0" y="18" fill="#fbbf24" fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="600">STP 2 VERIFIED</text>
        </g>

        <rect x="6" y="52" width="98" height="14" rx="3" fill="#2d240a" stroke="rgba(251,191,36,0.4)" />
        <text x="10" y="62" fill="#fbbf24" fontSize="6" fontFamily="var(--font-mono, monospace)">ENTERPRISE CoE CERTIFIED ✓</text>
      </g>

      {/* Traveling Academic Progression Token */}
      <circle r="3" fill="#ffffff" stroke="#fbbf24" strokeWidth="1.5">
        <animateMotion path="M 36 59 L 89 59 L 147 59 L 200 59" dur={isHovered ? "2s" : "3.6s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="108" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        AUSTRALIAN HIGHER EDUCATION & GOVERNMENT REGULATORY COMPLIANCE
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 12. Oracle E-Business Suite: High-Availability RAC Cluster & Batch Engine
// ─────────────────────────────────────────────────────────────────────────────
function EbsVisualizer({ isHovered, accent }: { isHovered: boolean; accent: VisualizerProps['accent'] }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="15" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600" letterSpacing="0.08em">
        ORACLE EBS · HIGH-AVAILABILITY CLUSTER & BATCH
      </text>

      {/* Left: PRIMARY DATABASE (RAC 01) */}
      <g transform="translate(10, 24)">
        <rect width="92" height="74" rx="6" fill="#071b15" stroke={accent.primary} strokeWidth="1.2" />
        <rect width="92" height="15" rx="5" fill="rgba(34,169,162,0.15)" />
        <text x="6" y="11" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">PRIMARY NODE (RAC)</text>

        {/* Database Cylinder Graphic */}
        <g transform="translate(16, 24)">
          <ellipse cx="14" cy="5" rx="14" ry="4" fill="#0b2b21" stroke={accent.primary} strokeWidth="1" />
          <path d="M 0 5 L 0 20 A 14 4 0 0 0 28 20 L 28 5 Z" fill="#071914" stroke={accent.primary} strokeWidth="1" />
          <ellipse cx="14" cy="12" rx="14" ry="3.5" fill="none" stroke="rgba(255,255,255,0.2)" strokeDasharray="2 2" />
          <ellipse cx="14" cy="20" rx="14" ry="4" fill="none" stroke={accent.primary} strokeWidth="1" />
        </g>

        <text x="48" y="34" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Active RAC</text>
        <text x="48" y="44" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)">WRITE MODE</text>
        <text x="6" y="66" fill="rgba(255,255,255,0.45)" fontSize="5.5" fontFamily="var(--font-mono, monospace)">Buffer Pool: In-Memory</text>
      </g>

      {/* Center: REPLICATION LINK & CONCURRENT MANAGER */}
      <g transform="translate(110, 30)">
        <rect width="100" height="62" rx="5" fill="#091f24" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <text x="8" y="13" fill="#7f95d8" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">CONCURRENT MANAGER</text>
        <rect x="8" y="18" width="84" height="16" rx="3" fill="#051419" stroke="rgba(255,255,255,0.1)" />
        <text x="12" y="29" fill="#ffffff" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700">14,200 TX/s</text>
        <text x="8" y="44" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="var(--font-mono, monospace)">DataGuard Zero-Loss</text>
        {/* Bidirectional Sync Indicator */}
        <line x1="8" y1="52" x2="92" y2="52" stroke="#34d399" strokeWidth="1.2" strokeDasharray="3 2" />
      </g>

      {/* Right: STANDBY HA DATABASE (DATAGUARD) */}
      <g transform="translate(218, 24)">
        <rect width="92" height="74" rx="6" fill="#071b15" stroke={accent.secondary} strokeWidth="1.2" />
        <rect width="92" height="15" rx="5" fill="rgba(45,212,191,0.15)" />
        <text x="6" y="11" fill={accent.secondary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">STANDBY HA NODE</text>

        {/* Database Cylinder Graphic */}
        <g transform="translate(16, 24)">
          <ellipse cx="14" cy="5" rx="14" ry="4" fill="#0b2b21" stroke={accent.secondary} strokeWidth="1" />
          <path d="M 0 5 L 0 20 A 14 4 0 0 0 28 20 L 28 5 Z" fill="#071914" stroke={accent.secondary} strokeWidth="1" />
          <ellipse cx="14" cy="12" rx="14" ry="3.5" fill="none" stroke="rgba(255,255,255,0.2)" strokeDasharray="2 2" />
          <ellipse cx="14" cy="20" rx="14" ry="4" fill="none" stroke={accent.secondary} strokeWidth="1" />
        </g>

        <text x="48" y="34" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">HA Mirror</text>
        <text x="48" y="44" fill="#38bdf8" fontSize="6" fontFamily="var(--font-mono, monospace)">HOT STANDBY</text>
        <text x="6" y="66" fill="#34d399" fontSize="5.5" fontFamily="var(--font-mono, monospace)">99.99% Availability ✓</text>
      </g>

      {/* Continuous Replication Packet */}
      <circle cy="60" r="3" fill="#ffffff" stroke="#34d399" strokeWidth="1.2">
        <animate attributeName="cx" values="102;160;218" dur={isHovered ? "1.4s" : "2.8s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="108" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="var(--font-mono, monospace)">
        REAL APPLICATION CLUSTERS (RAC) · ZERO-DOWNTIME FAILOVER
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Master Capability Visualizer Selector
// ─────────────────────────────────────────────────────────────────────────────
export function CapabilityVisualizer({ serviceId, isHovered, accent }: VisualizerProps) {
  switch (serviceId) {
    case 'rail-cloud-alm':
      return <AlmVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-signavio':
      return <SignavioVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-ariba':
      return <AribaVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-btp':
      return <BtpVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-s4hana':
      return <S4HanaVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-joule':
      return <JouleVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-sales-service':
      return <SalesServiceVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-fsm':
      return <FsmVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-ibp':
      return <IbpVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-successfactors':
      return <SuccessFactorsVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-oracle-peoplesoft':
      return <PeopleSoftVisualizer isHovered={isHovered} accent={accent} />;
    case 'rail-oracle-ebs':
      return <EbsVisualizer isHovered={isHovered} accent={accent} />;
    default:
      return <AlmVisualizer isHovered={isHovered} accent={accent} />;
  }
}
