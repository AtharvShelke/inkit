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

export const companyMilestones: MilestoneItem[] = [
  {
    year: '2014',
    title: 'Founding in Melbourne, Australia',
    description: 'INK IT Solutions was established in Melbourne with a core mission: replacing corporate stiffness with authentic engineering excellence, customer centricity, and high-impact digital execution.',
    tag: 'Foundation'
  },
  {
    year: '2015-2016',
    title: 'Global Delivery Expansion & UAE Operations',
    description: 'Inaugurated our first Global Delivery Centre in India to build continuous 24/7 delivery capabilities. Expanded operations into the United Arab Emirates to support Middle East conglomerates.',
    tag: 'Global Scale'
  },
  {
    year: '2017',
    title: 'HXM & People Experience Specialization',
    description: 'Cultivated deep Human Experience Management (HXM) specialized practices onshore in Australia and offshore, delivering complex HR and payroll transformations.',
    tag: 'Specialization'
  },
  {
    year: '2018',
    title: 'Customer Experience (CX) Practice & Second GDC',
    description: 'Expanded into comprehensive SAP CX ecosystems. Opened our second state-of-the-art Global Delivery Centre in India to accommodate soaring enterprise demand across APAC.',
    tag: 'Expansion'
  },
  {
    year: '2019',
    title: 'Strategic SAP Partnership & Early AI Automation',
    description: 'Formalized strategic partnership with SAP as an official re-sell partner. Pioneered robotic process automation (RPA) and cognitive conversational bots for enterprise clients.',
    tag: 'SAP Partnership'
  },
  {
    year: '2020',
    title: 'Oracle PeopleSoft CoE & Packaged Solutions',
    description: 'Became accredited Oracle Partners with a dedicated PeopleSoft Center of Excellence. Unveiled proprietary pre-packaged accelerators (HR Imprint, E3 CX) and initiated S/4HANA migration practices.',
    tag: 'Innovation'
  },
  {
    year: '2021-2022',
    title: 'ChatINK Launch & ISO 27001 Certification',
    description: 'Engineered ChatINK, achieving official SAP Store certification. Achieved accredited ISO/IEC 27001:2022 certification for Information Security Management Systems.',
    tag: 'Accreditation'
  },
  {
    year: '2023-2024',
    title: 'KSA Regional Expansion & SAP Partner-Led Qualification',
    description: 'Established dedicated regional operations in Riyadh, Saudi Arabia. Qualified for SAP Partner-Led Territories and expanded the Global Competency Centre (GCC) across Malaysia and India.',
    tag: 'Market Leadership'
  },
  {
    year: '2025-2026',
    title: 'SAP PKOM 2025 Award & Autonomous Enterprise AI',
    description: 'Honored with the prestigious Partner Maturity Award at SAP PKOM 2025. Pioneered SAP Joule Generative AI and autonomous agent orchestration across enterprise client landscapes.',
    tag: 'AI Frontier'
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
  },
  {
    id: 'adelaide-office',
    name: 'Australia — Adelaide Regional Hub',
    type: 'regional',
    typeLabel: 'Regional Office',
    address: '18B Level One, 22 Greenhill Road',
    city: 'Wayville, SA 5034',
    country: 'Australia',
    phone: '+61 423 29 7917',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: -34.9452, lng: 138.5997 },
    focus: ['PeopleSoft CoE', 'Government & Council Solutions', 'Regional Delivery']
  },
  {
    id: 'usa-office',
    name: 'United States — North America',
    type: 'regional',
    typeLabel: 'Regional Office',
    address: '4340 Holton Avenue',
    city: 'Cumming, GA 30041',
    country: 'United States',
    phone: '+1 (317) 570-5841',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: 34.2073, lng: -84.1402 },
    focus: ['North American Accounts', 'Enterprise Cloud Migration', 'ChatINK Distribution']
  },
  {
    id: 'malaysia-nearshore',
    name: 'Malaysia — Nearshore Delivery Hub',
    type: 'nearshore',
    typeLabel: 'Nearshore Delivery Center',
    address: 'D-L2-02, Plaza Bukit Jalil, Block D-1-02&03, No. 1, Persiaran Jalil 1',
    city: 'Kuala Lumpur 57100',
    country: 'Malaysia',
    phone: '+60 3 8999 1234',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: 3.0567, lng: 101.6706 },
    focus: ['APAC Nearshore Engineering', 'SAP SuccessFactors', 'BTP Cloud Integrations']
  },
  {
    id: 'uae-office',
    name: 'United Arab Emirates — Dubai Hub',
    type: 'regional',
    typeLabel: 'Middle East Regional HQ',
    address: '502, Bank Street Building, Bank Street, Khaleed Bin Waleed Street',
    city: 'Bur Dubai',
    country: 'United Arab Emirates',
    phone: '+971 50 705 2350',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: 25.2532, lng: 55.3005 },
    focus: ['Middle East Operations', 'Healthcare & Hospital Systems', 'SAP FSM Operations']
  },
  {
    id: 'ksa-office',
    name: 'Kingdom of Saudi Arabia — Riyadh',
    type: 'regional',
    typeLabel: 'Regional Office',
    address: 'Al Malqa D, Anas Bin Malik, 13521',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    phone: '+966 55 056 7481',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: 24.7828, lng: 46.6025 },
    focus: ['Vision 2030 Digital Transformation', 'S/4HANA Conglomerates', 'Infrastructure Mega-Projects']
  },
  {
    id: 'bangalore-gdc',
    name: 'India — Bengaluru Innovation Lab',
    type: 'offshore',
    typeLabel: 'Offshore Delivery & AI CoE',
    address: '#644, 4th Block, 1st Stage, HBR Layout, Hennur Gardens',
    city: 'Bengaluru, Karnataka 560043',
    country: 'India',
    phone: '+91 80 4123 4567',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: 13.0285, lng: 77.6322 },
    focus: ['SAP Joule & Enterprise AI', 'BTP Product Development', 'ChatINK Core R&D']
  },
  {
    id: 'hyderabad-gdc',
    name: 'India — Hyderabad Delivery Center',
    type: 'offshore',
    typeLabel: 'Offshore Delivery Center',
    address: 'Fortune 9, 6-3-191/C/1, Tower II, 2nd Floor, Raj Bhavan Rd, Somajiguda',
    city: 'Hyderabad, Telangana 500082',
    country: 'India',
    phone: '+91 40 6812 3456',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: 17.4239, lng: 78.4578 },
    focus: ['SAP S/4HANA Engineering', 'Quality Engineering & PTF', 'Application Management (AMS)']
  },
  {
    id: 'noida-gdc',
    name: 'India — Noida Technology Campus',
    type: 'offshore',
    typeLabel: 'Offshore Delivery Center',
    address: '120-21, 11th Floor, KLJ Block-C, Noida One, Sector 62',
    city: 'Noida, Uttar Pradesh 201309',
    country: 'India',
    phone: '+91 120 456 7890',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: 28.628, lng: 77.3649 },
    focus: ['Intelligent Automation / RPA', 'Cloud Migration Sprints', 'Enterprise Integration']
  },
  {
    id: 'jaipur-center',
    name: 'India — Jaipur Operations',
    type: 'offshore',
    typeLabel: 'Offshore Competency Center',
    address: 'E-39, Siddharth Nagar, Sector 14, Malviya Nagar',
    city: 'Jaipur, Rajasthan 302017',
    country: 'India',
    phone: '+91 141 272 2288',
    email: 'info@inkitsolutions.com.au',
    coordinates: { lat: 26.8488, lng: 75.8087 },
    focus: ['Global Competency Centre (GCC)', 'Young Talent Program (YTP)', 'Developer Incubation']
  }
];

