import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export async function GET() {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const services = await prisma.serviceItem.findMany({
    orderBy: { displayOrder: 'asc' },
  });
  return NextResponse.json(services);
}

export async function POST(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (
    !session ||
    !roleHasPermission(session.user.role, [AdminRole.MARKETING_ADMIN, AdminRole.CONTENT_ADMIN])
  ) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const {
      title,
      slug,
      familyId,
      tagline,
      vendor,
      shortDescription,
      fullDescription,
      featuredImage,
      icon,
      category,
      technologies,
      benefits,
      features,
      businessProblems,
      targetIndustries,
      integrationPillars,
      architectureModules,
      faqs,
      relatedCaseStudySlugs,
      relatedPackageSlugs,
      seoTitle,
      seoDescription,
      ogImage,
      status,
    } = body;

    const count = await prisma.serviceItem.count();
    const service = await prisma.serviceItem.create({
      data: {
        title,
        slug,
        familyId,
        tagline: tagline || null,
        vendor: vendor || null,
        shortDescription,
        fullDescription: fullDescription || null,
        featuredImage: featuredImage || null,
        icon: icon || null,
        category: category || null,
        technologies: Array.isArray(technologies) ? technologies : [],
        benefits: Array.isArray(benefits) ? benefits : [],
        features: Array.isArray(features) ? features : [],
        businessProblems: Array.isArray(businessProblems) ? businessProblems : [],
        targetIndustries: Array.isArray(targetIndustries) ? targetIndustries : [],
        integrationPillars: Array.isArray(integrationPillars) ? integrationPillars : [],
        architectureModules: Array.isArray(architectureModules) ? architectureModules : undefined,
        faqs: Array.isArray(faqs) ? faqs : undefined,
        relatedCaseStudySlugs: Array.isArray(relatedCaseStudySlugs) ? relatedCaseStudySlugs : [],
        relatedPackageSlugs: Array.isArray(relatedPackageSlugs) ? relatedPackageSlugs : [],
        seoTitle: seoTitle || null,
        seoDescription: seoDescription || null,
        ogImage: ogImage || null,
        status: (status as ContentStatus) || ContentStatus.PUBLISHED,
        displayOrder: count + 1,
      },
    });

    await prisma.adminAuditLog
      .create({
        data: {
          userId: session.user.id,
          action: 'CREATE',
          entityType: 'ServiceItem',
          entityId: service.id,
          details: { title: service.title, slug: service.slug },
        },
      })
      .catch(() => {});

    return NextResponse.json(service);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create service';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
