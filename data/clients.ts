// Verified Client Data Layer for Ink IT Solutions
// Sourced from live client engagements, verified website testimonials, and official assets.

export interface EnterpriseClient {
  id: string;
  name: string;
  sector: string;
  logoSrc?: string;
  quoteSnippet?: string;
  hasTestimonial?: boolean;
  testimonialId?: string;
}

export const VERIFIED_CLIENTS: EnterpriseClient[] = [
  {
    id: 'deakin',
    name: 'Deakin University',
    sector: 'Higher Education',
    logoSrc: '/brand/logos/deakin-university.png',
    quoteSnippet: 'HCM Global payroll & PeopleSoft support',
    hasTestimonial: true,
    testimonialId: 'deakin',
  },
  {
    id: 'electrolux',
    name: 'Electrolux Group',
    sector: 'Consumer Appliances',
    logoSrc: '/brand/logos/electroluxgroup.png',
    quoteSnippet: 'Collaboration & expertise for SAP CX Stack',
    hasTestimonial: true,
    testimonialId: 'electrolux',
  },
  {
    id: 'essity',
    name: 'Essity',
    sector: 'Hygiene & Health',
    logoSrc: '/brand/logos/essity.png',
    quoteSnippet: 'Practical excellence for platform operations',
    hasTestimonial: true,
    testimonialId: 'essity',
  },
  {
    id: 'titan-ict',
    name: 'Titan ICT',
    sector: 'Telecom Engineering',
    logoSrc: '/brand/logos/titan-ict.png',
    quoteSnippet: 'E3 CX Cloud unified customer experience',
    hasTestimonial: true,
    testimonialId: 'titan-ict',
  },
  {
    id: 'deloitte',
    name: 'Deloitte',
    sector: 'Professional Services',
    logoSrc: '/brand/logos/deloitte.png',
  },
  {
    id: 'hitachi',
    name: 'Hitachi',
    sector: 'Social Infrastructure & Tech',
    logoSrc: '/brand/logos/hitachi.png',
  },
  {
    id: 'fujitsu',
    name: 'Fujitsu',
    sector: 'IT & Cloud Solutions',
    logoSrc: '/brand/logos/fujitsu.png',
  },
  {
    id: 'nttdata',
    name: 'NTT DATA',
    sector: 'Global IT Services',
    logoSrc: '/brand/logos/nttdata.png',
  },
  {
    id: 'mccormick',
    name: 'McCormick',
    sector: 'Food Manufacturing',
    logoSrc: '/brand/logos/mc-cormick.png',
  },
  {
    id: 'sunpharma',
    name: 'Sun Pharma',
    sector: 'Pharmaceuticals',
    logoSrc: '/brand/logos/sun-pharma.png',
  },
  {
    id: 'dulux',
    name: 'Dulux',
    sector: 'Paints & Coatings',
    logoSrc: '/brand/logos/dulux.png',
  },
  {
    id: 'spotlight',
    name: 'Spotlight Retail Group',
    sector: 'Omnichannel Retail',
    logoSrc: '/brand/logos/spotlight.png',
  },
  {
    id: 'timberlink',
    name: 'Timberlink Australia',
    sector: 'Sustainable Manufacturing',
    logoSrc: '/brand/logos/timber-link.png',
  },
  {
    id: 'winslow',
    name: 'Winslow Constructors',
    sector: 'Civil Infrastructure',
    logoSrc: '/brand/logos/winslow.png',
  },
  {
    id: 'ninjavan',
    name: 'Ninja Van',
    sector: 'Supply Chain & Logistics',
    logoSrc: '/brand/logos/ninjavan.png',
  },
  {
    id: 'smartdubai',
    name: 'Smart Dubai',
    sector: 'Public Sector Innovation',
    logoSrc: '/brand/logos/smart-dubai.png',
  },
  {
    id: 'adelaidecc',
    name: 'Adelaide City Council',
    sector: 'Local Government',
    logoSrc: '/brand/logos/adelaidecc.png',
  },
  {
    id: 'ausgov',
    name: 'Australian Government',
    sector: 'Government & Public Sector',
    logoSrc: '/brand/logos/austerlia-government.png',
  },
  {
    id: 'vps',
    name: 'VPS Healthcare',
    sector: 'Healthcare Systems',
    logoSrc: '/brand/logos/vps-healthcare.png',
  },
  {
    id: 'hirslanden',
    name: 'Hirslanden',
    sector: 'Medical Care Networks',
    logoSrc: '/brand/logos/hirslanden.png',
  },
  {
    id: 'pathtech',
    name: 'Pathtech',
    sector: 'Science & Diagnostics',
    logoSrc: '/brand/logos/pathtech.png',
  },
  {
    id: 'freighter',
    name: 'Freighter / MaxiTRANS',
    sector: 'Commercial Transport',
    logoSrc: '/brand/logos/freighter.png',
  },
  {
    id: 'bapcor',
    name: 'Bapcor',
    sector: 'Automotive Aftermarket',
    quoteSnippet: 'Embedded experts in continuous innovation for SAP Service Cloud',
    hasTestimonial: true,
    testimonialId: 'bapcor',
  },
  {
    id: 'renaissance',
    name: 'Renaissance Services',
    sector: 'Logistics & Integrated Facilities',
    quoteSnippet: 'SAP SuccessFactors HCM & payroll for 8,500+ employees',
    hasTestimonial: true,
    testimonialId: 'renaissance',
  },
  {
    id: 'mitre10',
    name: 'Mitre 10',
    sector: 'Retail & Hardware',
    quoteSnippet: 'SAP technologies & expert guidance for quick enterprise rollout',
    hasTestimonial: true,
    testimonialId: 'mitre10',
  },
  {
    id: 'zespri',
    name: 'Zespri',
    sector: 'Global Agriculture & Supply',
    quoteSnippet: 'Safeguarded transformation on SAP CX cloud',
    hasTestimonial: true,
    testimonialId: 'zespri',
  },
];
