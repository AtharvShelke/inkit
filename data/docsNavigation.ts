export interface DocNavItem {
  title: string;
  href: string;
  badge?: string;
  description?: string;
}

export interface DocNavGroup {
  title: string;
  items: DocNavItem[];
}

export interface ProductDocNav {
  productId: 'chatink' | 'sapblox';
  productName: string;
  productBadge: string;
  version: string;
  baseHref: string;
  icon: string;
  groups: DocNavGroup[];
}

export const CHATINK_NAV: ProductDocNav = {
  productId: 'chatink',
  productName: 'ChatInk',
  productBadge: 'SAP Store Certified',
  version: 'v2.4 LTS',
  baseHref: '/docs/chatink',
  icon: 'Bot',
  groups: [
    {
      title: 'Getting Started',
      items: [
        {
          title: 'Product Overview',
          href: '/docs/chatink',
          description: 'Two-way conversational AI platform for SAP SuccessFactors.',
        },
        {
          title: 'Quick Start & Setup',
          href: '/docs/chatink/getting-started',
          description: 'Prerequisites, SAP BTP deployment, and SuccessFactors pairing.',
        },
      ],
    },
    {
      title: 'Core Concepts',
      items: [
        {
          title: 'System Architecture',
          href: '/docs/chatink/architecture',
          badge: 'BTP Native',
          description: 'Event mesh, OAuth 2.0 RBAC, and carrier gateway routing.',
        },
        {
          title: 'Configuration & Workflows',
          href: '/docs/chatink/configuration',
          description: 'Trigger workflows, intent routing, and fallback channels.',
        },
      ],
    },
    {
      title: 'Developer Reference',
      items: [
        {
          title: 'API & Webhooks',
          href: '/docs/chatink/api-reference',
          badge: 'REST',
          description: 'REST endpoints, webhook schemas, and cURL / TypeScript examples.',
        },
      ],
    },
  ],
};

export const SAPBLOX_NAV: ProductDocNav = {
  productId: 'sapblox',
  productName: 'SAPBlox',
  productBadge: 'BTP Extension',
  version: 'v1.8 Core',
  baseHref: '/docs/sapblox',
  icon: 'Database',
  groups: [
    {
      title: 'Getting Started',
      items: [
        {
          title: 'Product Overview',
          href: '/docs/sapblox',
          description: 'Cryptographic master data and supply chain ledger for SAP S/4HANA.',
        },
        {
          title: 'Installation & ABAP Connector',
          href: '/docs/sapblox/getting-started',
          description: 'Prerequisites, ABAP BTP wrapper setup, and ledger pairing.',
        },
      ],
    },
    {
      title: 'Core Architecture',
      items: [
        {
          title: 'Consensus & Provenance',
          href: '/docs/sapblox/architecture',
          badge: 'Immutable',
          description: 'Cryptographic consensus, state trees, and HSM key management.',
        },
        {
          title: 'Multi-ERP Governance',
          href: '/docs/sapblox/configuration',
          description: 'Disparate system sync, validation rules, and smart contract flows.',
        },
      ],
    },
    {
      title: 'Developer Reference',
      items: [
        {
          title: 'Ledger RPC & API Reference',
          href: '/docs/sapblox/api-reference',
          badge: 'RPC / REST',
          description: 'Record verification endpoints, cryptographic receipts, and schema.',
        },
      ],
    },
  ],
};

export interface SearchDocEntry {
  id: string;
  productId: 'chatink' | 'sapblox' | 'general';
  title: string;
  section: string;
  description: string;
  href: string;
  keywords: string[];
}

