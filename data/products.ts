import { CONTENT_SOURCES, CONTENT_VERIFICATION_DATE } from './content-sources';

export interface ProductItem {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  headline: string;
  summary: string;
  description: string;
  heroMetrics: { value: string; label: string }[];
  keyPillars: {
    title: string;
    description: string;
    icon: string;
    points: string[];
  }[];
  technicalSpecs: { label: string; value: string }[];
  architecturePoints: string[];
  sapStoreCertified: boolean;
  storeUrl?: string;
  sourceUrl: string;
  verifiedAt: string;
}

export const productsData: ProductItem[] = [
  {
    id: 'chatink',
    name: 'ChatInk',
    badge: 'SAP Store app',
    tagline: 'Conversational AI for SAP SuccessFactors',
    headline: 'Two-way conversational AI for SAP SuccessFactors',
    summary: 'INK IT Solutions lists ChatInk as a two-way conversational AI app for SAP SuccessFactors.',
    description: 'SAP’s partner profile lists ChatInk as a two-way conversational AI app for SAP SuccessFactors.',
    heroMetrics: [
      { value: '1 in 3', label: 'Candidates Respond Within 60 Seconds' },
      { value: '45%', label: 'Reduction in Interview No-Shows' },
      { value: '3.8x', label: 'Faster Time-to-Hire Velocity' },
      { value: '100%', label: 'Bi-Directional SuccessFactors Sync' },
    ],
    keyPillars: [
      {
        title: 'Instant Two-Way Messaging',
        description: 'Direct SMS and chat conversations between recruiters and candidates without leaving the SAP SuccessFactors workspace.',
        icon: 'MessageSquare',
        points: [
          'Direct bi-directional SMS from candidate profiles',
          'Automated interview confirmation and calendar sync',
          'Automated reminder triggers 24h and 1h prior to interviews',
          'Candidate chat history logged automatically in candidate profile',
        ],
      },
      {
        title: 'BTP Native Architecture',
        description: 'Engineered as a cloud-native extension on SAP BTP, strictly following SAP Clean Core principles with zero on-premise footprint.',
        icon: 'Cpu',
        points: [
          'RESTful bi-directional API endpoints',
          'OAuth 2.0 enterprise authentication & audit logging',
          'Role-based masking of candidate personal phone numbers',
          'Global telecom carrier gateway routing with 99.99% delivery',
        ],
      },
      {
        title: 'Automated Lifecycle Workflows',
        description: 'Trigger contextual conversational messages at every recruitment stage, from applicant screening to digital offer letter signature.',
        icon: 'Workflow',
        points: [
          'Status-driven trigger workflows (e.g., Shortlisted -> Interview)',
          'Multi-channel fallbacks (SMS to WhatsApp to Email)',
          'Pre-boarding document checklist reminders',
          'Candidate satisfaction survey collection upon completion',
        ],
      },
    ],
    technicalSpecs: [
      { label: 'Integration Layer', value: 'SAP BTP Cloud Foundry & Kyma' },
      { label: 'Compatible Platforms', value: 'SAP SuccessFactors Recruiting Management (RCM), Onboarding 2.0' },
      { label: 'Security Certification', value: 'ISO/IEC 27001:2022 Certified, SOC 2 Type II Compliant' },
      { label: 'Global Availability', value: 'Available on official SAP Store' },
      { label: 'Carrier Routing', value: 'Tier 1 Global SMS aggregators across 180+ countries' },
      { label: 'Latency', value: '< 2.4 seconds average message delivery' },
    ],
    architecturePoints: [
      'Candidate applies via SAP Career Portal or job board',
      'SuccessFactors webhook fires real-time event to SAP BTP event mesh',
      'ChatINK orchestration engine formats personalized conversational prompt',
      'Carrier gateway delivers SMS directly to candidate phone',
      'Candidate replies via standard SMS with zero app download required',
      'ChatINK ingests reply, parses intent, and updates candidate status in SuccessFactors',
    ],
    sapStoreCertified: true,
    sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
    verifiedAt: CONTENT_VERIFICATION_DATE,
  },
  {
    id: 'sapblox',
    name: 'SAPBlox',
    badge: 'Enterprise Blockchain Connector',
    tagline: 'Single Version of Truth Across Decentralized Systems',
    headline: 'Blockchain-Powered Master Data & Supply Chain Provenance for SAP',
    summary: 'SAPBlox connects SAP BTP to distributed blockchain networks, creating tamper-proof master records, vendor authenticity, and manufacturing transparency.',
    description: 'SAPBlox provides a plug-and-play connector between SAP S/4HANA, SAP BTP, and enterprise blockchain ledgers (Hyperledger, Ethereum Enterprise), providing an immutable single source of truth without requiring massive custom infrastructure investment.',
    heroMetrics: [
      { value: 'Zero', label: 'Capital Infrastructure Investment Required' },
      { value: '100%', label: 'Immutable Audit Trail Verification' },
      { value: '4 Weeks', label: 'Standard Implementation Turnaround' },
      { value: 'Multi-ERP', label: 'Disparate System Synchronization' },
    ],
    keyPillars: [
      {
        title: 'Master Record Transparency',
        description: 'Validate customer, vendor, asset, and material master records against external verified registries during enterprise onboarding.',
        icon: 'ShieldCheck',
        points: [
          'Vendor legitimacy and certification verification on blockchain',
          'Asset provenance tracking across transfer of ownership',
          'Automated fraud prevention during vendor bank account modifications',
          'Real-time discrepancy detection across distributed subsidiaries',
        ],
      },
      {
        title: 'Manufacturing & Supply Chain Traceability',
        description: 'Track component serial numbers, batch lot numbers, and quality control certifications through multi-tier supply networks.',
        icon: 'Layers',
        points: [
          'Immutable ledger logging of inspection certificates and test results',
          'End-to-end component traceability from raw ingot to finished assembly',
          'Smart contract execution upon milestone physical deliveries',
          'Instant recall scoping in minutes rather than weeks',
        ],
      },
      {
        title: 'Plug & Play SAP BTP Connector',
        description: 'Seamless integration with existing SAP S/4HANA, ECC, or Ariba landscapes with flexible time-and-materials or SaaS support.',
        icon: 'Zap',
        points: [
          'Pre-built ABAP and BTP integration wrappers',
          'Custom validation rule engine sitting atop standard SAP validations',
          'Intuitive business executive dashboard for ledger inspection',
          'Automated cryptographic key management and secure signing',
        ],
      },
    ],
    technicalSpecs: [
      { label: 'Integration Layer', value: 'SAP BTP Integration Suite & Side-by-Side Extension' },
      { label: 'Supported Ledgers', value: 'Hyperledger Fabric, Enterprise Ethereum, Corda' },
      { label: 'ERP Compatibility', value: 'SAP S/4HANA Cloud, SAP S/4HANA On-Premise, SAP ECC 6.0' },
      { label: 'Security', value: 'SHA-256 cryptographic hashing with hardware security module (HSM) signing' },
      { label: 'Throughput', value: '1,500+ validated master record events per second' },
    ],
    architecturePoints: [
      'Master record change event initiated in SAP S/4HANA (e.g. Vendor Bank Details)',
      'SAPBlox BTP service captures transaction before final persistence',
      'Connector generates cryptographic hash and queries consensus network',
      'Verified smart contract rules evaluate authenticity criteria',
      'Transaction receipt and cryptographic proof committed to immutable ledger',
      'SAP S/4HANA receives verification token and updates record status to Authorized',
    ],
    sapStoreCertified: false,
    sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
    verifiedAt: CONTENT_VERIFICATION_DATE,
  },
];

export function getProductById(id: string): ProductItem | undefined {
  return productsData.find((product) => product.id === id);
}
