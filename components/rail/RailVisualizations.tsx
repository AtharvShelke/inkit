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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      <defs>
        <linearGradient id="alm-bus-line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={accent.secondary} stopOpacity="0.6" />
          <stop offset="50%" stopColor={accent.primary} stopOpacity="1" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        ALM LIFECYCLE PIPELINE · REQUIREMENT-TO-DEPLOY
      </text>

      {/* Continuous Progression Bus */}
      <line x1="28" y1="68" x2="292" y2="68" stroke="url(#alm-bus-line)" strokeWidth="2.2" strokeDasharray="5 3" strokeOpacity="0.8" />

      {/* Stage 1: DESIGN */}
      <g transform="translate(12, 30)">
        <rect width="64" height="72" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <rect width="64" height="18" rx="6" fill="rgba(34,169,162,0.22)" />
        <text x="7" y="13" fill="#5eead4" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">01 DESIGN</text>
        <text x="7" y="35" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Fit-to-Std</text>
        <text x="7" y="49" fill="#94a3b8" fontSize="8" fontFamily="var(--font-sans, sans-serif)">BPMN Flows</text>
        <circle cx="52" cy="56" r="4.5" fill={accent.secondary} fillOpacity="0.9" />
      </g>

      {/* Stage 2: BUILD */}
      <g transform="translate(86, 30)">
        <rect width="66" height="72" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <rect width="66" height="18" rx="6" fill="rgba(34,169,162,0.22)" />
        <text x="7" y="13" fill="#5eead4" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">02 BUILD</text>
        <text x="7" y="35" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Sprint Backlog</text>
        <text x="7" y="49" fill="#94a3b8" fontSize="8" fontFamily="var(--font-sans, sans-serif)">Auto-Tested</text>
        <path d="M 50 56 L 53 59 L 59 52" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Stage 3: DEPLOY */}
      <g transform="translate(162, 30)">
        <rect width="66" height="72" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <rect width="66" height="18" rx="6" fill="rgba(34,169,162,0.22)" />
        <text x="7" y="13" fill="#5eead4" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">03 DEPLOY</text>
        <text x="7" y="35" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">CTM Release</text>
        <text x="7" y="49" fill="#94a3b8" fontSize="8" fontFamily="var(--font-sans, sans-serif)">Zero-Downtime</text>
        <polygon points="55,50 50,58 60,58" fill={accent.primary} />
      </g>

      {/* Stage 4: OPERATE (Active Health Telemetry) */}
      <g transform="translate(238, 30)">
        <rect width="70" height="72" rx="6" fill="#0c3426" stroke={accent.primary} strokeWidth="1.4" />
        <rect width="70" height="18" rx="6" fill="rgba(34,169,162,0.3)" />
        <text x="7" y="13" fill={accent.primary} fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">04 OPERATE</text>
        <circle cx="58" cy="9" r="3" fill="#34d399" className="animate-pulse" />
        <text x="7" y="35" fill="#ffffff" fontSize="9.5" fontFamily="var(--font-mono, monospace)" fontWeight="800">99.98%</text>
        <text x="7" y="48" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">HEALTHY</text>
        {/* Real-time sparkline */}
        <polyline points="7,60 18,57 28,61 38,55 48,58 62,54" stroke="#34d399" strokeWidth="1.6" fill="none" />
      </g>

      {/* Traveling Deployment Packet along bus */}
      <circle cy="68" r="4.5" fill="#ffffff" stroke={accent.primary} strokeWidth="2">
        <animate attributeName="cx" values="44;118;195;272" dur={isHovered ? "2.2s" : "4.5s"} repeatCount="indefinite" />
      </circle>

      {/* Detect-to-Correct Bottom Closed Feedback Loop */}
      <path d="M 272 108 C 272 128, 44 128, 44 108" stroke="rgba(45,212,191,0.5)" strokeWidth="1.4" strokeDasharray="4 3" fill="none" />
      <polygon points="41,108 47,108 44,102" fill="#34d399" />
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        BPMN 2.0 PROCESS INTELLIGENCE · VARIANT MINING
      </text>

      {/* START Event (Green circle) */}
      <circle cx="24" cy="72" r="11" fill="#082b1e" stroke="#34d399" strokeWidth="2" />
      <circle cx="24" cy="72" r="5" fill="#34d399" />
      <text x="24" y="96" textAnchor="middle" fill="#5eead4" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">START</text>

      {/* Connector: Start -> Task 1 */}
      <line x1="35" y1="72" x2="50" y2="72" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

      {/* Task 1: Capture Order */}
      <g transform="translate(50, 50)">
        <rect width="68" height="44" rx="6" fill="#09281e" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <text x="34" y="20" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Capture Order</text>
        <text x="34" y="34" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="var(--font-mono, monospace)">ERP Intake</text>
      </g>

      {/* Connector: Task 1 -> Gateway */}
      <line x1="118" y1="72" x2="134" y2="72" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

      {/* BPMN Exclusive Decision Gateway (Diamond) */}
      <g transform="translate(146, 72)">
        <rect x="-13" y="-13" width="26" height="26" rx="4" fill="#0c3224" stroke={accent.primary} strokeWidth="2" transform="rotate(45)" />
        <path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Branch 1 (Top): 92% Happy Path (Automated Approval) */}
      <path d="M 160 72 L 174 46 L 188 46" stroke="#34d399" strokeWidth="1.8" fill="none" />
      <g transform="translate(188, 28)">
        <rect width="84" height="36" rx="6" fill="#093022" stroke="#34d399" strokeWidth="1.4" />
        <text x="8" y="16" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Auto-Approve</text>
        <rect x="8" y="20" width="40" height="11" rx="2" fill="#34d399" fillOpacity="0.25" />
        <text x="10" y="28" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">92% FLOW</text>
        <text x="54" y="28" fill="#cbd5e1" fontSize="7.5" fontFamily="var(--font-mono, monospace)">0.4s</text>
      </g>
      <path d="M 272 46 L 282 46 L 292 72" stroke="#34d399" strokeWidth="1.8" fill="none" />

      {/* Branch 2 (Bottom): 8% Mined Bottleneck (Manual Review) */}
      <path d="M 160 72 L 174 98 L 188 98" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="4 2" fill="none" />
      <g transform="translate(188, 80)">
        <rect width="84" height="36" rx="6" fill="#241b07" stroke="#fbbf24" strokeWidth="1.4" />
        <text x="8" y="16" fill="#fbbf24" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Manual Audit</text>
        <rect x="8" y="20" width="56" height="11" rx="2" fill="#fbbf24" fillOpacity="0.25" />
        <text x="10" y="28" fill="#fbbf24" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">+1.8d BOTTLENECK</text>
      </g>
      <path d="M 272 98 L 282 98 L 292 72" stroke="#fbbf24" strokeWidth="1.6" strokeDasharray="4 2" fill="none" />

      {/* END Event (Double Circle) */}
      <circle cx="300" cy="72" r="12" fill="#082b1e" stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" />
      <circle cx="300" cy="72" r="8" fill="#082b1e" stroke="#34d399" strokeWidth="2" />
      <circle cx="300" cy="72" r="4" fill="#34d399" />
      <text x="300" y="96" textAnchor="middle" fill="#5eead4" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">END</text>

      {/* Dynamic Process Mining Particles */}
      <circle r="3.5" fill="#34d399">
        <animateMotion path="M 24 72 L 84 72 L 146 72 L 174 46 L 230 46 L 272 46 L 292 72 L 300 72" dur={isHovered ? "1.8s" : "3.4s"} repeatCount="indefinite" />
      </circle>
      <circle r="3" fill="#fbbf24">
        <animateMotion path="M 146 72 L 174 98 L 230 98 L 272 98 L 292 72 L 300 72" dur={isHovered ? "3.2s" : "5.8s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        PROCURE-TO-PAY (P2P) · GLOBAL SUPPLIER NETWORK
      </text>

      {/* Left: ENTERPRISE BUYER */}
      <g transform="translate(10, 30)">
        <rect width="84" height="84" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <rect width="84" height="18" rx="6" fill="rgba(34,169,162,0.2)" />
        <text x="6" y="13" fill="#5eead4" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">ENTERPRISE BUYER</text>
        <text x="6" y="34" fill="#ffffff" fontSize="9.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">PO #84920</text>
        <text x="6" y="50" fill={accent.primary} fontSize="10.5" fontFamily="var(--font-mono, monospace)" fontWeight="800">$148,500</text>
        <rect x="6" y="58" width="58" height="15" rx="3" fill="#34d399" fillOpacity="0.25" />
        <text x="9" y="69" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">APPROVED ✓</text>
      </g>

      {/* Connectors to Network Hub */}
      <path d="M 94 56 L 118 48" stroke={accent.primary} strokeWidth="1.8" />
      <path d="M 94 88 L 118 96" stroke={accent.secondary} strokeWidth="1.8" />

      {/* Center: ARIBA & FIELDGLASS NETWORK HUB */}
      <g transform="translate(118, 28)">
        {/* Tier-1 Supplier Portal */}
        <g transform="translate(0, 0)">
          <rect width="96" height="40" rx="6" fill="#0b2c21" stroke={accent.primary} strokeWidth="1.4" />
          <text x="8" y="15" fill={accent.primary} fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">ARIBA NETWORK</text>
          <text x="8" y="29" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Tier-1 Catalogs</text>
          <circle cx="84" cy="20" r="4" fill="#34d399" className="animate-pulse" />
        </g>
        {/* Fieldglass Contingent Workforce */}
        <g transform="translate(0, 44)">
          <rect width="96" height="40" rx="6" fill="#0b2c21" stroke={accent.secondary} strokeWidth="1.4" />
          <text x="8" y="15" fill={accent.secondary} fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">FIELDGLASS SOW</text>
          <text x="8" y="29" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Contingent Talent</text>
          <circle cx="84" cy="20" r="4" fill="#38bdf8" />
        </g>
      </g>

      {/* Connectors to Reconciliation */}
      <path d="M 214 48 L 234 60" stroke={accent.primary} strokeWidth="1.8" />
      <path d="M 214 96 L 234 84" stroke={accent.secondary} strokeWidth="1.8" />

      {/* Right: AUTOMATED 3-WAY RECONCILIATION */}
      <g transform="translate(234, 30)">
        <rect width="78" height="84" rx="6" fill="#0a3223" stroke="#34d399" strokeWidth="1.4" />
        <rect width="78" height="18" rx="6" fill="rgba(52,211,153,0.2)" />
        <text x="6" y="13" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">INVOICE MATCH</text>
        <text x="6" y="34" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">3-Way Match</text>
        <text x="6" y="49" fill="#94a3b8" fontSize="7.5" fontFamily="var(--font-mono, monospace)">PO = GR = INV</text>
        <rect x="6" y="58" width="64" height="15" rx="3" fill="#34d399" fillOpacity="0.25" />
        <text x="9" y="69" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">VERIFIED 100%</text>
      </g>

      {/* Traveling Procurement Token */}
      <circle r="4" fill="#ffffff" stroke={accent.primary} strokeWidth="1.8">
        <animateMotion path="M 94 56 L 118 48 L 214 48 L 234 60" dur={isHovered ? "2s" : "3.8s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
        AUTOMATED SOURCING · COMPLIANT SPEND GOVERNANCE
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. SAP Integration Suite (BTP): iFlow & Decoupled Event Mesh Architecture
// ─────────────────────────────────────────────────────────────────────────────
function BtpVisualizer({ isHovered, accent }: { isHovered: boolean; accent?: VisualizerProps['accent'] }) {
  void accent;
  return (
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        INTEGRATION SUITE · iFLOW & EVENT MESH ROUTING
      </text>

      {/* Sender System (e.g. S/4HANA OData) */}
      <g transform="translate(8, 30)">
        <rect width="62" height="84" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <rect width="62" height="18" rx="6" fill="rgba(34,169,162,0.2)" />
        <text x="6" y="13" fill="#5eead4" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">SENDER</text>
        <text x="6" y="36" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">S/4HANA</text>
        <rect x="6" y="46" width="50" height="14" rx="3" fill="rgba(127,149,216,0.25)" />
        <text x="9" y="56" fill="#7f95d8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">OData v4</text>
        <circle cx="50" cy="70" r="3.5" fill="#34d399" className="animate-pulse" />
      </g>

      {/* Bus connector to iFlow */}
      <line x1="70" y1="72" x2="84" y2="72" stroke="#7f95d8" strokeWidth="2" />

      {/* Central Integration Flow (iFlow Container) */}
      <g transform="translate(84, 26)">
        <rect width="144" height="92" rx="6" fill="#08222b" stroke="#7f95d8" strokeWidth="1.4" strokeDasharray="6 3" />
        <rect width="144" height="18" rx="6" fill="rgba(127,149,216,0.22)" />
        <text x="8" y="13" fill="#7f95d8" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">SAP CLOUD INTEGRATION (iFlow)</text>

        {/* Component 1: Adapter */}
        <g transform="translate(8, 26)">
          <rect width="38" height="54" rx="5" fill="#071e26" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <text x="4" y="14" fill="#94a3b8" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">ADAPTER</text>
          <text x="4" y="30" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">HTTPS</text>
          <text x="4" y="44" fill="#7f95d8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">Inbound</text>
        </g>

        <line x1="46" y1="53" x2="52" y2="53" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

        {/* Component 2: Mapping / Transformer */}
        <g transform="translate(52, 26)">
          <rect width="42" height="54" rx="5" fill="#071e26" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <text x="4" y="14" fill="#94a3b8" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">MAPPER</text>
          <text x="4" y="30" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">JSON⇄XML</text>
          <text x="4" y="44" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">Transform</text>
        </g>

        <line x1="94" y1="53" x2="100" y2="53" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

        {/* Component 3: Event Mesh Queue */}
        <g transform="translate(100, 26)">
          <rect width="38" height="54" rx="5" fill="#092d24" stroke="#34d399" strokeWidth="1.2" />
          <text x="4" y="14" fill="#34d399" fontSize="6" fontFamily="var(--font-mono, monospace)" fontWeight="700">EVENT MESH</text>
          <text x="4" y="30" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Topic</text>
          <text x="4" y="44" fill="#94a3b8" fontSize="6.5" fontFamily="var(--font-mono, monospace)">Queue Pub</text>
        </g>
      </g>

      {/* Connectors to Receivers */}
      <path d="M 228 56 L 244 48" stroke="#7f95d8" strokeWidth="1.8" />
      <path d="M 228 88 L 244 96" stroke="#34d399" strokeWidth="1.8" />

      {/* Receiver Systems */}
      <g transform="translate(244, 28)">
        <rect width="68" height="38" rx="5" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <text x="6" y="14" fill="#94a3b8" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">RECEIVER 01</text>
        <text x="6" y="28" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Non-SAP Cloud</text>
      </g>
      <g transform="translate(244, 76)">
        <rect width="68" height="38" rx="5" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <text x="6" y="14" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">RECEIVER 02</text>
        <text x="6" y="28" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Warehouse Sub</text>
      </g>

      {/* Flowing Event Payload Data Packet */}
      <circle r="4" fill="#ffffff" stroke="#7f95d8" strokeWidth="1.8">
        <animateMotion path="M 70 72 L 98 72 L 134 72 L 184 72 L 228 56 L 244 48" dur={isHovered ? "2s" : "3.6s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        CLEAN CORE ARCHITECTURE · ZERO-MODIFICATION ERP
      </text>

      {/* Top Tier: SAP BTP Side-by-Side Extensions */}
      <g transform="translate(12, 28)">
        <rect width="296" height="32" rx="6" fill="#0c2f24" stroke={accent.primary} strokeWidth="1.4" />
        <text x="8" y="20" fill={accent.primary} fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700">EXTENSIBILITY TIER</text>
        <rect x="112" y="7" width="80" height="18" rx="4" fill="rgba(255,255,255,0.12)" />
        <text x="116" y="20" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Side-by-Side Apps</text>
        <rect x="198" y="7" width="54" height="18" rx="4" fill="rgba(255,255,255,0.12)" />
        <text x="202" y="20" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Fiori Apps</text>
        <rect x="256" y="7" width="46" height="18" rx="4" fill="rgba(52,211,153,0.25)" />
        <text x="260" y="20" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">AI Core</text>
      </g>

      {/* Middle Tier: Clean Core Isolation Barrier (Public APIs & CDS Views) */}
      <g transform="translate(12, 65)">
        <line x1="0" y1="10" x2="296" y2="10" stroke="#34d399" strokeWidth="1.6" strokeDasharray="6 4" strokeOpacity="0.9" />
        {/* Gateway sync blocks */}
        <g transform="translate(36, 0)">
          <rect width="102" height="20" rx="4" fill="#061d15" stroke="#34d399" strokeWidth="1.2" />
          <text x="8" y="14" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">PUBLIC OData v4 APIs</text>
        </g>
        <g transform="translate(158, 0)">
          <rect width="106" height="20" rx="4" fill="#061d15" stroke="#34d399" strokeWidth="1.2" />
          <text x="8" y="14" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">STANDARD CDS VIEWS</text>
        </g>
      </g>

      {/* Bottom Tier: S/4HANA In-Memory Digital Core */}
      <g transform="translate(12, 92)">
        <rect width="296" height="40" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <text x="8" y="17" fill="#ffffff" fontSize="8.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">S/4HANA DIGITAL CORE</text>
        <text x="8" y="30" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">Zero Core Modifications</text>

        {/* In-Memory Columnar Database Pillars */}
        <g transform="translate(132, 7)">
          <rect width="50" height="26" rx="4" fill="#0c3426" stroke={accent.primary} strokeWidth="1.2" />
          <text x="5" y="12" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">FINANCE</text>
          <text x="5" y="21" fill="#cbd5e1" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)">GL / Universal</text>
        </g>
        <g transform="translate(188, 7)">
          <rect width="52" height="26" rx="4" fill="#0c3426" stroke={accent.primary} strokeWidth="1.2" />
          <text x="5" y="12" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">LOGISTICS</text>
          <text x="5" y="21" fill="#cbd5e1" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)">MM / SD Matrix</text>
        </g>
        <g transform="translate(244, 7)">
          <rect width="46" height="26" rx="4" fill="#093522" stroke="#34d399" strokeWidth="1.2" />
          <text x="4" y="12" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">HANA DB</text>
          <text x="4" y="21" fill="#ffffff" fontSize="6.5" fontFamily="var(--font-mono, monospace)">In-Memory</text>
        </g>
      </g>

      {/* Bidirectional Clean Sync Pulses */}
      <circle cx="85" cy="65" r="3" fill="#ffffff">
        <animate attributeName="cy" values="58;72;58" dur={isHovered ? "1.5s" : "3s"} repeatCount="indefinite" />
      </circle>
      <circle cx="208" cy="65" r="3" fill="#34d399">
        <animate attributeName="cy" values="72;58;72" dur={isHovered ? "1.5s" : "3s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="142" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
        SECURE EXTENSION TIER · ZERO UPGRADE DEBT
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. SAP Joule & Business AI: Copilot Reasoning & Semantic Data Fabric Grounding
// ─────────────────────────────────────────────────────────────────────────────
function JouleVisualizer({ isHovered, accent }: { isHovered: boolean; accent?: VisualizerProps['accent'] }) {
  void accent;
  return (
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        SAP JOULE · ENTERPRISE COPILOT & SEMANTIC FABRIC
      </text>

      {/* Left: NATURAL LANGUAGE PROMPT */}
      <g transform="translate(10, 30)">
        <rect width="90" height="84" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <rect width="90" height="18" rx="6" fill="rgba(34,169,162,0.2)" />
        <text x="6" y="13" fill="#5eead4" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">BUSINESS PROMPT</text>
        <rect x="6" y="24" width="78" height="34" rx="4" fill="#051913" stroke="rgba(255,255,255,0.2)" />
        <text x="10" y="38" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">&ldquo;Approve supplier PO</text>
        <text x="10" y="50" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">under $150K SLA&rdquo;</text>
        <text x="6" y="72" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">Natural Lang Context</text>
      </g>

      {/* Beam from Prompt to Joule */}
      <line x1="100" y1="72" x2="116" y2="72" stroke="#818cf8" strokeWidth="2" />

      {/* Center: JOULE COPILOT ENGINE & BUSINESS DATA FABRIC */}
      <g transform="translate(116, 26)">
        <rect width="98" height="92" rx="6" fill="#13193a" stroke="#818cf8" strokeWidth="1.6" />
        <rect width="98" height="18" rx="6" fill="rgba(129,140,248,0.25)" />
        <text x="6" y="13" fill="#a5b4fc" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">JOULE REASONING CORE</text>

        {/* Neural Nucleus */}
        <g transform="translate(49, 44)">
          <circle r="14" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.6" />
          <circle r="6" fill="#ffffff" className="animate-pulse" />
        </g>

        {/* Grounding Badge */}
        <rect x="6" y="64" width="86" height="20" rx="4" fill="rgba(129,140,248,0.18)" stroke="#818cf8" strokeWidth="1" />
        <text x="8" y="74" fill="#c7d2fe" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">SEMANTIC FABRIC GROUNDED</text>
        <text x="8" y="81" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">ZERO DATA LEAKAGE ✓</text>
      </g>

      {/* Beam from Joule to Action */}
      <line x1="214" y1="72" x2="230" y2="72" stroke="#34d399" strokeWidth="2" />

      {/* Right: EXECUTED ERP TRANSACTION */}
      <g transform="translate(230, 30)">
        <rect width="80" height="84" rx="6" fill="#0a3223" stroke="#34d399" strokeWidth="1.4" />
        <rect width="80" height="18" rx="6" fill="rgba(52,211,153,0.2)" />
        <text x="6" y="13" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">ERP ACTION</text>
        <text x="6" y="34" fill="#ffffff" fontSize="8.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">PO #84920 Synced</text>
        <text x="6" y="48" fill="#cbd5e1" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">S/4HANA GL Posted</text>
        <rect x="6" y="58" width="68" height="15" rx="3" fill="#34d399" fillOpacity="0.25" />
        <text x="9" y="69" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">COMPLETED ✓</text>
      </g>

      {/* Animated Thought Particle */}
      <circle r="4" fill="#ffffff" stroke="#818cf8" strokeWidth="2">
        <animateMotion path="M 100 72 L 165 72 L 230 72" dur={isHovered ? "1.6s" : "3.2s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        CUSTOMER EXPERIENCE · 360° SERVICE DISPATCH
      </text>

      {/* Left: Omnichannel Inbound Channels */}
      <g transform="translate(10, 28)">
        <g transform="translate(0, 0)">
          <rect width="66" height="26" rx="5" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
          <text x="7" y="16" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Web Portal</text>
          <circle cx="56" cy="13" r="3" fill="#38bdf8" />
        </g>
        <g transform="translate(0, 31)">
          <rect width="66" height="26" rx="5" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
          <text x="7" y="16" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Mobile App</text>
          <circle cx="56" cy="13" r="3" fill="#34d399" />
        </g>
        <g transform="translate(0, 62)">
          <rect width="66" height="26" rx="5" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
          <text x="7" y="16" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">IoT Telemetry</text>
          <circle cx="56" cy="13" r="3" fill="#f59e0b" className="animate-pulse" />
        </g>
      </g>

      {/* Connectors into 360 Hub */}
      <path d="M 76 41 L 94 56" stroke="rgba(45,212,191,0.5)" strokeWidth="1.6" />
      <path d="M 76 72 L 94 72" stroke="rgba(45,212,191,0.5)" strokeWidth="1.6" />
      <path d="M 76 103 L 94 88" stroke="rgba(45,212,191,0.5)" strokeWidth="1.6" />

      {/* Center: CUSTOMER 360 PROFILE HUB */}
      <g transform="translate(94, 26)">
        <rect width="120" height="92" rx="6" fill="#0c3224" stroke={accent.primary} strokeWidth="1.4" />
        <rect width="120" height="18" rx="6" fill="rgba(34,169,162,0.22)" />
        <text x="8" y="13" fill={accent.primary} fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">CUSTOMER 360 PROFILE</text>
        <text x="8" y="36" fill="#ffffff" fontSize="9" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Enterprise Acct #4092</text>
        <text x="8" y="49" fill="#cbd5e1" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">SLA Tier 1 · Gold 24/7</text>
        <rect x="8" y="56" width="104" height="26" rx="4" fill="#071e16" stroke="rgba(45,212,191,0.25)" />
        <text x="12" y="68" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">ACTIVE CONTRACT: YES</text>
        <text x="12" y="77" fill="#94a3b8" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)">Asset Health: 100% Verified</text>
      </g>

      {/* Connector from 360 to SLA Output */}
      <line x1="214" y1="72" x2="230" y2="72" stroke="#34d399" strokeWidth="2" />

      {/* Right: SERVICE RESOLUTION & SLA METRIC */}
      <g transform="translate(230, 26)">
        <rect width="80" height="92" rx="6" fill="#0a3223" stroke="#34d399" strokeWidth="1.4" />
        <rect width="80" height="18" rx="6" fill="rgba(52,211,153,0.22)" />
        <text x="6" y="13" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">SERVICE SLA</text>
        <text x="6" y="40" fill="#ffffff" fontSize="13" fontFamily="var(--font-mono, monospace)" fontWeight="800">99.8%</text>
        <text x="6" y="55" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">SLA MET &lt; 2h</text>
        <rect x="6" y="64" width="68" height="16" rx="3" fill="#34d399" fillOpacity="0.25" />
        <text x="9" y="75" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">RESOLVED ✓</text>
      </g>

      {/* Flowing Resolution Token */}
      <circle r="4" fill="#ffffff" stroke="#34d399" strokeWidth="2">
        <animateMotion path="M 76 72 L 94 72 L 214 72 L 230 72" dur={isHovered ? "1.8s" : "3.5s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        FIELD SERVICE (FSM) · REAL-TIME GPS ROUTE DISPATCH
      </text>

      {/* Left: TECHNICIAN SCHEDULE GANTT BOARD */}
      <g transform="translate(10, 28)">
        <rect width="132" height="92" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <rect width="132" height="18" rx="6" fill="rgba(34,169,162,0.2)" />
        <text x="8" y="13" fill="#5eead4" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">DISPATCH TIMELINE</text>

        {/* Row 1: Technician Miller */}
        <g transform="translate(6, 26)">
          <text x="0" y="12" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">T1: A. Miller</text>
          <rect x="52" y="2" width="68" height="15" rx="3" fill="#0c3c2c" stroke="#34d399" strokeWidth="1.2" />
          <text x="56" y="12.5" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">EN ROUTE ➔ 24m</text>
        </g>

        {/* Row 2: Technician Chen */}
        <g transform="translate(6, 48)">
          <text x="0" y="12" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">T2: S. Chen</text>
          <rect x="52" y="2" width="68" height="15" rx="3" fill="#082b20" stroke="rgba(45,212,191,0.4)" strokeWidth="1" />
          <text x="56" y="12.5" fill="#5eead4" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">ON SITE ✓ WO#203</text>
        </g>

        <line x1="6" y1="72" x2="126" y2="72" stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
        <text x="6" y="82" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">Next SLA Window: 45 min</text>
      </g>

      {/* Right: GPS DISPATCH ROUTE MAP */}
      <g transform="translate(150, 28)">
        <rect width="160" height="92" rx="6" fill="#061c16" stroke={accent.primary} strokeWidth="1.4" />
        <rect width="160" height="18" rx="6" fill="rgba(34,169,162,0.22)" />
        <text x="8" y="13" fill={accent.primary} fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">GPS TELEMATICS & ROUTE</text>

        {/* Subtle Map Grid */}
        <line x1="8" y1="42" x2="152" y2="42" stroke="rgba(45,212,191,0.1)" />
        <line x1="8" y1="68" x2="152" y2="68" stroke="rgba(45,212,191,0.1)" />
        <line x1="50" y1="24" x2="50" y2="86" stroke="rgba(45,212,191,0.1)" />
        <line x1="110" y1="24" x2="110" y2="86" stroke="rgba(45,212,191,0.1)" />

        {/* Depot Node */}
        <g transform="translate(24, 46)">
          <circle r="6" fill="#082b1e" stroke="#5eead4" strokeWidth="1.4" />
          <circle r="2.5" fill="#ffffff" />
          <text x="-12" y="16" fill="#94a3b8" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">DEPOT</text>
        </g>

        {/* Customer Site Destination Node */}
        <g transform="translate(136, 64)">
          <circle r="7" fill="#082b1e" stroke="#34d399" strokeWidth="1.6" />
          <circle r="3" fill="#34d399" className="animate-pulse" />
          <text x="-16" y="16" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">CLIENT SITE</text>
        </g>

        {/* Optimized Vector Route Path */}
        <path d="M 24 46 L 60 46 L 96 64 L 136 64" stroke="#34d399" strokeWidth="2" strokeDasharray="5 3" fill="none" />

        {/* Moving Field Vehicle Pin */}
        <circle r="4.5" fill="#ffffff" stroke={accent.primary} strokeWidth="2">
          <animateMotion path="M 24 46 L 60 46 L 96 64 L 136 64" dur={isHovered ? "2s" : "3.8s"} repeatCount="indefinite" />
        </circle>
      </g>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
        REAL-TIME INVENTORY & MOBILE TECHNICIAN DISPATCH
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. SAP Integrated Business Planning (IBP): S&OP Demand-Supply Balancing
// ─────────────────────────────────────────────────────────────────────────────
function IbpVisualizer({ isHovered, accent }: { isHovered?: boolean; accent?: VisualizerProps['accent'] }) {
  void isHovered;
  void accent;
  return (
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        INTEGRATED BUSINESS PLANNING · S&OP BALANCING
      </text>

      {/* Left: S&OP CHART (Histogram + Supply Ceiling) */}
      <g transform="translate(10, 28)">
        <rect width="206" height="92" rx="6" fill="#08222b" stroke="rgba(56,189,248,0.35)" strokeWidth="1.2" />
        <rect width="206" height="18" rx="6" fill="rgba(56,189,248,0.2)" />
        <text x="8" y="13" fill="#38bdf8" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">S&OP DEMAND-SUPPLY HARMONIZATION</text>

        {/* Chart Y Gridlines */}
        <line x1="24" y1="42" x2="198" y2="42" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
        <line x1="24" y1="62" x2="198" y2="62" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
        <line x1="24" y1="78" x2="198" y2="78" stroke="rgba(255,255,255,0.25)" />

        {/* Demand Bars Across Periods (Q1-Q4) */}
        {/* Q1 */}
        <rect x="34" y="54" width="20" height="24" rx="2" fill="#0e4052" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="44" y="87" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">Q1</text>
        {/* Q2 */}
        <rect x="78" y="42" width="20" height="36" rx="2" fill="#0e4052" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="88" y="87" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">Q2</text>
        {/* Q3 (Peak) */}
        <rect x="122" y="32" width="20" height="46" rx="2" fill="#0e4052" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="132" y="87" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">Q3</text>
        {/* Q4 */}
        <rect x="166" y="46" width="20" height="32" rx="2" fill="#0e4052" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="176" y="87" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">Q4</text>

        {/* Synchronized Supply Capacity Trendline */}
        <path d="M 26 58 Q 78 40, 132 32 T 194 44" stroke="#34d399" strokeWidth="2.4" fill="none" strokeLinecap="round" />

        {/* Equilibrium Point at Q3 Peak */}
        <circle cx="132" cy="32" r="5" fill="#34d399" className="animate-pulse" />
        <circle cx="132" cy="32" r="2.5" fill="#ffffff" />
      </g>

      {/* Right: PLANNING KPIs SCORECARD */}
      <g transform="translate(224, 28)">
        <rect width="86" height="92" rx="6" fill="#0a3225" stroke="#34d399" strokeWidth="1.4" />
        <rect width="86" height="18" rx="6" fill="rgba(52,211,153,0.22)" />
        <text x="6" y="13" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">S&OP SCORECARD</text>
        <text x="6" y="38" fill="#ffffff" fontSize="11" fontFamily="var(--font-mono, monospace)" fontWeight="800">98.4%</text>
        <text x="6" y="50" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">Forecast Accuracy</text>
        <rect x="6" y="56" width="74" height="26" rx="3" fill="#061f17" stroke="rgba(52,211,153,0.3)" />
        <text x="10" y="67" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">ZERO STOCKOUT ✓</text>
        <text x="10" y="76" fill="#38bdf8" fontSize="6.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">Inventory Balanced</text>
      </g>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        TOTAL WORKFORCE HXM · HIRE-TO-RETIRE & STP PHASE 2
      </text>

      {/* Top Lifecycle Stepper */}
      <g transform="translate(10, 28)">
        <line x1="30" y1="18" x2="270" y2="18" stroke="rgba(255,255,255,0.3)" strokeWidth="1.8" />

        {/* Milestone 1: HIRE */}
        <g transform="translate(10, 0)">
          <rect width="60" height="36" rx="5" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
          <text x="6" y="14" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">01 RECRUIT</text>
          <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Talent Source</text>
        </g>

        {/* Milestone 2: ONBOARD */}
        <g transform="translate(85, 0)">
          <rect width="64" height="36" rx="5" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
          <text x="6" y="14" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">02 ONBOARD</text>
          <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Goal Align</text>
        </g>

        {/* Milestone 3: DEVELOP */}
        <g transform="translate(164, 0)">
          <rect width="64" height="36" rx="5" fill="#0c3224" stroke={accent.primary} strokeWidth="1.4" />
          <text x="6" y="14" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">03 DEVELOP</text>
          <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Skills Matrix</text>
        </g>

        {/* Milestone 4: RETENTION */}
        <g transform="translate(242, 0)">
          <rect width="58" height="36" rx="5" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
          <text x="6" y="14" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">04 LEAD</text>
          <text x="6" y="27" fill="#ffffff" fontSize="8" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Succession</text>
        </g>
      </g>

      {/* Bottom Dual Pillars: Skills Constellation & STP Phase 2 */}
      <g transform="translate(10, 72)">
        {/* Left: Skills Constellation */}
        <g transform="translate(0, 0)">
          <rect width="144" height="46" rx="6" fill="#0c3224" stroke={accent.primary} strokeWidth="1.4" />
          <text x="8" y="15" fill={accent.primary} fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">SKILLS ARCHITECTURE</text>
          <rect x="8" y="22" width="40" height="16" rx="3" fill="rgba(255,255,255,0.12)" />
          <text x="11" y="33" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">SAP Core</text>
          <rect x="52" y="22" width="46" height="16" rx="3" fill="rgba(255,255,255,0.12)" />
          <text x="55" y="33" fill="#ffffff" fontSize="7" fontFamily="var(--font-sans, sans-serif)" fontWeight="600">BTP Cloud</text>
          <rect x="102" y="22" width="38" height="16" rx="3" fill="rgba(52,211,153,0.25)" />
          <text x="105" y="33" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">AI Ready</text>
        </g>

        {/* Right: Australian STP Phase 2 Compliance */}
        <g transform="translate(154, 0)">
          <rect width="146" height="46" rx="6" fill="#0a3223" stroke="#34d399" strokeWidth="1.4" />
          <text x="8" y="15" fill="#34d399" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">AUSTRALIAN COMPLIANCE</text>
          <text x="8" y="28" fill="#ffffff" fontSize="8.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">ATO STP Phase 2 Certified</text>
          <text x="8" y="39" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">Single Touch Payroll Shield ✓</text>
          <circle cx="132" cy="22" r="4.5" fill="#34d399" className="animate-pulse" />
        </g>
      </g>

      {/* Traveling Talent Progression Token */}
      <circle r="4" fill="#ffffff" stroke={accent.primary} strokeWidth="1.8">
        <animateMotion path="M 40 46 L 117 46 L 196 46 L 271 46" dur={isHovered ? "2s" : "3.8s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        PEOPLESOFT CAMPUS & HCM · AUSTRALIAN CoE GOVERNANCE
      </text>

      {/* Left: HIGHER-ED STUDENT LIFECYCLE */}
      <g transform="translate(10, 28)">
        <rect width="180" height="92" rx="6" fill="#09251c" stroke="rgba(45,212,191,0.35)" strokeWidth="1.2" />
        <rect width="180" height="18" rx="6" fill="rgba(34,169,162,0.2)" />
        <text x="8" y="13" fill="#5eead4" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">CAMPUS STUDENT LIFECYCLE</text>

        {/* 3 Step Track */}
        <g transform="translate(6, 26)">
          <rect width="52" height="34" rx="4" fill="#061c16" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <text x="5" y="14" fill="#94a3b8" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">PHASE 01</text>
          <text x="5" y="26" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Admissions</text>
        </g>
        <line x1="58" y1="43" x2="64" y2="43" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />

        <g transform="translate(64, 26)">
          <rect width="52" height="34" rx="4" fill="#0c3224" stroke={accent.primary} strokeWidth="1.4" />
          <text x="5" y="14" fill={accent.primary} fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">PHASE 02</text>
          <text x="5" y="26" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Enrolment</text>
        </g>
        <line x1="116" y1="43" x2="122" y2="43" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />

        <g transform="translate(122, 26)">
          <rect width="52" height="34" rx="4" fill="#093522" stroke="#34d399" strokeWidth="1.2" />
          <text x="5" y="14" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">PHASE 03</text>
          <text x="5" y="26" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Graduation</text>
        </g>

        {/* Subtext */}
        <line x1="6" y1="68" x2="174" y2="68" stroke="rgba(255,255,255,0.15)" />
        <text x="6" y="80" fill="#cbd5e1" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">Academic Progression & WAM Automated</text>
      </g>

      {/* Right: AUSTRALIAN CoE GOVERNANCE SHIELD */}
      <g transform="translate(200, 28)">
        <rect width="110" height="92" rx="6" fill="#241e08" stroke="#fbbf24" strokeWidth="1.4" />
        <rect width="110" height="18" rx="6" fill="rgba(251,191,36,0.2)" />
        <text x="8" y="13" fill="#fbbf24" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">AU CoE GOVERNANCE</text>

        {/* CoE Shield Stamp */}
        <g transform="translate(10, 26)">
          <path d="M 14 3 L 26 8 L 26 20 C 26 27, 14 32, 14 32 C 14 32, 2 27, 2 20 L 2 8 Z" fill="#3a2f0a" stroke="#fbbf24" strokeWidth="1.4" />
          <path d="M 8 17 L 12 21 L 20 12" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g transform="translate(42, 26)">
          <text x="0" y="13" fill="#ffffff" fontSize="8.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="800">TCSI & ATO</text>
          <text x="0" y="24" fill="#fbbf24" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">STP 2 VERIFIED</text>
        </g>

        <rect x="6" y="64" width="98" height="18" rx="4" fill="#3a2f0a" stroke="rgba(251,191,36,0.5)" />
        <text x="10" y="76" fill="#fbbf24" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">ENTERPRISE CoE CERTIFIED ✓</text>
      </g>

      {/* Traveling Academic Progression Token */}
      <circle r="4" fill="#ffffff" stroke="#fbbf24" strokeWidth="1.8">
        <animateMotion path="M 36 69 L 89 69 L 147 69 L 200 69" dur={isHovered ? "2s" : "3.6s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
    <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full select-none">
      {/* Header Context Bar */}
      <text x="12" y="18" fill="rgba(255,255,255,0.85)" fontSize="8" fontFamily="var(--font-mono, monospace)" fontWeight="700" letterSpacing="0.08em">
        ORACLE EBS · HIGH-AVAILABILITY CLUSTER & BATCH
      </text>

      {/* Left: PRIMARY DATABASE (RAC 01) */}
      <g transform="translate(10, 28)">
        <rect width="92" height="92" rx="6" fill="#09251c" stroke={accent.primary} strokeWidth="1.4" />
        <rect width="92" height="18" rx="6" fill="rgba(34,169,162,0.22)" />
        <text x="6" y="13" fill={accent.primary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">PRIMARY NODE (RAC)</text>

        {/* Database Cylinder Graphic */}
        <g transform="translate(14, 26)">
          <ellipse cx="14" cy="6" rx="14" ry="5" fill="#0e3d2f" stroke={accent.primary} strokeWidth="1.2" />
          <path d="M 0 6 L 0 24 A 14 5 0 0 0 28 24 L 28 6 Z" fill="#09251c" stroke={accent.primary} strokeWidth="1.2" />
          <ellipse cx="14" cy="15" rx="14" ry="4.5" fill="none" stroke="rgba(255,255,255,0.25)" strokeDasharray="3 2" />
          <ellipse cx="14" cy="24" rx="14" ry="5" fill="none" stroke={accent.primary} strokeWidth="1.2" />
        </g>

        <text x="48" y="38" fill="#ffffff" fontSize="8.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">Active RAC</text>
        <text x="48" y="50" fill="#34d399" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">WRITE MODE</text>
        <text x="6" y="78" fill="#94a3b8" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">Buffer Pool: In-Memory</text>
      </g>

      {/* Center: REPLICATION LINK & CONCURRENT MANAGER */}
      <g transform="translate(108, 34)">
        <rect width="104" height="80" rx="6" fill="#08222b" stroke="rgba(127,149,216,0.35)" strokeWidth="1.2" />
        <text x="8" y="15" fill="#7f95d8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">CONCURRENT MANAGER</text>
        <rect x="8" y="22" width="88" height="20" rx="3" fill="#04141a" stroke="rgba(127,149,216,0.25)" />
        <text x="12" y="36" fill="#ffffff" fontSize="9.5" fontFamily="var(--font-mono, monospace)" fontWeight="800">14,200 TX/s</text>
        <text x="8" y="54" fill="#cbd5e1" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="600">DataGuard Zero-Loss</text>
        {/* Bidirectional Sync Indicator */}
        <line x1="8" y1="64" x2="96" y2="64" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 2" />
      </g>

      {/* Right: STANDBY HA DATABASE (DATAGUARD) */}
      <g transform="translate(218, 28)">
        <rect width="92" height="92" rx="6" fill="#09251c" stroke={accent.secondary} strokeWidth="1.4" />
        <rect width="92" height="18" rx="6" fill="rgba(45,212,191,0.22)" />
        <text x="6" y="13" fill={accent.secondary} fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">STANDBY HA NODE</text>

        {/* Database Cylinder Graphic */}
        <g transform="translate(14, 26)">
          <ellipse cx="14" cy="6" rx="14" ry="5" fill="#0e3d2f" stroke={accent.secondary} strokeWidth="1.2" />
          <path d="M 0 6 L 0 24 A 14 5 0 0 0 28 24 L 28 6 Z" fill="#09251c" stroke={accent.secondary} strokeWidth="1.2" />
          <ellipse cx="14" cy="15" rx="14" ry="4.5" fill="none" stroke="rgba(255,255,255,0.25)" strokeDasharray="3 2" />
          <ellipse cx="14" cy="24" rx="14" ry="5" fill="none" stroke={accent.secondary} strokeWidth="1.2" />
        </g>

        <text x="48" y="38" fill="#ffffff" fontSize="8.5" fontFamily="var(--font-sans, sans-serif)" fontWeight="700">HA Mirror</text>
        <text x="48" y="50" fill="#38bdf8" fontSize="7" fontFamily="var(--font-mono, monospace)" fontWeight="700">HOT STANDBY</text>
        <text x="6" y="78" fill="#34d399" fontSize="6.5" fontFamily="var(--font-mono, monospace)" fontWeight="700">99.99% Availability ✓</text>
      </g>

      {/* Continuous Replication Packet */}
      <circle cy="72" r="4" fill="#ffffff" stroke="#34d399" strokeWidth="1.8">
        <animate attributeName="cx" values="102;162;220" dur={isHovered ? "1.4s" : "2.8s"} repeatCount="indefinite" />
      </circle>

      {/* Bottom Subtitle */}
      <text x="160" y="138" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7.5" fontFamily="var(--font-mono, monospace)" fontWeight="600">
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
