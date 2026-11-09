export type LayerKey = 'clean-core' | 'integration' | 'ai-copilot' | 'cx-chatink';

export interface ArchitectureLayerMetric {
  label: string;
  val: string;
}

export type ArchitectureNodeType = 'core' | 'integration' | 'ai' | 'cx';

export interface ArchitectureDiagramNode {
  id: string;
  label: string;
  role: string;
  type: ArchitectureNodeType;
  x: number;
  y: number;
  r: number;
  step: number; // 0: Clean Core, 1: BTP, 2: Joule AI, 3: CX & ChatINK
  description: string;
  status?: string;
}

export interface ArchitectureDiagramConnection {
  id: string;
  from: string;
  to: string;
  step: number;
}

export interface ArchitectureStepInfo {
  id: LayerKey;
  stepIndex: number;
  number: string;
  name: string;
  subtitle: string;
  tagline: string;
  role: string;
  status: string;
  metrics: ArchitectureLayerMetric[];
  details: string;
  highlightNodeIds: string[];
}

export const ARCH_STEPS: ArchitectureStepInfo[] = [
  {
    id: 'clean-core',
    stepIndex: 0,
    number: '01',
    name: 'Clean Core ERP',
    subtitle: 'Zero-Debt In-Memory Engine',
    tagline: 'Decoupled core preserving continuous upgrades with in-memory execution',
    role: 'SAP S/4HANA Cloud (Public & Private) with zero modifications to base standard code',
    status: 'Clean Core Compliant',
    metrics: [
      { label: 'Uptime SLA', val: '99.9%' },
      { label: 'Close Velocity', val: '+45%' },
      { label: 'Upgrade Friction', val: 'Zero' },
    ],
    details: 'Decoupled standard ERP logic preserving frictionless semi-annual cloud upgrades while running instantaneous in-memory financial reconciliations on SAP S/4HANA.',
    highlightNodeIds: ['s4hana', 'hana-db', 'cloud-alm', 'signavio'],
  },
  {
    id: 'integration',
    stepIndex: 1,
    number: '02',
    name: 'BTP & Event Mesh',
    subtitle: 'Side-by-Side Extensibility',
    tagline: 'Asynchronous event streaming and cloud-native microservices',
    role: 'SAP BTP, Kyma, REST/OData APIs, ChatINK SMS & SAPBlox connectors',
    status: 'Live API Fabric',
    metrics: [
      { label: 'Event Latency', val: '<18ms' },
      { label: 'Active Connectors', val: '120+' },
      { label: 'Data Sovereignty', val: 'ISO 27001' },
    ],
    details: 'Custom business logic runs exclusively side-by-side on SAP BTP, connecting enterprise CRMs, logistics, and proprietary tools without touching standard ERP code.',
    highlightNodeIds: ['btp-kyma', 'event-mesh', 'integration-suite', 'connectivity-proxy'],
  },
  {
    id: 'ai-copilot',
    stepIndex: 2,
    number: '03',
    name: 'Joule AI',
    subtitle: 'Grounded Enterprise Intelligence',
    tagline: 'Contextual generative AI copilot embedded in business workflows',
    role: 'Embedded generative AI copilot grounded in enterprise business data models',
    status: 'Cognitive Mesh Active',
    metrics: [
      { label: 'Inquiry Speed', val: '3.5x' },
      { label: 'Ticket Resolution', val: '60%' },
      { label: 'Data Leakage', val: '0.00%' },
    ],
    details: 'Autonomous business agents execute cross-functional workflows across S/4HANA, SuccessFactors, and CX while strictly preserving enterprise privacy and data isolation.',
    highlightNodeIds: ['joule-copilot', 'ai-hub', 'semantic-data', 'agent-mesh'],
  },
  {
    id: 'cx-chatink',
    stepIndex: 3,
    number: '04',
    name: 'CX & ChatINK',
    subtitle: 'Connected Customer & Talent Journey',
    tagline: 'Front-to-back engagement and proprietary software innovation',
    role: 'Omnichannel customer engagement and 2-way talent communication',
    status: 'Omnichannel Active',
    metrics: [
      { label: 'SMS Response', val: '<60s' },
      { label: 'Ghosting Drop', val: '-45%' },
      { label: 'First-Contact Fix', val: '+35%' },
    ],
    details: 'Harmonize front-office engagement with back-office supply chains and talent pipelines. ChatINK enables 2-way SMS recruitment in SAP SuccessFactors, while Emarsys and CX deliver personalized touchpoints.',
    highlightNodeIds: ['chatink', 'emarsys', 'customer-data', 'sapblox'],
  },
];

