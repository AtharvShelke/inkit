import servicesRaw from "@/data/cms/services.json";
import caseStudiesRaw from "@/data/cms/case-studies.json";
import packagedSolutionsRaw from "@/data/cms/packaged-solutions.json";
import testimonialsRaw from "@/data/cms/testimonials.json";
import insightsRaw from "@/data/cms/insights.json";
import officesRaw from "@/data/cms/offices.json";
import siteConfigRaw from "@/data/cms/site-config.json";

export type EcosystemCategory =
  | "Customer Experience"
  | "Enterprise Management"
  | "People and Workforce"
  | "Procurement and Supply Chain"
  | "Data, AI and Integration";

export interface ServiceSection {
  heading: string;
  items: string[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  aliasOf?: string;
  name: string;
  shortSummary: string;
  category: EcosystemCategory;
  vendor: string;
  relatedCaseStudySlugs: string[];
  capabilities: string[];
  sourceUrl: string;
  seoTitle: string;
  seoDescription: string;
  overview: string[];
  sections: ServiceSection[];
  faqs: ServiceFaq[];
}

export interface CaseStudyItem {
  id: number;
  slug: string;
  title: string;
  client: string;
  industry: string;
  region: string;
  category: string;
  publishedDate: string;
  mainImage: string;
  thumbnailImage: string;
  remotePdfUrl: string | null;
  overview: string;
  challenges: string[];
  solution: string[];
  modulesDeployed: string[];
  outcomes: string[];
}

export interface PackagedSolutionItem {
  slug: string;
  name: string;
  badge: string;
  timeline: string;
  tagline: string;
  problem: string;
  solution: string;
  workflowStages: string[];
  metrics: { value: string; label: string }[];
  sourceUrl: string;
  relatedServiceSlug: string;
}

export interface TestimonialItem {
  client: string;
  logo: string;
  role: string;
  headline: string;
  quote: string;
  solutionArea: string;
}

export interface BlogArticle {
  id: number;
  slug: string;
  title: string;
  publishedDate: string;
  category: string;
  excerpt: string;
  contentHtml: string;
  contentParagraphs: string[];
  thumbnailImage: string | null;
  sourceUrl: string;
}

export interface PressReleaseItem {
  id: number;
  slug: string;
  title: string;
  publishedDate: string;
  type: string;
  newsType: string;
  externalUrl: string | null;
  excerpt: string;
  contentParagraphs: string[];
  thumbnailImage: string | null;
}

export interface EventItem {
  id: number;
  slug: string;
  title: string;
  date: string;
  location: string | null;
  shortDescription: string | null;
  thumbnailImage: string | null;
  galleryImages: string[];
}

export interface OfficeItem {
  region: string;
  country: string;
  city: string;
  address: string;
  phone?: string;
  email?: string;
  isHQ?: boolean;
}

export const ECOSYSTEM_CATEGORIES: EcosystemCategory[] = [
  "Customer Experience",
  "Enterprise Management",
  "People and Workforce",
  "Procurement and Supply Chain",
  "Data, AI and Integration",
];

export const CATEGORY_DESCRIPTIONS: Record<EcosystemCategory, string> = {
  "Customer Experience":
    "Unify commerce, sales, CPQ, field service, and AI-powered customer engagement on one connected CX layer.",
  "Enterprise Management":
    "Modernise core ERP with SAP S/4HANA Cloud, RISE with SAP, Oracle E-Business Suite, Signavio, and Cloud ALM.",
  "People and Workforce":
    "Deliver global Hire-to-Retire excellence across SAP SuccessFactors, HR Imprint, PeopleSoft HCM, and Fieldglass.",
  "Procurement and Supply Chain":
    "Connect supplier networks, strategic sourcing, and real-time demand/supply planning with Ariba and SAP IBP.",
  "Data, AI and Integration":
    "Extend cleanly with SAP BTP, Datasphere & Analytics Cloud, SAP Joule, Intelligent Automation, and DocuSign.",
};

export function getSiteConfig() {
  return siteConfigRaw;
}

export function getServices(): ServiceItem[] {
  return servicesRaw as ServiceItem[];
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  const list = getServices();
  // Support legacy aliases from live site URLs
  const aliasMap: Record<string, string> = {
    "integrated-business-planning": "sap-ibp",
    "business-data-cloud": "sap-bdc",
    "hr-imprint": "sap-hr-imprint",
  };
  const resolved = aliasMap[slug] || slug;
  return list.find((item) => item.slug === resolved);
}

export function getServicesByCategory(category: EcosystemCategory): ServiceItem[] {
  return getServices().filter((item) => item.category === category);
}

export function getCaseStudies(): CaseStudyItem[] {
  return caseStudiesRaw as CaseStudyItem[];
}

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return getCaseStudies().find((cs) => cs.slug === slug);
}

export function getPackagedSolutions(): PackagedSolutionItem[] {
  return packagedSolutionsRaw as PackagedSolutionItem[];
}

export function getPackagedSolutionBySlug(slug: string): PackagedSolutionItem | undefined {
  return getPackagedSolutions().find((p) => p.slug === slug);
}

export function getTestimonials(): TestimonialItem[] {
  return testimonialsRaw as TestimonialItem[];
}

export function getInsights(): {
  blogs: BlogArticle[];
  pressReleases: PressReleaseItem[];
  events: EventItem[];
} {
  return insightsRaw as {
    blogs: BlogArticle[];
    pressReleases: PressReleaseItem[];
    events: EventItem[];
  };
}

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return getInsights().blogs.find((b) => b.slug === slug);
}

export function getOffices(): OfficeItem[] {
  return officesRaw as OfficeItem[];
}
