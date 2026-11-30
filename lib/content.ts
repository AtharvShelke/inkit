import { connection } from 'next/server';
import { prisma } from './prisma';
import { ContentStatus } from '@prisma/client';
import {
  servicesData,
  getServiceBySlug as getStaticServiceBySlug,
  serviceCategories as staticServiceCategories,
} from '@/data/services';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { blogPostsData, blogCategories as staticBlogCategories } from '@/data/blog';
import { TESTIMONIALS as STATIC_TESTIMONIALS } from '@/data/testimonials';
import { OFFICES } from '@/data/offices';
import { MILESTONES } from '@/data/milestones';
import { ACCREDITATIONS } from '@/data/accreditations';
import { VERIFIED_CREDENTIALS } from '@/data/partners';
import { COMPANY_FACTS, trustSignals } from '@/data/company';
import { VERIFIED_CLIENTS } from '@/data/clients';
import { productsData } from '@/data/products';
import { caseStudiesData } from '@/data/case-studies';

export interface ArchitectureModule {
  title: string;
  description: string;
  highlights?: string[];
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
  capabilities: { title: string; desc: string }[];
  businessImpact: { metric: string; label: string }[];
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

export interface CaseStudyDTO {
  id: string;
  title: string;
  slug: string;
  client: string | null;
  industry: string | null;
  region: string | null;
  publishedDate: string | null;
  category: string | null;
  clientOverview: string | null;
  challenges: string | null;
  solution: string | null;
  modulesDeployed: string | null;
  outcome: string | null;
  results: CaseStudyResultMetric[];
  technologies: string[];
  pdfUrl: string | null;
  mainImage: string | null;
  thumbnailImage: string | null;
  isFeatured: boolean;
  likes: number;
  createdAt: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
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

export interface SiteConfigDTO {
  companyName: string;
  tagline: string;
  contactEmail: string;
  phone: string;
  address: string;
  cleanCoreNote: string;
  offices: typeof OFFICES;
  accreditations: typeof ACCREDITATIONS;
  credentials: typeof VERIFIED_CREDENTIALS;
  announcements: AnnouncementDTO[];
}

export interface SapActivateStage {
  step: number;
  phase: string;
  headline: string;
  description: string;
  deliverables: string[];
}

export const SAP_ACTIVATE_STAGES: SapActivateStage[] = [
  {
    step: 1,
    phase: 'Discover',
    headline: 'Value Discovery & Cloud Readiness',
    description:
      'Assess existing ERP complexity, custom code footprint, and business value drivers before committing migration capital.',
    deliverables: ['Landscape Assessment', 'Clean-Core Readiness Baseline', 'Target Architecture Blueprint'],
  },
  {
    step: 2,
    phase: 'Prepare',
    headline: 'Governance, Charter & Sandbox Activation',
    description:
      'Establish program governance, provision SAP Cloud ALM / BTP subaccounts, and align stakeholder KPIs.',
    deliverables: ['Program Charter', 'SAP BTP Environment Provisioning', 'Data Migration Strategy'],
  },
  {
    step: 3,
    phase: 'Explore',
    headline: 'Fit-to-Standard Workshops',
    description:
      'Validate SAP Best Practices directly in live starter systems and document side-by-side BTP extension requirements.',
    deliverables: ['Fit-to-Standard Backlog', 'Integration Architecture Spec', 'Security & Authorization Matrix'],
  },
  {
    step: 4,
    phase: 'Realize',
    headline: 'Iterative Sprints & Side-by-Side Build',
    description:
      'Configure core ERP, build CAP/RAP extensions and Joule workflows on BTP, and execute end-to-end automated integration tests.',
    deliverables: ['Agile Sprint Releases', 'CPI / Event Mesh Flows', 'UAT & Performance Verification'],
  },
  {
    step: 5,
    phase: 'Deploy',
    headline: 'Cutover Rehearsals & Zero-Surprise Go-Live',
    description:
      'Run dress-rehearsal data loads, business continuity cutovers, and hypercare command-center monitoring.',
    deliverables: ['Mock Cutover Sign-Off', 'Role-Based Enablement', 'Production Cutover Execution'],
  },
  {
    step: 6,
    phase: 'Run',
    headline: '24x7 Managed AMS & Release Operations',
    description:
      'Operate mission-critical workloads across APAC, India, US, and EMEA with ISO/IEC 27001-certified security governance.',
    deliverables: ['L1-L3 SLA Resolution', 'Automated Release Regression', 'Continuous Compliance Audits'],
  },
  {
    step: 7,
    phase: 'Innovate',
    headline: 'Continuous AI & Process Automation',
    description:
      'Adopt quarterly SAP BTP, Signavio, Datasphere, and Joule AI innovations continuously on a clean core.',
    deliverables: ['Process Mining Optimization', 'Embedded AI Skills', 'Composable Extension Roadmap'],
  },
];

function inferVendor(title: string, category?: string | null, familyId?: string | null): string {
  const hay = `${title} ${category ?? ''} ${familyId ?? ''}`.toLowerCase();
  if (hay.includes('peoplesoft') || hay.includes('oracle')) return 'Oracle / PeopleSoft';
  if (hay.includes('microsoft') || hay.includes('azure')) return 'Microsoft';
  if (hay.includes('docusign') || hay.includes('chatink') || hay.includes('sapblox') || hay.includes('custom')) {
    return 'INK IT / BTP Ecosystem';
  }
  return 'SAP Ecosystem';
}

function getCapabilitySlug(href: string): string {
  return href.replace(/^\/services\//, '').replace(/\/$/, '');
}

function getFamilyTitleById(familyId?: string | null): string {
  if (!familyId) return 'Enterprise Advisory & Implementation';
  const match = CAPABILITY_FAMILIES.find((f) => f.id === familyId);
  return match?.name || familyId;
}

function defaultArchitectureModules(
  title: string,
  shortDescription: string,
  integrationPillars: string[],
  capabilities: string[]
): ArchitectureModule[] {
  const modules: ArchitectureModule[] = [
    {
      title: 'Clean-Core & Cloud Architecture Foundation',
      description:
        shortDescription ||
        `Enterprise delivery architecture for ${title}, aligned with upgrade-safe cloud standards and zero unnecessary core modifications.`,
      highlights: capabilities.slice(0, 4),
    },
    {
      title: 'Integration & BTP Extension Layer',
      description:
        integrationPillars.length > 0
          ? `Native orchestration across ${integrationPillars.join(', ')} with API-first governance and observable event telemetry.`
          : 'API-first orchestration via SAP Integration Suite, SAP Event Mesh, and side-by-side SAP BTP extensibility.',
      highlights: integrationPillars.length > 0 ? integrationPillars.slice(0, 4) : ['SAP BTP', 'SAP Integration Suite', 'Cloud ALM'],
    },
    {
      title: 'Security, Compliance & Day-2 Operations',
      description:
        'ISO/IEC 27001-aligned delivery controls, role-based identity governance, automated regression testing, and continuous hypercare.',
      highlights: ['ISO/IEC 27001 Controls', 'Role-Based Access Governance', '24x7 Hypercare & AMS'],
    },
  ];
  return modules;
}

function defaultFaqsForService(title: string, vendor: string, category: string): ServiceFaqItem[] {
  return [
    {
      question: `How does INK IT approach ${title} implementations?`,
      answer: `We deliver ${title} using SAP Activate and Clean-Core engineering principles—combining fit-to-standard workshops, side-by-side extensibility, automated testing, and post-go-live AMS support across our global centers.`,
    },
    {
      question: `Can ${title} integrate with our existing ERP, HR, and CRM landscape?`,
      answer: `Yes. Our integration architects connect ${vendor} workloads across SAP S/4HANA, SAP SuccessFactors, Oracle PeopleSoft, Salesforce, and bespoke cloud APIs via governed enterprise middleware.`,
    },
    {
      question: `What timelines and engagement models are available for ${category}?`,
      answer: `Engagements span advisory readiness assessments, fixed-scope packaged accelerators, Greenfield/Brownfield implementations, and ongoing 24x7 managed services tailored to your release cadence.`,
    },
  ];
}

function normalizeStaticServiceRecord(
  slug: string,
  overrides?: Partial<ServiceDTO>
): ServiceDTO {
  const staticDetail = getStaticServiceBySlug(slug);
  const raw = staticDetail as unknown as Record<string, unknown> | undefined;

  let matchedFamily = CAPABILITY_FAMILIES.find((fam) =>
    fam.services.some((s) => getCapabilitySlug(s.href) === slug)
  );
  const matchedCap = matchedFamily?.services.find((s) => getCapabilitySlug(s.href) === slug);

  if (!matchedFamily && overrides?.familyId) {
    matchedFamily = CAPABILITY_FAMILIES.find((fam) => fam.id === overrides.familyId);
  }

  const title =
    overrides?.title ||
    (typeof raw?.title === 'string' ? raw.title : undefined) ||
    matchedCap?.name ||
    slug;

  const familyId = overrides?.familyId || matchedFamily?.id || 'core-erp';
  const familyTitle = overrides?.familyTitle || matchedFamily?.name || getFamilyTitleById(familyId);
  const categoryId =
    typeof raw?.category === 'string' ? raw.category : familyId;
  const category =
    overrides?.category ||
    (typeof raw?.categoryLabel === 'string' ? raw.categoryLabel : undefined) ||
    familyTitle;
  const vendor = overrides?.vendor || inferVendor(title, category, familyId);

  const rawShortDesc =
    overrides?.shortDescription ||
    (typeof raw?.description === 'string' ? raw.description : undefined) ||
    (typeof raw?.summary === 'string' ? raw.summary : undefined) ||
    (typeof raw?.shortDescription === 'string' ? raw.shortDescription : undefined) ||
    matchedCap?.description ||
    `${title} enterprise consulting and implementation services by INK IT Solutions.`;

  const rawFullDesc =
    overrides?.fullDescription ||
    (typeof raw?.longDescription === 'string' ? raw.longDescription : undefined) ||
    (typeof raw?.description === 'string' ? raw.description : undefined) ||
    (typeof raw?.overview === 'string' ? raw.overview : undefined) ||
    rawShortDesc;

  const tagline =
    overrides?.tagline ||
    (typeof raw?.tagline === 'string' ? raw.tagline : undefined) ||
    (typeof raw?.heroTagline === 'string' ? raw.heroTagline : undefined) ||
    `${vendor} • ${familyTitle}`;

  const rawCapabilityObjs = Array.isArray(raw?.capabilities)
    ? (raw.capabilities as Array<string | { title?: string; desc?: string }>)
    : [];
  const capabilities =
    overrides?.capabilities && overrides.capabilities.length > 0
      ? overrides.capabilities
      : rawCapabilityObjs
          .map((c) =>
            typeof c === 'object' && c !== null && typeof c.title === 'string'
              ? { title: c.title, desc: typeof c.desc === 'string' ? c.desc : '' }
              : typeof c === 'string'
                ? { title: c, desc: rawShortDesc }
                : null
          )
          .filter((c): c is { title: string; desc: string } => c !== null);

  const rawHighlights = Array.isArray(raw?.highlights) ? (raw.highlights as string[]) : [];
  const rawFeaturesList = Array.isArray(raw?.features) ? (raw.features as string[]) : [];

  const features =
    overrides?.features && overrides.features.length > 0
      ? overrides.features
      : capabilities.length > 0
        ? capabilities.map((c) => `${c.title}: ${c.desc}`)
        : rawFeaturesList.length > 0
          ? rawFeaturesList
          : [`${title} Architecture & Advisory`, 'Clean-Core Implementation', 'End-to-End Integration', 'Post-Go-Live AMS'];

  const rawBenefits = Array.isArray(raw?.benefits)
    ? (raw.benefits as string[])
    : Array.isArray(raw?.keyBenefits)
      ? (raw.keyBenefits as string[])
      : [];
  const benefits =
    overrides?.benefits && overrides.benefits.length > 0
      ? overrides.benefits
      : rawHighlights.length > 0
        ? rawHighlights
        : rawBenefits.length > 0
          ? rawBenefits
          : [
              'Accelerated time-to-value through prebuilt accelerators and SAP Activate governance',
              'Upgrade-safe extensions keeping the enterprise core maintainable',
              'Seamless orchestration across hybrid cloud and on-premise landscapes',
            ];

  const rawImpact = Array.isArray(raw?.businessImpact)
    ? (raw.businessImpact as Array<string | { metric?: string; label?: string }>)
    : [];
  const businessImpact =
    overrides?.businessImpact && overrides.businessImpact.length > 0
      ? overrides.businessImpact
      : rawImpact
          .map((m) =>
            typeof m === 'object' && m !== null && typeof m.metric === 'string' && typeof m.label === 'string'
              ? { metric: m.metric, label: m.label }
              : null
          )
          .filter((m): m is { metric: string; label: string } => m !== null);

  const stringImpact = rawImpact.filter((m): m is string => typeof m === 'string');
  const businessProblems =
    overrides?.businessProblems && overrides.businessProblems.length > 0
      ? overrides.businessProblems
      : stringImpact.length > 0
        ? stringImpact
        : [
            `Fragmented legacy workflows slowing down ${category.toLowerCase()} execution`,
            'High maintenance cost from custom core code modifications during upgrades',
            'Disconnected data silos preventing real-time executive visibility',
          ];

  const featured = Boolean(overrides?.featured ?? raw?.featured ?? false);

  const rawIndustries = Array.isArray(raw?.targetIndustries)
    ? (raw.targetIndustries as string[])
    : [];
  const targetIndustries =
    overrides?.targetIndustries && overrides.targetIndustries.length > 0
      ? overrides.targetIndustries
      : rawIndustries.length > 0
        ? rawIndustries
        : ['Higher Education & Public Sector', 'Manufacturing & Industrial', 'Consumer Goods & Retail', 'Utilities & Energy'];

  const rawPillars = Array.isArray(raw?.integrationPillars)
    ? (raw.integrationPillars as string[])
    : [];
  const integrationPillars =
    overrides?.integrationPillars && overrides.integrationPillars.length > 0
      ? overrides.integrationPillars
      : rawPillars.length > 0
        ? rawPillars
        : ['SAP BTP', 'SAP Cloud ALM', 'SAP Integration Suite'];

  const technologies =
    overrides?.technologies && overrides.technologies.length > 0
      ? overrides.technologies
      : integrationPillars.length > 0
        ? integrationPillars
        : [vendor, 'SAP BTP', 'Cloud ERP'];

  const architectureModules =
    overrides?.architectureModules && overrides.architectureModules.length > 0
      ? overrides.architectureModules
      : defaultArchitectureModules(title, rawShortDesc, integrationPillars, features);

  const faqs =
    overrides?.faqs && overrides.faqs.length > 0
      ? overrides.faqs
      : defaultFaqsForService(title, vendor, category);

  return {
    id: overrides?.id || `static-${slug}`,
    title,
    slug,
    familyId,
    familyTitle,
    tagline,
    vendor,
    shortDescription: rawShortDesc,
    fullDescription: rawFullDesc,
    featuredImage: overrides?.featuredImage ?? null,
    icon: overrides?.icon ?? null,
    category,
    categoryId,
    featured,
    technologies,
    benefits,
    features,
    capabilities,
    businessImpact,
    businessProblems,
    targetIndustries,
    integrationPillars,
    architectureModules,
    faqs,
    relatedCaseStudySlugs: overrides?.relatedCaseStudySlugs || [],
    relatedPackageSlugs: overrides?.relatedPackageSlugs || [],
    seoTitle: overrides?.seoTitle ?? `${title} | INK IT Solutions`,
    seoDescription: overrides?.seoDescription ?? rawShortDesc,
    source: overrides?.source || 'fallback',
  };
}

function parseJsonArray<T>(val: unknown): T[] {
  if (Array.isArray(val)) return val as T[];
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function normalizeDbService(row: {
  id: string;
  title: string;
  slug: string;
  familyId: string | null;
  tagline: string | null;
  vendor: string | null;
  shortDescription: string;
  fullDescription: string | null;
  featuredImage: string | null;
  icon: string | null;
  category: string | null;
  isFeatured?: boolean;
  technologies: string[];
  benefits: string[];
  features: string[];
  businessProblems: string[];
  targetIndustries: string[];
  integrationPillars: string[];
  capabilities?: unknown;
  businessImpact?: unknown;
  sections?: unknown;
  architectureModules: unknown;
  faqs: unknown;
  relatedCaseStudySlugs: string[];
  relatedPackageSlugs: string[];
  seoTitle: string | null;
  seoDescription: string | null;
}): ServiceDTO {
  const archMods = parseJsonArray<ArchitectureModule>(row.architectureModules);
  const sectionMods = parseJsonArray<{ title?: string; heading?: string; description?: string; content?: string; items?: string[] }>(
    row.sections
  )
    .map((s) => ({
      title: s.title || s.heading || '',
      description: s.description || s.content || '',
      highlights: Array.isArray(s.items) ? s.items : undefined,
    }))
    .filter((m) => m.title || m.description);

  const dbCapabilities = parseJsonArray<{ title?: string; desc?: string; description?: string }>(
    row.capabilities
  )
    .map((c) => ({
      title: c.title || '',
      desc: c.desc || c.description || '',
    }))
    .filter((c) => c.title);

  const dbImpact = parseJsonArray<{ metric?: string; label?: string }>(row.businessImpact)
    .filter((m): m is { metric: string; label: string } => Boolean(m?.metric && m?.label));

  const faqItems = parseJsonArray<ServiceFaqItem>(row.faqs);

  return normalizeStaticServiceRecord(row.slug, {
    id: row.id,
    title: row.title,
    slug: row.slug,
    familyId: row.familyId || undefined,
    familyTitle: getFamilyTitleById(row.familyId),
    tagline: row.tagline || undefined,
    vendor: row.vendor || undefined,
    shortDescription: row.shortDescription,
    fullDescription: row.fullDescription || undefined,
    featuredImage: row.featuredImage,
    icon: row.icon,
    category: row.category || undefined,
    featured: row.isFeatured,
    technologies: row.technologies,
    benefits: row.benefits,
    features: row.features,
    capabilities: dbCapabilities.length > 0 ? dbCapabilities : undefined,
    businessImpact: dbImpact.length > 0 ? dbImpact : undefined,
    businessProblems: row.businessProblems,
    targetIndustries: row.targetIndustries,
    integrationPillars: row.integrationPillars,
    architectureModules:
      archMods.length > 0 ? archMods : sectionMods.length > 0 ? sectionMods : undefined,
    faqs: faqItems.length > 0 ? faqItems : undefined,
    relatedCaseStudySlugs: row.relatedCaseStudySlugs,
    relatedPackageSlugs: row.relatedPackageSlugs,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    source: 'database',
  });
}

function getAllFallbackServices(): ServiceDTO[] {
  const seen = new Set<string>();
  const list: ServiceDTO[] = [];

  for (const family of CAPABILITY_FAMILIES) {
    for (const cap of family.services) {
      const capSlug = getCapabilitySlug(cap.href);
      if (!seen.has(capSlug)) {
        seen.add(capSlug);
        list.push(
          normalizeStaticServiceRecord(capSlug, {
            familyId: family.id,
            familyTitle: family.name,
          })
        );
      }
    }
  }

  for (const s of servicesData) {
    const slug = (s as unknown as { slug: string }).slug;
    if (!seen.has(slug)) {
      seen.add(slug);
      list.push(normalizeStaticServiceRecord(slug));
    }
  }

  return list;
}

export async function getAllServicesEnriched(options?: {
  familyId?: string;
  category?: string;
  vendor?: string;
  search?: string;
}): Promise<ServiceDTO[]> {
  let items: ServiceDTO[] = [];

  try {
    const dbRows = await prisma.serviceItem.findMany({
      where: { status: ContentStatus.PUBLISHED },
      orderBy: { displayOrder: 'asc' },
    });

    if (dbRows.length > 0) {
      const dbBySlug = new Map<string, ServiceDTO>();
      for (const row of dbRows) {
        dbBySlug.set(row.slug, normalizeDbService(row));
      }
      // Merge any remaining canonical capabilities so full catalog remains navigable alongside DB edits
      for (const fallback of getAllFallbackServices()) {
        if (!dbBySlug.has(fallback.slug)) {
          dbBySlug.set(fallback.slug, fallback);
        }
      }
      items = Array.from(dbBySlug.values());
    }
  } catch {
    // Graceful fallback when DATABASE_URL is absent or unreachable
  }

  if (items.length === 0) {
    items = getAllFallbackServices();
  }

  if (options?.familyId && options.familyId !== 'all') {
    items = items.filter((item) => item.familyId === options.familyId);
  }
  if (options?.category && options.category !== 'all' && options.category !== 'All') {
    items = items.filter((item) => item.category.toLowerCase() === options.category!.toLowerCase());
  }
  if (options?.vendor && options.vendor !== 'all' && options.vendor !== 'All') {
    items = items.filter((item) =>
      item.vendor.toLowerCase().includes(options.vendor!.toLowerCase())
    );
  }
  if (options?.search) {
    const q = options.search.trim().toLowerCase();
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.technologies.some((t) => t.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q)
    );
  }

  return items;
}

export async function getServiceBySlugFromCMS(slug: string): Promise<ServiceDTO | null> {
  try {
    const row = await prisma.serviceItem.findFirst({
      where: { slug, status: ContentStatus.PUBLISHED },
    });
    if (row) {
      return normalizeDbService(row);
    }
  } catch {
    // Fallback below
  }

  const all = getAllFallbackServices();
  return all.find((s) => s.slug === slug) ?? null;
}

export async function getServices() {
  return getAllServicesEnriched();
}

export async function getPublishedBlogPosts(options?: {
  category?: string;
  tag?: string;
  search?: string;
  limit?: number;
}) {
  try {
    const where: Record<string, unknown> = {
      status: ContentStatus.PUBLISHED,
    };

    if (options?.category && options.category !== 'All') {
      where.categoryName = options.category;
    }

    if (options?.tag) {
      where.tags = { has: options.tag };
    }

    if (options?.search) {
      where.OR = [
        { title: { contains: options.search, mode: 'insensitive' } },
        { excerpt: { contains: options.search, mode: 'insensitive' } },
        { content: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    const posts = await prisma.blogPost.findMany({
      where,
      orderBy: [
        { isFeatured: 'desc' },
        { displayOrder: 'asc' },
        { publishDate: 'desc' },
      ],
      take: options?.limit,
    });

    if (posts.length > 0) return posts;
  } catch {
    // Graceful fallback when DATABASE_URL is absent
  }

  // Fallback to verified local blog entries if DB is empty/offline
  let fallback = blogPostsData.map((b, idx) => ({
    id: `static-blog-${idx}`,
    legacyId: null,
    title: b.title,
    slug: b.slug,
    author: b.author || 'INK IT Editorial Team',
    excerpt: b.summary,
    content: b.content,
    thumbnailImage: null,
    mainImage: null,
    readingTime: b.readTime || '5 min read',
    isFeatured: Boolean(b.featured || idx === 0),
    status: ContentStatus.PUBLISHED,
    publishDate: b.date ? new Date(b.date) : new Date('2025-01-15'),
    categoryId: null,
    categoryName: b.category,
    tags: b.tags || [],
    metaTitle: b.title,
    metaDescription: b.summary,
    views: 0,
    displayOrder: idx,
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15'),
  }));

  if (options?.category && options.category !== 'All') {
    fallback = fallback.filter((p) => p.categoryName === options.category);
  }
  if (options?.tag) {
    fallback = fallback.filter((p) => p.tags.includes(options.tag!));
  }
  if (options?.search) {
    const q = options.search.toLowerCase();
    fallback = fallback.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.excerpt || '').toLowerCase().includes(q)
    );
  }
  if (options?.limit) {
    fallback = fallback.slice(0, options.limit);
  }
  return fallback;
}

export async function getBlogPostBySlug(slug: string) {
  try {
    const post = await prisma.blogPost.findUnique({
      where: { slug },
    });
    if (post) return post;
  } catch {
    // Graceful fallback
  }

  const fallback = await getPublishedBlogPosts();
  return fallback.find((p) => p.slug === slug) ?? null;
}

export async function getBlogCategories() {
  try {
    const categories = await prisma.blogCategory.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    if (categories.length > 0) return categories;
  } catch {
    // Graceful fallback
  }

  return staticBlogCategories.map((name, idx) => ({
    id: `static-cat-${idx}`,
    legacyId: null,
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    description: null,
    displayOrder: idx,
    isActive: true,
  }));
}

export async function getPublishedCaseStudies(options?: {
  category?: string;
  industry?: string;
  featuredOnly?: boolean;
  limit?: number;
}) {
  try {
    const where: Record<string, unknown> = {
      status: ContentStatus.PUBLISHED,
    };

    if (options?.category && options.category !== 'All') {
      where.category = options.category;
    }
    if (options?.industry && options.industry !== 'All') {
      where.industry = options.industry;
    }
    if (options?.featuredOnly) {
      where.isFeatured = true;
    }

    const studies = await prisma.caseStudy.findMany({
      where,
      orderBy: [
        { isFeatured: 'desc' },
        { displayOrder: 'asc' },
        { createdAt: 'desc' },
      ],
      take: options?.limit,
    });
    if (studies && studies.length > 0) {
      return studies;
    }
  } catch {
    // Fallback to static verified case studies
  }

  let fallback = caseStudiesData.map((cs, idx) => ({
    id: `static-cs-${idx}`,
    legacyId: null,
    title: cs.title,
    slug: cs.slug,
    client: cs.client,
    industry: cs.industry,
    region: cs.region || 'Australia',
    category: cs.categoryLabel || cs.category,
    clientOverview: cs.summary,
    challenges: cs.challenge,
    solution: cs.solution,
    modulesDeployed: Array.isArray(cs.modulesDeployed) ? cs.modulesDeployed.join(', ') : '',
    outcome: Array.isArray(cs.outcomes) ? cs.outcomes.join(', ') : '',
    results: JSON.stringify(cs.results || []),
    technologies: cs.technologies || [],
    thumbnailImage: cs.thumbnailImage || null,
    mainImage: cs.mainImage || null,
    pdfUrl: cs.remotePdfUrl || null,
    isFeatured: Boolean(cs.featured),
    status: ContentStatus.PUBLISHED,
    displayOrder: idx,
    likes: 0,
    metaTitle: cs.title,
    metaDescription: cs.summary,
    publishedDate: new Date('2025-06-01'),
    createdAt: new Date('2025-06-01'),
    updatedAt: new Date('2025-06-01'),
  }));

  if (options?.category && options.category !== 'All') {
    fallback = fallback.filter((c) => c.category === options.category);
  }
  if (options?.industry && options.industry !== 'All') {
    fallback = fallback.filter((c) => c.industry === options.industry);
  }
  if (options?.featuredOnly) {
    fallback = fallback.filter((c) => c.isFeatured);
  }
  if (options?.limit) {
    fallback = fallback.slice(0, options.limit);
  }

  return fallback;
}

export async function getCaseStudyBySlug(slug: string) {
  try {
    const study = await prisma.caseStudy.findUnique({
      where: { slug },
    });
    if (study) return study;
  } catch {
    // Graceful fallback
  }

  const all = await getPublishedCaseStudies();
  return all.find((cs) => cs.slug === slug) ?? null;
}

export async function getGalleryItems() {
  try {
    return await prisma.galleryItem.findMany({
      where: { enable: true },
      orderBy: { displayOrder: 'asc' },
    });
  } catch {
    return [];
  }
}

export async function getLifeAtInkitEvents() {
  try {
    return await prisma.lifeAtInkit.findMany({
      where: { enable: true },
      orderBy: { eventDateTime: 'desc' },
    });
  } catch {
    return [];
  }
}

export async function getPublishedTestimonials(options?: {
  featuredOnly?: boolean;
  limit?: number;
}): Promise<TestimonialDTO[]> {
  try {
    const where: Record<string, unknown> = {
      status: ContentStatus.PUBLISHED,
    };
    if (options?.featuredOnly) {
      where.isFeatured = true;
    }

    const rows = await prisma.testimonialItem.findMany({
      where,
      orderBy: [{ isFeatured: 'desc' }, { displayOrder: 'asc' }, { createdAt: 'desc' }],
      take: options?.limit,
    });

    if (rows.length > 0) {
      return rows.map((r) => ({
        id: r.id,
        client: r.client,
        role: r.role,
        quoteTitle: r.quoteTitle,
        quote: r.quote,
        author: r.author,
        company: r.company,
        avatar: r.avatar,
        rating: r.rating,
        isFeatured: r.isFeatured,
      }));
    }
  } catch {
    // Graceful fallback
  }

  return STATIC_TESTIMONIALS.slice(0, options?.limit).map((t) => ({
    id: t.id,
    client: t.client,
    role: t.role,
    quoteTitle: t.quoteTitle,
    quote: t.quote,
    author: t.client,
    company: t.client,
    avatar: null,
    rating: 5,
    isFeatured: true,
  }));
}

export async function getSiteConfig(): Promise<SiteConfigDTO> {
  await connection();
  const settingsMap: Record<string, string> = {};
  let announcements: AnnouncementDTO[] = [];

  try {
    const now = new Date();
    const [settingsRows, activeAnnouncements] = await Promise.all([
      prisma.siteSetting.findMany({
        where: {
          key: {
            in: ['company_name', 'tagline', 'contact_email', 'phone', 'address', 'clean_core'],
          },
        },
      }),
      prisma.announcement.findMany({
        where: {
          isActive: true,
          AND: [
            { OR: [{ startDate: null }, { startDate: { lte: now } }] },
            { OR: [{ endDate: null }, { endDate: { gte: now } }] },
          ],
        },
        orderBy: { createdAt: 'desc' },
        take: 3,
      }),
    ]);

    for (const s of settingsRows) {
      settingsMap[s.key] = s.value;
    }

    announcements = activeAnnouncements.map((a) => ({
      id: a.id,
      title: a.badgeText || 'Announcement',
      content: a.message,
      type: a.type,
      link: a.link,
      linkText: a.linkText,
    }));
  } catch {
    // Fallback to verified company defaults
  }

  return {
    companyName: settingsMap.company_name || COMPANY_FACTS.name,
    tagline: settingsMap.tagline || COMPANY_FACTS.tagline,
    contactEmail: settingsMap.contact_email || 'info@inkitsolutions.com.au',
    phone: settingsMap.phone || OFFICES[0]?.phone || '+61 487 729 887',
    address: settingsMap.address || OFFICES[0]?.address || 'Melbourne, VIC, Australia',
    cleanCoreNote:
      settingsMap.clean_core ||
      'SAP Clean-Core Delivery & Side-by-Side SAP BTP Extensibility',
    offices: OFFICES,
    accreditations: ACCREDITATIONS,
    credentials: VERIFIED_CREDENTIALS,
    announcements,
  };
}

export async function getHomepageData() {
  const [services, caseStudies, blogPosts, testimonials, siteConfig] = await Promise.all([
    getAllServicesEnriched(),
    getPublishedCaseStudies({ limit: 6 }),
    getPublishedBlogPosts({ limit: 6 }),
    getPublishedTestimonials({ featuredOnly: true, limit: 6 }),
    getSiteConfig(),
  ]);

  return {
    services,
    serviceCategories: staticServiceCategories,
    families: CAPABILITY_FAMILIES,
    caseStudies: caseStudies.map((cs) => ({
      id: cs.id,
      title: cs.title,
      slug: cs.slug,
      client: cs.client,
      industry: cs.industry,
      region: cs.region,
      category: cs.category,
      clientOverview: cs.clientOverview,
      modulesDeployed: cs.modulesDeployed,
      outcome: cs.outcome,
      results: parseJsonArray<CaseStudyResultMetric>(cs.results),
      technologies: cs.technologies,
      thumbnailImage: cs.thumbnailImage,
      mainImage: cs.mainImage,
      isFeatured: cs.isFeatured,
    })),
    blogPosts: blogPosts.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      categoryName: p.categoryName,
      publishDate: p.publishDate ? new Date(p.publishDate).toISOString() : null,
      readTime: p.readingTime || null,
      authorName: p.author || null,
      thumbnailImage: p.thumbnailImage,
      isFeatured: p.isFeatured,
      tags: p.tags,
    })),
    testimonials,
    siteConfig,
    company: COMPANY_FACTS,
    trustSignals,
    milestones: MILESTONES,
    clients: VERIFIED_CLIENTS,
    products: productsData,
    sapActivateStages: SAP_ACTIVATE_STAGES,
  };
}
