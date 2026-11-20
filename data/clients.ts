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
    id: 'discoverr',
    name: 'Discoverr.AI (BrangChain)',
    sector: 'Route Optimization AI',
    quoteSnippet: 'Helped us from day one as implementation partner',
    hasTestimonial: true,
    testimonialId: 'discoverr',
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

/**
 * 2 opposing full-bleed marquee rows for Chapter 7 (§4.3)
 * Every client is live-verified. All 9 testimonial clients are interactive.
 * Row 1 loops left (~60s), Row 2 loops right (~72s).
 */
export const CLIENTS_ROW_1: EnterpriseClient[] = [
  VERIFIED_CLIENTS.find((c) => c.id === 'deakin')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'fujitsu')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'nttdata')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'bapcor')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'mccormick')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'electrolux')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'titan-ict')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'pathtech')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'dulux')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'deloitte')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'discoverr')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'winslow')!,
].filter(Boolean);

export const CLIENTS_ROW_2: EnterpriseClient[] = [
  VERIFIED_CLIENTS.find((c) => c.id === 'essity')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'freighter')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'hitachi')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'renaissance')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'sunpharma')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'timberlink')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'spotlight')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'mitre10')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'ninjavan')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'smartdubai')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'zespri')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'adelaidecc')!,
  VERIFIED_CLIENTS.find((c) => c.id === 'hirslanden')!,
].filter(Boolean);
