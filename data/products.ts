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
    heroMetrics: [],
    keyPillars: [],
    technicalSpecs: [],
    architecturePoints: [],
    sapStoreCertified: true,
    sourceUrl: CONTENT_SOURCES.sapPartnerProfile,
    verifiedAt: CONTENT_VERIFICATION_DATE,
  },
];

export function getProductById(id: string): ProductItem | undefined {
  return productsData.find((product) => product.id === id);
}