// Backwards-compatible export
export const ARCH_LAYERS = ARCH_STEPS.slice(0, 3);

export const ARCH_DIAGRAM_NODES: ArchitectureDiagramNode[] = [
  // Step 0: Clean Core ERP
  {
    id: 's4hana',
    label: 'SAP S/4HANA',
    role: 'In-Memory Core ERP',
    type: 'core',
    x: 460,
    y: 320,
    r: 44,
    step: 0,
    status: 'Clean Core Active',
    description: 'Decoupled in-memory transactional backbone executing finance, manufacturing, and supply chain operations.',
  },
  {
    id: 'hana-db',
    label: 'HANA In-Memory DB',
    role: 'Sub-Second Ledger',
    type: 'core',
    x: 320,
    y: 430,
    r: 34,
    step: 0,
    status: '99.9% Hyperscaler SLA',
    description: 'Columnar analytical database executing real-time financial reporting with zero batch ETL overhead.',
  },
  {
    id: 'cloud-alm',
    label: 'SAP Cloud ALM',
    role: 'Lifecycle Governance',
    type: 'core',
    x: 600,
    y: 430,
    r: 34,
    step: 0,
    status: 'API Telemetry Synced',
    description: 'Continuous cloud lifecycle management, automated regression suites, and clean-core code governance.',
  },
  {
    id: 'signavio',
    label: 'SAP Signavio',
    role: 'Live Process Mining',
    type: 'ai',
    x: 460,
    y: 520,
    r: 32,
    step: 0,
    status: 'Process Mining Active',
    description: 'Automated process mining and anomaly identification pinpointing operational bottlenecks in real time.',
  },

  // Step 1: BTP & Event Mesh
  {
    id: 'btp-kyma',
    label: 'SAP BTP Kyma',
    role: 'Microservices Runtime',
    type: 'integration',
    x: 250,
    y: 220,
    r: 36,
    step: 1,
    status: 'Cloud Native Runtime',
    description: 'Side-by-side Kubernetes container runtime hosting proprietary microservices isolated from core ERP code.',
  },
  {
    id: 'event-mesh',
    label: 'Enterprise Event Mesh',
    role: 'Asynchronous Bus',
    type: 'integration',
    x: 460,
    y: 170,
    r: 38,
    step: 1,
    status: 'Sub-18ms Event Latency',
    description: 'High-throughput event broker distributing real-time business events across disparate cloud and on-prem systems.',
  },
  {
    id: 'integration-suite',
    label: 'Integration Suite',
    role: 'API Fabric & Flows',
    type: 'integration',
    x: 670,
    y: 220,
    r: 36,
    step: 1,
    status: '120+ Connectors',
    description: 'Pre-packaged enterprise integration flows, REST/OData APIs, and hybrid multi-cloud orchestration.',
  },
  {
    id: 'connectivity-proxy',
    label: 'Connectivity Proxy',
    role: 'Mutual-TLS Tunnel',
    type: 'integration',
    x: 460,
    y: 65,
    r: 28,
    step: 1,
    status: 'ISO 27001 Certified',
    description: 'Hardware-encrypted reverse tunnel linking hyperscaler cloud workloads securely to on-premise infrastructure.',
  },

  // Step 2: Joule AI
  {
    id: 'joule-copilot',
    label: 'SAP Joule Copilot',
    role: 'Generative AI Assistant',
    type: 'ai',
    x: 680,
    y: 110,
    r: 40,
    step: 2,
    status: 'Cognitive Engine Ready',
    description: 'Natural language generative AI assistant grounded directly in your private enterprise business context.',
  },
  {
    id: 'ai-hub',
    label: 'Generative AI Hub',
    role: 'Model Governance',
    type: 'ai',
    x: 810,
    y: 240,
    r: 34,
    step: 2,
    status: 'Zero Data Leakage',
    description: 'Enterprise LLM routing gateway enforcing strict privacy filters, content moderation, and audit compliance.',
  },
  {
    id: 'semantic-data',
    label: 'Harmonized Data Graph',
    role: 'Semantic Context',
    type: 'ai',
    x: 560,
    y: 260,
    r: 32,
    step: 2,
    status: 'Enterprise Data Mesh',
    description: 'Harmonized data layer unifying business semantics across ERP, HR, procurement, and customer entities.',
  },
  {
    id: 'agent-mesh',
    label: 'Autonomous Agent Mesh',
    role: 'Action Dispatcher',
    type: 'ai',
    x: 780,
    y: 390,
    r: 32,
    step: 2,
    status: '60% Task Automation',
    description: 'Multi-agent orchestration automating approval cascades and cross-functional enterprise workflows.',
  },

  // Step 3: CX & ChatINK
  {
    id: 'chatink',
    label: 'ChatINK Engine',
    role: '2-Way SMS Gateway',
    type: 'cx',
    x: 130,
    y: 130,
    r: 40,
    step: 3,
    status: 'Sub-60s Candidate Response',
    description: 'SAP Store certified messaging extension connecting candidates to SuccessFactors with 2-way SMS and WhatsApp.',
  },
  {
    id: 'emarsys',
    label: 'SAP Emarsys CX',
    role: 'Customer Personalization',
    type: 'cx',
    x: 110,
    y: 280,
    r: 34,
    step: 3,
    status: '1-to-1 Omnichannel',
    description: 'AI-driven omnichannel journey automation delivering hyper-personalized marketing and service touchpoints.',
  },
  {
    id: 'customer-data',
    label: 'Customer Data Cloud',
    role: 'CIAM & Consent',
    type: 'cx',
    x: 200,
    y: 370,
    r: 32,
    step: 3,
    status: 'Unified Customer 360',
    description: 'Centralized consent management and customer profile unification linking front-office touchpoints to ERP records.',
  },
  {
    id: 'sapblox',
    label: 'SAPBlox Connector',
    role: 'Cryptographic Ledger',
    type: 'cx',
    x: 130,
    y: 470,
    r: 30,
    step: 3,
    status: 'Tamper-Proof Audit',
    description: 'Enterprise blockchain connector providing immutable audit verification and supply-chain provenance on SAP BTP.',
  },
];

