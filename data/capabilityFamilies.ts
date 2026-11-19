export interface CapabilityService {
  name: string;
  description: string;
  href: string;
}

export interface CapabilityFamily {
  id: string;
  name: string;
  color: string;
  glowColor: string;
  emissiveColor: string;
  orbitRadius: number;
  orbitInclinationDeg: number;
  orbitPeriodSec: number;
  services: CapabilityService[];
}

export const CAPABILITY_FAMILIES: CapabilityFamily[] = [
  {
    id: 'customer-experience',
    name: 'Customer Experience',
    color: '#2F7BFF',
    glowColor: 'rgba(47, 123, 255, 0.4)',
    emissiveColor: '#1A5CD6',
    orbitRadius: 2.35,
    orbitInclinationDeg: 28,
    orbitPeriodSec: 42,
    services: [
      {
        name: 'SAP Commerce Cloud',
        description: 'One stop simplified eCommerce solution',
        href: '/services/sap-commerce-cloud',
      },
      {
        name: 'SAP Sales Cloud',
        description: 'Modern sales automation for connected customer experiences',
        href: '/services/sap-sales-service-cloud',
      },
      {
        name: 'SAP Service Cloud',
        description: 'Deliver responsive service experiences across every channel',
        href: '/services/sap-sales-service-cloud',
      },
      {
        name: 'SAP CPQ',
        description: 'Simplify complex quoting, pricing, approvals, and proposals',
        href: '/services/sap-cpq',
      },
      {
        name: 'SAP Customer Engagement Platform',
        description: 'Unify customer interactions across sales, service, and experience',
        href: '/services/sap-customer-engagement',
      },
      {
        name: 'SAP Customer Data Platform',
        description: 'Connect customer data for trusted, personalised engagement',
        href: '/services/customer-data-platform',
      },
      {
        name: 'SAP Order Management Services',
        description: 'Streamline order capture, orchestration, fulfilment, and service',
        href: '/services/order-management-service',
      },
      {
        name: 'SAP Enterprise Service Management',
        description: 'Extend service management practices across the enterprise',
        href: '/services/sap-esm',
      },
      {
        name: 'SAP Field Service Management',
        description: 'Simplify field work processes and service revenue',
        href: '/services/sap-fsm',
      },
    ],
  },
  {
    id: 'core-erp-platform',
    name: 'Core ERP & Platform',
    color: '#5ED8FF',
    glowColor: 'rgba(94, 216, 255, 0.4)',
    emissiveColor: '#30B4E0',
    orbitRadius: 2.75,
    orbitInclinationDeg: 38,
    orbitPeriodSec: 54,
    services: [
      {
        name: 'SAP S/4HANA Cloud Public/Private',
        description: 'Resource planning, integration, implementation, and migration',
        href: '/services/sap-s-4-hana',
      },
      {
        name: 'SAP ECC',
        description: 'Optimise SAP ECC while planning a path to S/4HANA',
        href: '/services/sap-ecc',
      },
      {
        name: 'SAP BTP',
        description: 'Build, integrate, and automate with SAP’s innovation platform',
        href: '/services/sap-btp-service',
      },
      {
        name: 'SAP Cloud ALM',
        description: 'Application lifecycle management for SAP implementations',
        href: '/services/sap-cloud-alm-service',
      },
      {
        name: 'SAP Signavio',
        description: 'Process intelligence for transformation and improvement',
        href: '/services/sap-signavio',
      },
      {
        name: 'Oracle E-Business Suite',
        description: 'Deliver business faster, better, and to high standards',
        href: '/services/oracle-services',
      },
    ],
  },
  {
    id: 'people-workforce',
    name: 'People & Workforce',
    color: '#9B6BFF',
    glowColor: 'rgba(155, 107, 255, 0.4)',
    emissiveColor: '#7845E0',
    orbitRadius: 3.05,
    orbitInclinationDeg: -30,
    orbitPeriodSec: 62,
    services: [
      {
        name: 'SAP SuccessFactors HCM',
        description: 'Cloud human capital management for modern workforces',
        href: '/services/successfactors',
      },
      {
        name: 'Oracle PeopleSoft HCM & Campus',
        description: 'Dedicated PeopleSoft Centre of Excellence services',
        href: '/services/peoplesoft',
      },
      {
        name: 'HR Imprint',
        description: 'Ink-built SAP qualified packaged solution for HR transformation',
        href: '/services/sap-hr-imprint',
      },
      {
        name: 'SAP Fieldglass',
        description: 'Manage external workforce and services procurement',
        href: '/services/sap-fieldglass',
      },
    ],
  },
  {
    id: 'data-ai-supply-chain',
    name: 'Data, AI & Supply Chain',
    color: '#FFB547',
    glowColor: 'rgba(255, 181, 71, 0.4)',
    emissiveColor: '#E69524',
    orbitRadius: 3.4,
    orbitInclinationDeg: 24,
    orbitPeriodSec: 68,
    services: [
      {
        name: 'SAP Joule',
        description: 'Enterprise AI copilot embedded across SAP solutions',
        href: '/services/sap-joule-service',
      },
      {
        name: 'SAP Business AI for CX',
        description: 'Use SAP AI to improve customer experience workflows',
        href: '/services/sap-business-ai-cx',
      },
      {
        name: 'SAP Business Data Cloud',
        description: 'Unify SAP and third-party data for trusted analytics',
        href: '/services/sap-bdc',
      },
      {
        name: 'SAP Analytics Cloud',
        description: 'Plan, analyse, and act with connected enterprise insights',
        href: '/services/sap-analytics-cloud',
      },
      {
        name: 'SAP Ariba',
        description: 'Improve sourcing, procurement, and supplier collaboration',
        href: '/services/sap-ariba-service',
      },
      {
        name: 'SAP Integrated Business Planning',
        description: 'Connect supply chain planning across demand and supply',
        href: '/services/sap-ibp',
      },
    ],
  },
];
