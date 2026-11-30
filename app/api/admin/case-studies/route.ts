import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search');
  const where = search
    ? {
        OR: [
          { title: { contains: search, mode: 'insensitive' as const } },
          { client: { contains: search, mode: 'insensitive' as const } },
        ],
      }
    : {};

  const studies = await prisma.caseStudy.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(studies);
}

export async function POST(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN, AdminRole.EDITOR])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const {
      title,
      slug,
      client,
      category,
      industry,
      region,
      publishedDate,
      clientOverview,
      challenges,
      solution,
      outcome,
      modulesDeployed,
      results,
      technologies,
      isFeatured,
      pdfUrl,
      mainImage,
      thumbnailImage,
      status,
    } = body;

    const study = await prisma.caseStudy.create({
      data: {
        title,
        slug,
        client,
        category,
        industry,
        region: region || null,
        publishedDate: publishedDate ? new Date(publishedDate) : null,
        clientOverview,
        challenges,
        solution,
        outcome,
        modulesDeployed,
        results: Array.isArray(results) ? results : undefined,
        technologies: Array.isArray(technologies) ? technologies : [],
        isFeatured: Boolean(isFeatured),
        pdfUrl,
        mainImage,
        thumbnailImage,
        status: status || ContentStatus.PUBLISHED,
      },
    });

    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'CREATE',
        entityType: 'CaseStudy',
        entityId: study.id,
        details: { title: study.title },
      },
    }).catch(() => {});

    return NextResponse.json(study);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create case study';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

