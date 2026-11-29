export interface ArchitectureModule {
  title: string;
  description: string;
  highlights?: string[];
}

export interface ServiceCapabilityCard {
  title: string;
  desc: string;
}

export interface ServiceImpactMetric {
  metric: string;
  label: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDTO {
  id: string;
  title: string;
  slug: string;
  familyId: string;
  familyTitle: string;
  tagline: string;
  vendor: string;
  shortDescription: string;
  fullDescription: string;
  featuredImage?: string | null;
  icon?: string | null;
  category: string;
  categoryId?: string;
  featured?: boolean;
  technologies: string[];
  benefits: string[];
  features: string[];
  capabilities: ServiceCapabilityCard[];
  businessImpact: ServiceImpactMetric[];
  businessProblems: string[];
  targetIndustries: string[];
  integrationPillars: string[];
  architectureModules: ArchitectureModule[];
  faqs: ServiceFaqItem[];
  relatedCaseStudySlugs: string[];
  relatedPackageSlugs: string[];
  seoTitle?: string | null;
  seoDescription?: string | null;
  source: 'database' | 'fallback';
}

export interface CaseStudyResultMetric {
  metric: string;
  label: string;
  context?: string;
}

export interface HomepageCaseStudySummary {
  id: string;
  title: string;
  slug: string;
  client: string | null;
  industry: string | null;
  region?: string | null;
  category: string | null;
  clientOverview: string | null;
  modulesDeployed: string | null;
  outcome: string | null;
  results: CaseStudyResultMetric[];
  technologies: string[];
  thumbnailImage: string | null;
  mainImage: string | null;
  isFeatured: boolean;
}

export interface HomepageBlogSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  categoryName: string | null;
  publishDate: string | null;
  readTime: string | null;
  authorName: string | null;
  thumbnailImage: string | null;
  isFeatured: boolean;
  tags: string[];
}

export interface TestimonialDTO {
  id: string;
  client: string;
  role: string;
  quoteTitle: string;
  quote: string;
  author?: string | null;
  company?: string | null;
  avatar?: string | null;
  logoSrc?: string | null;
  rating: number;
  isFeatured: boolean;
}

export interface AnnouncementDTO {
  id: string;
  title: string;
  content: string;
  type: string;
  link?: string | null;
  linkText?: string | null;
}

export interface SapActivateStage {
  step: number;
  phase: string;
  headline: string;
  description: string;
  deliverables: string[];
}

export interface HomepagePayload {
  services: ServiceDTO[];
  caseStudies: HomepageCaseStudySummary[];
  blogPosts: HomepageBlogSummary[];
  testimonials: TestimonialDTO[];
  siteConfig: {
    companyName: string;
    tagline: string;
    contactEmail: string;
    phone: string;
    address: string;
    cleanCoreNote: string;
    announcements: AnnouncementDTO[];
  };
  sapActivateStages: SapActivateStage[];
}