export const trustSignals = {
  yearsInBusiness: '12+',
  projectsCompleted: '300+',
  globalPartners: '30+',
  certifiedConsultants: '45+',
  countriesServed: '12+',
  certifications: [
    {
      title: 'ISO/IEC 27001:2022',
      issuer: 'Sustainable Certification Pty Ltd',
      description: 'Certified Information Security Management Systems ensuring highest standards of data protection, client confidentiality, and risk management.'
    },
    {
      title: 'SAP Gold Partner',
      issuer: 'SAP SE',
      description: 'Recognized for demonstrated consulting excellence, customer success metrics, and deep competency across cloud enterprise solutions.'
    },
    {
      title: 'SAP Qualified Partner-Led Territory',
      issuer: 'SAP Australia & New Zealand',
      description: 'Authorized and trusted to lead end-to-end cloud transformations and software licenses for enterprise accounts.'
    },
    {
      title: 'Oracle Accredited Partner',
      issuer: 'Oracle Corporation',
      description: 'Accredited Center of Excellence specializing in PeopleSoft HCM, Campus Solutions, and Enterprise Business Suite.'
    }
  ],
  awards: [
    {
      title: 'Partner Maturity Award 2025',
      organization: 'SAP PKOM 2025',
      year: '2025',
      description: 'Awarded in recognition of exceptional operational maturity, consistent high customer satisfaction, and leadership in cloud adoption.'
    },
    {
      title: 'Corporate Deal of the Year',
      organization: 'SAP GTMKOM Singapore',
      year: '2024',
      description: 'Celebrated for executing complex, high-impact enterprise digital transformations across the Asia Pacific region.'
    }
  ]
};

