import { CONTENT_SOURCES, CONTENT_VERIFICATION_DATE } from './content-sources';

export interface ProductStageLayer {
  id: string;
  title: string;
  systemName: string;
  summary: string;
  controls: string[];
  sourceUrl: string;
  verifiedAt: string;
}

export interface ProductWalkthroughStep {
  layerId: string;
  layerLabel: string;
  description: string;
}

export interface ProductSampleTask {
  id: string;
  label: string;
  promptSummary: string;
  steps: ProductWalkthroughStep[];
  interfaceResultTitle: string;
  interfaceResultLines: string[];
  sourceUrl: string;
  verifiedAt: string;
}

export interface ProductDeploymentOption {
  id: string;
  label: string;
  integrationLayer: string;
  targetSystem: string;
  ledgerOrPlatform: string;
  notes: string;
  sourceUrl: string;
  verifiedAt: string;
}

export interface ProductStageConfig {
  productId: string;
  layers: ProductStageLayer[];
  tasks: ProductSampleTask[];
  deploymentOptions: ProductDeploymentOption[];
  supportsDeploymentToggle: boolean;
}

export const productStageData: Record<string, ProductStageConfig> = {
  sapblox: {
    productId: 'sapblox',
    layers: [
      {
        id: 'erp-gate',
        title: 'Master Record Transparency',
        systemName: 'SAP S/4HANA and ECC 6.0',
        summary:
          'Validate customer, vendor, asset, and material master records against external verified registries during enterprise onboarding.',
        controls: [
          'Vendor legitimacy and certification verification on blockchain',
          'Asset provenance tracking across transfer of ownership',
          'Automated fraud prevention during vendor bank account modifications',
          'Discrepancy detection across distributed subsidiaries',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
      {
        id: 'supply-ledger',
        title: 'Manufacturing and Supply Chain Traceability',
        systemName: 'Multi-Tier Ledger Consensus',
        summary:
          'Track component serial numbers, batch lot numbers, and quality control certifications through multi-tier supply networks.',
        controls: [
          'Immutable ledger logging of inspection certificates and test results',
          'End-to-end component traceability from raw ingot to finished assembly',
          'Smart contract execution upon milestone physical deliveries',
          'Instant recall scoping in minutes rather than weeks',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
      {
        id: 'btp-connector',
        title: 'Plug and Play SAP BTP Connector',
        systemName: 'SAP BTP Integration Suite',
        summary:
          'Seamless integration with existing SAP S/4HANA, ECC, or Ariba landscapes with flexible time-and-materials or SaaS support.',
        controls: [
          'Pre-built ABAP and BTP integration wrappers',
          'Custom validation rule engine sitting atop standard SAP validations',
          'Intuitive business executive dashboard for ledger inspection',
          'Automated cryptographic key management and secure signing',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
    ],
    tasks: [
      {
        id: 'vendor-bank-change',
        label: 'Verify vendor bank account modification',
        promptSummary: 'Master record bank detail change initiated in SAP S/4HANA',
        steps: [
          {
            layerId: 'erp-gate',
            layerLabel: 'SAP S/4HANA',
            description:
              'A vendor bank detail change event is initiated in SAP S/4HANA before final persistence.',
          },
          {
            layerId: 'btp-connector',
            layerLabel: 'SAPBlox BTP Service',
            description:
              'The SAPBlox BTP service captures the transaction, generates a SHA-256 cryptographic hash, and signs via HSM.',
          },
          {
            layerId: 'supply-ledger',
            layerLabel: 'Consensus Ledger',
            description:
              'Verified smart contract rules evaluate vendor authenticity and commit the receipt to the immutable ledger.',
          },
        ],
        interfaceResultTitle: 'SAP S/4HANA Record Status: Authorized',
        interfaceResultLines: [
          'Verification token returned to SAP S/4HANA master record',
          'Cryptographic proof committed to immutable ledger',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
      {
        id: 'batch-traceability',
        label: 'Log component batch and inspection certificate',
        promptSummary: 'Quality control certification recorded for multi-tier assembly',
        steps: [
          {
            layerId: 'supply-ledger',
            layerLabel: 'Supply Network',
            description:
              'Component serial numbers, batch lot numbers, and inspection certificates enter the verification flow.',
          },
          {
            layerId: 'btp-connector',
            layerLabel: 'SAPBlox BTP Service',
            description:
              'Pre-built BTP integration wrappers validate the batch payload against custom SAP rules.',
          },
          {
            layerId: 'erp-gate',
            layerLabel: 'SAP S/4HANA',
            description:
              'Provenance and recall scoping records are synchronized across ERP master data without custom infrastructure.',
          },
        ],
        interfaceResultTitle: 'Component Provenance Committed',
        interfaceResultLines: [
          'Batch lot and inspection certificate linked to assembly record',
          'Multi-tier recall scope indexed across subsidiaries',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
    ],
    deploymentOptions: [
      {
        id: 's4hana-cloud',
        label: 'SAP S/4HANA Cloud',
        integrationLayer: 'SAP BTP Integration Suite & Side-by-Side Extension',
        targetSystem: 'SAP S/4HANA Cloud',
        ledgerOrPlatform: 'Hyperledger Fabric, Enterprise Ethereum, or Corda',
        notes: 'Side-by-side BTP extension with zero capital infrastructure investment.',
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
      {
        id: 's4hana-onprem',
        label: 'SAP S/4HANA On-Premise',
        integrationLayer: 'SAP BTP Integration Suite & Pre-built ABAP Wrappers',
        targetSystem: 'SAP S/4HANA On-Premise',
        ledgerOrPlatform: 'Hyperledger Fabric, Enterprise Ethereum, or Corda',
        notes: 'Connects on-premise S/4HANA master data events to enterprise consensus networks.',
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
      {
        id: 'sap-ecc-6',
        label: 'SAP ECC 6.0',
        integrationLayer: 'SAP BTP Integration Suite & Validation Rule Engine',
        targetSystem: 'SAP ECC 6.0',
        ledgerOrPlatform: 'Hyperledger Fabric, Enterprise Ethereum, or Corda',
        notes: 'Extends existing ECC 6.0 and Ariba landscapes with cryptographic master record verification.',
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
    ],
    supportsDeploymentToggle: true,
  },
  chatink: {
    productId: 'chatink',
    layers: [
      {
        id: 'messaging-channel',
        title: 'Instant Two-Way Messaging',
        systemName: 'Candidate SMS and Chat',
        summary:
          'Direct SMS and chat conversations between recruiters and candidates without leaving the SAP SuccessFactors workspace.',
        controls: [
          'Direct bi-directional SMS from candidate profiles',
          'Automated interview confirmation and calendar sync',
          'Automated reminder triggers 24h and 1h prior to interviews',
          'Candidate chat history logged automatically in candidate profile',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
      {
        id: 'btp-architecture',
        title: 'BTP Native Architecture',
        systemName: 'SAP BTP Cloud Foundry & Kyma',
        summary:
          'Engineered as a cloud-native extension on SAP BTP with zero on-premise footprint.',
        controls: [
          'RESTful bi-directional API endpoints',
          'OAuth 2.0 enterprise authentication and audit logging',
          'Role-based masking of candidate personal phone numbers',
          'Global telecom carrier gateway routing across 180+ countries',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
      {
        id: 'lifecycle-workflows',
        title: 'Automated Lifecycle Workflows',
        systemName: 'SAP SuccessFactors RCM & Onboarding 2.0',
        summary:
          'Trigger contextual conversational messages at every recruitment stage, from applicant screening to digital offer letter signature.',
        controls: [
          'Status-driven trigger workflows from Shortlisted to Interview',
          'Multi-channel fallbacks across SMS, WhatsApp, and Email',
          'Pre-boarding document checklist reminders',
          'Candidate satisfaction survey collection upon completion',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
    ],
    tasks: [
      {
        id: 'interview-confirm',
        label: 'Confirm candidate interview via SMS',
        promptSummary: 'Candidate shortlisted in SAP SuccessFactors Recruiting Management',
        steps: [
          {
            layerId: 'lifecycle-workflows',
            layerLabel: 'SuccessFactors RCM',
            description:
              'Candidate applies or moves to Shortlisted, firing a webhook event to the SAP BTP event mesh.',
          },
          {
            layerId: 'btp-architecture',
            layerLabel: 'ChatInk on SAP BTP',
            description:
              'The ChatInk orchestration engine formats a personalized prompt and routes it through Tier 1 SMS gateways.',
          },
          {
            layerId: 'messaging-channel',
            layerLabel: 'Candidate SMS',
            description:
              'The candidate replies via standard SMS with zero app download required, and SuccessFactors updates automatically.',
          },
        ],
        interfaceResultTitle: 'Interview Confirmed in SuccessFactors',
        interfaceResultLines: [
          'Candidate reply parsed and status updated in RCM',
          'Full chat transcript logged in candidate profile',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
      {
        id: 'preboarding-reminders',
        label: 'Send pre-boarding document checklist',
        promptSummary: 'Offer accepted in SAP SuccessFactors Onboarding 2.0',
        steps: [
          {
            layerId: 'lifecycle-workflows',
            layerLabel: 'Onboarding 2.0',
            description:
              'Status-driven trigger initiates pre-boarding document checklist reminders.',
          },
          {
            layerId: 'btp-architecture',
            layerLabel: 'ChatInk on SAP BTP',
            description:
              'OAuth 2.0 and role-based masking protect personal phone numbers while routing across multi-channel fallbacks.',
          },
          {
            layerId: 'messaging-channel',
            layerLabel: 'Candidate Channel',
            description:
              'Candidate receives reminder via SMS, WhatsApp, or Email and completes pre-boarding confirmation.',
          },
        ],
        interfaceResultTitle: 'Onboarding Checklist Acknowledged',
        interfaceResultLines: [
          'Completion status recorded in SAP SuccessFactors Onboarding 2.0',
          'Audit trail retained under ISO/IEC 27001:2022 controls',
        ],
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
    ],
    deploymentOptions: [
      {
        id: 'btp-successfactors',
        label: 'SAP BTP Cloud Foundry & Kyma',
        integrationLayer: 'SAP BTP Cloud Foundry & Kyma',
        targetSystem: 'SAP SuccessFactors Recruiting Management (RCM), Onboarding 2.0',
        ledgerOrPlatform: 'Tier 1 Global SMS aggregators across 180+ countries',
        notes: 'Available on the official SAP Store with ISO/IEC 27001:2022 and SOC 2 Type II compliance.',
        sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
        verifiedAt: CONTENT_VERIFICATION_DATE,
      },
    ],
    supportsDeploymentToggle: false,
  },
};

export function getProductStageById(id: string): ProductStageConfig | undefined {
  return productStageData[id];
}
