// Verified Enterprise Accreditations & Partnerships Data Layer
// Sourced from live registry profiles, official certifications, and https://inkitsolutions.com.au/about-us

export interface AccreditationItem {
  id: string;
  title: string;
  badgeSrc: string;
  badgeAlt: string;
  badgeWidth: number;
  badgeHeight: number;
  factLine: string;
  sourceUrl: string;
  destinationUrl: string;
  destinationLabel: string;
}

export interface VendorStatusItem {
  text: string;
  sourceUrl: string;
  linkUrl: string;
  linkLabel: string;
}

export const ACCREDITATIONS: AccreditationItem[] = [
  {
    id: 'sap-gold-partner',
    title: 'SAP Gold Partner',
    badgeSrc: '/brand/sap-gold-logo.png',
    badgeAlt: 'SAP Gold Partner badge',
    badgeWidth: 102,
    badgeHeight: 60,
    factLine: 'SAP Gold Partner since 2021',
    sourceUrl: 'https://inkitsolutions.com.au/about-us',
    destinationUrl: 'https://partnerfinder.sap.com/profile/0001722919',
    destinationLabel: 'View SAP Partner profile',
  },
  {
    id: 'sap-maturity-award',
    title: 'SAP Partner Award',
    badgeSrc: '/brand/sap-logo.svg',
    badgeAlt: 'SAP Logo',
    badgeWidth: 103,
    badgeHeight: 51,
    factLine: 'Winner 2025',
    sourceUrl: 'https://inkitsolutions.com.au/about-us',
    destinationUrl: 'https://partnerfinder.sap.com/profile/0001722919',
    destinationLabel: 'View SAP Partner profile',
  },
  {
    id: 'oracle-partner',
    title: 'Oracle Partner',
    badgeSrc: '/brand/oracle-partner-logo.png',
    badgeAlt: 'Oracle Partner Services badge',
    badgeWidth: 114,
    badgeHeight: 42,
    factLine: 'Oracle Partner since 2020',
    sourceUrl: 'https://inkitsolutions.com.au/about-us',
    destinationUrl: 'https://inkitsolutions.com.au/services/peoplesoft',
    destinationLabel: 'View Oracle CoE services',
  },
  {
    id: 'iso-27001',
    title: 'ISO 27001',
    badgeSrc: '/brand/iso-27001-badge.svg',
    badgeAlt: 'ISO 27001 Certified ISMS badge',
    badgeWidth: 120,
    badgeHeight: 40,
    factLine: 'Certified ISMS',
    sourceUrl: 'https://inkitsolutions.com.au/about-us',
    destinationUrl: 'https://www.sustainablecertification.com.au/index.php/iso-27001-information-security-management/',
    destinationLabel: 'View Sustainable Certification registry',
  },
];

export const VENDOR_STATUS_NOTE: VendorStatusItem = {
  text: 'SAP PCoE Partner & SAP Direct Vendor Status (achieved 2023)',
  sourceUrl: 'https://inkitsolutions.com.au/about-us',
  linkUrl: '/our-story',
  linkLabel: 'Read in our story',
};
