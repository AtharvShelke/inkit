// Verified Enterprise Partnerships, Accreditations, and Certifications
// Sourced from official registry entries, partner finder profiles, and verified credentials.

export interface PartnerCredential {
  id: string;
  category: 'partner' | 'certification' | 'award' | 'program';
  title: string;
  shortLabel: string;
  description: string;
  logoSrc: string;
  officialUrl?: string;
  verifiedStatus: string;
}

export const VERIFIED_CREDENTIALS: PartnerCredential[] = [
  {
    id: 'sap-gold',
    category: 'partner',
    title: 'SAP Gold Partner',
    shortLabel: 'SAP Gold',
    description: 'Certified SAP Gold Partner delivering S/4HANA Cloud migrations, SAP Joule AI, BTP extension architecture, and unified CX.',
    logoSrc: '/brand/sap-gold-logo.png',
    officialUrl: 'https://partnerfinder.sap.com/profile/0001722919',
    verifiedStatus: 'Verified SAP PartnerFinder ID: 0001722919',
  },
  {
    id: 'sap-award-2025',
    category: 'award',
    title: 'SAP Partner Maturity Index Award 2025',
    shortLabel: 'Maturity Award 2025',
    description: 'Recognized for organizational delivery maturity, clean-core compliance, and consulting excellence across cloud customer ecosystems.',
    logoSrc: '/brand/sap-gold-logo.png',
    officialUrl: 'https://partnerfinder.sap.com/profile/0001722919',
    verifiedStatus: 'Annual Partner Maturity Index Winner',
  },
  {
    id: 'oracle-partner',
    category: 'partner',
    title: 'Oracle Partner CoE',
    shortLabel: 'Oracle Partner',
    description: 'Center of Excellence specializing in PeopleSoft HCM, Campus Solutions, Single Touch Payroll (STP Phase 2), and continuous delivery.',
    logoSrc: '/brand/oracle-partner-logo.png',
    verifiedStatus: 'Enterprise Consulting CoE',
  },
  {
    id: 'iso-27001',
    category: 'certification',
    title: 'ISO/IEC 27001 Certified',
    shortLabel: 'ISO 27001',
    description: 'Independently audited and certified Information Security Management System (ISMS) safeguarding enterprise client data, infrastructure, and delivery.',
    logoSrc: '/brand/iso-27001-badge.svg',
    officialUrl: 'https://www.sustainablecertification.com.au/index.php/iso-27001-information-security-management/',
    verifiedStatus: 'Accredited Sustainable Certification ISMS',
  },
];