export const ARCH_DIAGRAM_CONNECTIONS: ArchitectureDiagramConnection[] = [
  // Step 0 Core Connections
  { id: 'c-s4-hana', from: 's4hana', to: 'hana-db', step: 0 },
  { id: 'c-s4-alm', from: 's4hana', to: 'cloud-alm', step: 0 },
  { id: 'c-s4-sig', from: 's4hana', to: 'signavio', step: 0 },
  { id: 'c-hana-sig', from: 'hana-db', to: 'signavio', step: 0 },
  { id: 'c-alm-sig', from: 'cloud-alm', to: 'signavio', step: 0 },

  // Step 1 BTP Connections
  { id: 'c-s4-event', from: 's4hana', to: 'event-mesh', step: 1 },
  { id: 'c-kyma-event', from: 'btp-kyma', to: 'event-mesh', step: 1 },
  { id: 'c-event-integ', from: 'event-mesh', to: 'integration-suite', step: 1 },
  { id: 'c-event-proxy', from: 'event-mesh', to: 'connectivity-proxy', step: 1 },
  { id: 'c-kyma-s4', from: 'btp-kyma', to: 's4hana', step: 1 },
  { id: 'c-integ-s4', from: 'integration-suite', to: 's4hana', step: 1 },

  // Step 2 Joule AI Connections
  { id: 'c-joule-event', from: 'joule-copilot', to: 'event-mesh', step: 2 },
  { id: 'c-joule-hub', from: 'joule-copilot', to: 'ai-hub', step: 2 },
  { id: 'c-joule-sem', from: 'joule-copilot', to: 'semantic-data', step: 2 },
  { id: 'c-sem-s4', from: 'semantic-data', to: 's4hana', step: 2 },
  { id: 'c-hub-agent', from: 'ai-hub', to: 'agent-mesh', step: 2 },
  { id: 'c-agent-alm', from: 'agent-mesh', to: 'cloud-alm', step: 2 },

  // Step 3 CX & ChatINK Connections
  { id: 'c-chat-event', from: 'chatink', to: 'event-mesh', step: 3 },
  { id: 'c-chat-kyma', from: 'chatink', to: 'btp-kyma', step: 3 },
  { id: 'c-emar-cust', from: 'emarsys', to: 'customer-data', step: 3 },
  { id: 'c-cust-s4', from: 'customer-data', to: 's4hana', step: 3 },
  { id: 'c-blox-s4', from: 'sapblox', to: 's4hana', step: 3 },
  { id: 'c-blox-hana', from: 'sapblox', to: 'hana-db', step: 3 },
];
