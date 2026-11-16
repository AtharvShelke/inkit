import { CONTENT_SOURCES, CONTENT_VERIFICATION_DATE } from './content-sources';

export interface OfficeLocation {
  id: string;
  name: string;
  type: 'headquarters' | 'regional' | 'nearshore' | 'offshore';
  typeLabel: string;
  address: string;
  city: string;
  country: string;
  phone?: string;
  email: string;
  coordinates: { lat: number; lng: number };
  focus: string[];
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
  tag: string;
}

export const companyContentMetadata = {
  verifiedAt: CONTENT_VERIFICATION_DATE,
  sources: [CONTENT_SOURCES.homepage, CONTENT_SOURCES.companyStory, CONTENT_SOURCES.sapPartnerProfile],
};

export const companyMilestones: MilestoneItem[] = [
  {
    year: '2014',
    title: 'Founded in Melbourne, Australia',
    description: 'INK IT Solutions was founded in Melbourne, Australia.',
    tag: 'Company history'
  },
  {
    year: '2015',
    title: 'India delivery centre',
    description: 'The company story records the establishment of its first Global Delivery Centre in India.',
    tag: 'Company history'
  },
  {
    year: '2016',
    title: 'UAE operations',
    description: 'The company story records the expansion of operations into the United Arab Emirates.',
    tag: 'Company history'
  },
  {
    year: '2021',
    title: 'SAP Gold Partner',
    description: 'INK IT Solutions’ company story records its SAP Gold Partner milestone in 2021.',
    tag: 'SAP partnership'
  },
  {
    year: '2025',
    title: 'Partner Maturity Index Award',
    description: 'INK IT Solutions’ company story records receiving the Partner Maturity Index Award in 2025.',
    tag: 'Recognition'
  }
];

export const globalOffices: OfficeLocation[] = [
  {
    id: 'melbourne-hq',
    name: 'Australia — Melbourne Headquarters',
    type: 'headquarters',
    typeLabel: 'Global Headquarters',
    address: 'Suite 119, 370 St Kilda Road',
    city: 'Melbourne, VIC 3004',
    country: 'Australia',
    phone: '+61 423 29 7917',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: -37.8304, lng: 144.9754 },
    focus: ['Executive Leadership', 'Enterprise Architecture', 'Client Advisory', 'SAP Gold Practice']
  }
];

export const trustSignals = {
  stats: [
    { value: '300', label: 'Consultants', sourceUrl: CONTENT_SOURCES.homepage },
    { value: '30+', label: 'Packaged Solutions', sourceUrl: CONTENT_SOURCES.homepage },
    { value: '45', label: 'POCs', sourceUrl: CONTENT_SOURCES.homepage },
    { value: '50+', label: 'Clients', sourceUrl: CONTENT_SOURCES.homepage },
  ],
  certifications: [
    {
      title: 'ISO 27001 certified',
      issuer: 'INK IT Solutions company story',
      sourceUrl: CONTENT_SOURCES.companyStory,
      description: 'The company story states that INK IT Solutions is ISO 27001 certified.'
    },
    {
      title: 'SAP Gold Partner',
      issuer: 'SAP Partner Finder',
      sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
      description: 'SAP lists INK IT Solutions as a Gold partner.'
    }
  ],
  awards: [
    {
      title: 'Partner Maturity Index Award',
      organization: 'INK IT Solutions company story',
      year: '2025',
      description: 'The company story records this award in 2025.'
    }
  ]
};