export const DOCS_SEARCH_INDEX: SearchDocEntry[] = [
  // Portal Overview
  {
    id: 'docs-home',
    productId: 'general',
    title: 'INKIT Product Documentation Portal',
    section: 'Documentation Hub',
    description: 'Enterprise guide for INKIT proprietary cloud solutions: ChatInk and SAPBlox.',
    href: '/docs',
    keywords: ['home', 'portal', 'sap store', 'cloud', 'btp', 'overview'],
  },
  // ChatInk
  {
    id: 'chatink-overview',
    productId: 'chatink',
    title: 'ChatInk: Product Overview',
    section: 'ChatInk · Getting Started',
    description: 'Two-way conversational AI for SAP SuccessFactors recruiting and HR self-service.',
    href: '/docs/chatink',
    keywords: ['chatink', 'conversational ai', 'successfactors', 'recruiting', 'sms', 'candidate engagement'],
  },
  {
    id: 'chatink-getting-started',
    productId: 'chatink',
    title: 'ChatInk: Quick Start & Installation',
    section: 'ChatInk · Getting Started',
    description: 'Deploy ChatInk on SAP BTP Cloud Foundry and link to SuccessFactors API credentials.',
    href: '/docs/chatink/getting-started',
    keywords: ['install', 'btp', 'setup', 'prerequisites', 'quick start', 'tenant pairing'],
  },
  {
    id: 'chatink-architecture',
    productId: 'chatink',
    title: 'ChatInk: System Architecture & Security',
    section: 'ChatInk · Core Concepts',
    description: 'Event-driven architecture, SAP BTP Event Mesh, OAuth 2.0 RBAC, and ISO 27001 isolation.',
    href: '/docs/chatink/architecture',
    keywords: ['architecture', 'event mesh', 'security', 'oauth', 'rbac', 'iso 27001', 'encryption'],
  },
  {
    id: 'chatink-configuration',
    productId: 'chatink',
    title: 'ChatInk: Configuration & Lifecycle Workflows',
    section: 'ChatInk · Core Concepts',
    description: 'Configure automated interview prompts, status-based triggers, and multi-channel fallbacks.',
    href: '/docs/chatink/configuration',
    keywords: ['configuration', 'triggers', 'workflows', 'intent parsing', 'sms', 'whatsapp', 'interviews'],
  },
  {
    id: 'chatink-api',
    productId: 'chatink',
    title: 'ChatInk: REST API & Webhook Reference',
    section: 'ChatInk · Developer Reference',
    description: 'REST endpoints for dispatching outbound messages, handling incoming candidate webhooks.',
    href: '/docs/chatink/api-reference',
    keywords: ['api', 'rest', 'webhooks', 'endpoints', 'curl', 'typescript', 'json', 'post'],
  },
  // SAPBlox
  {
    id: 'sapblox-overview',
    productId: 'sapblox',
    title: 'SAPBlox: Product Overview',
    section: 'SAPBlox · Getting Started',
    description: 'Decentralized blockchain connector and immutable master data ledger for SAP S/4HANA.',
    href: '/docs/sapblox',
    keywords: ['sapblox', 'blockchain', 'ledger', 'master data', 's/4hana', 'provenance', 'supply chain'],
  },
  {
    id: 'sapblox-getting-started',
    productId: 'sapblox',
    title: 'SAPBlox: Installation & ABAP Connector',
    section: 'SAPBlox · Getting Started',
    description: 'Import ABAP transport, establish BTP destination, and pair with distributed ledger nodes.',
    href: '/docs/sapblox/getting-started',
    keywords: ['install', 'abap', 'connector', 'transport', 'btp destination', 'pairing', 'setup'],
  },
  {
    id: 'sapblox-architecture',
    productId: 'sapblox',
    title: 'SAPBlox: Consensus & Provenance Architecture',
    section: 'SAPBlox · Core Architecture',
    description: 'Side-by-side extension model on SAP BTP, SHA-256 state tree, and HSM key signing.',
    href: '/docs/sapblox/architecture',
    keywords: ['architecture', 'consensus', 'cryptography', 'sha-256', 'hsm', 'side-by-side', 's/4hana'],
  },
  {
    id: 'sapblox-configuration',
    productId: 'sapblox',
    title: 'SAPBlox: Multi-ERP Governance & Validation Rules',
    section: 'SAPBlox · Core Architecture',
    description: 'Configure smart contract rules for vendor bank validations and cross-ERP synchronization.',
    href: '/docs/sapblox/configuration',
    keywords: ['multi-erp', 'governance', 'smart contracts', 'vendor verification', 'fraud prevention', 'rules'],
  },
  {
    id: 'sapblox-api',
    productId: 'sapblox',
    title: 'SAPBlox: Ledger RPC & REST API Reference',
    section: 'SAPBlox · Developer Reference',
    description: 'API endpoints for cryptographic record verification, transaction commitments, and receipts.',
    href: '/docs/sapblox/api-reference',
    keywords: ['api', 'rpc', 'rest', 'verification', 'receipts', 'hash', 'json', 'audit'],
  },
];
