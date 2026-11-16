export interface CaseStudyItem {
  slug: string;
  client: string;
  industry: string;
  category: 'peoplesoft' | 'sap-fsm' | 'successfactors' | 'ink-it-products' | 's4hana';
  categoryLabel: string;
  title: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { metric: string; label: string }[];
  technologies: string[];
  duration: string;
  location: string;
  featured?: boolean;
}

// The official case-study page currently publishes no studies. Add entries only
// after the client approves public names, details, outcomes, and attribution.
import { CONTENT_SOURCES, CONTENT_VERIFICATION_DATE } from './content-sources';

export const caseStudiesContentMetadata = {
  sourceUrl: CONTENT_SOURCES.caseStudies,
  verifiedAt: CONTENT_VERIFICATION_DATE,
};

export const caseStudiesData: CaseStudyItem[] = [];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return caseStudiesData.find((study) => study.slug === slug);
}
