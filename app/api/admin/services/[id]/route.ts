import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const service = await prisma.serviceItem.findUnique({ where: { id } });
  if (!service) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(service);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (
    !session ||
    !roleHasPermission(session.user.role, [AdminRole.MARKETING_ADMIN, AdminRole.CONTENT_ADMIN])
  ) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  try {
    const body = await req.json();
    const updated = await prisma.serviceItem.update({
      where: { id },
      data: {
        title: body.title,
        slug: body.slug,
        familyId: body.familyId,
        tagline: body.tagline ?? undefined,
        vendor: body.vendor ?? undefined,
        shortDescription: body.shortDescription,
        fullDescription: body.fullDescription,
        featuredImage: body.featuredImage ?? undefined,
        icon: body.icon ?? undefined,
        category: body.category,
        technologies: Array.isArray(body.technologies) ? body.technologies : [],
        benefits: Array.isArray(body.benefits) ? body.benefits : [],
        features: Array.isArray(body.features) ? body.features : [],
        businessProblems: Array.isArray(body.businessProblems) ? body.businessProblems : [],
        targetIndustries: Array.isArray(body.targetIndustries) ? body.targetIndustries : [],
        integrationPillars: Array.isArray(body.integrationPillars) ? body.integrationPillars : [],
        architectureModules: Array.isArray(body.architectureModules)
          ? body.architectureModules
          : undefined,
        faqs: Array.isArray(body.faqs) ? body.faqs : undefined,
        relatedCaseStudySlugs: Array.isArray(body.relatedCaseStudySlugs)
          ? body.relatedCaseStudySlugs
          : [],
        relatedPackageSlugs: Array.isArray(body.relatedPackageSlugs)
          ? body.relatedPackageSlugs
          : [],
        seoTitle: body.seoTitle ?? undefined,
        seoDescription: body.seoDescription ?? undefined,
        ogImage: body.ogImage ?? undefined,
        status: body.status as ContentStatus,
      },
    });

    await prisma.adminAuditLog
      .create({
        data: {
          userId: session.user.id,
          action: 'UPDATE',
          entityType: 'ServiceItem',
          entityId: id,
          details: { title: updated.title, slug: updated.slug },
        },
      })
      .catch(() => {});

    return NextResponse.json(updated);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update service';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.MARKETING_ADMIN])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  try {
    await prisma.serviceItem.delete({ where: { id } });
    await prisma.adminAuditLog
      .create({
        data: {
          userId: session.user.id,
          action: 'DELETE',
          entityType: 'ServiceItem',
          entityId: id,
        },
      })
      .catch(() => {});
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete service';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
