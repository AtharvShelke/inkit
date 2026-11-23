import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search');
  const where: any = {};
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { client: { contains: search, mode: 'insensitive' } },
    ];
  }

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
    const { title, slug, client, category, industry, clientOverview, challenges, solution, outcome, modulesDeployed, pdfUrl, mainImage, thumbnailImage, status } = body;

    const study = await prisma.caseStudy.create({
      data: {
        title,
        slug,
        client,
        category,
        industry,
        clientOverview,
        challenges,
        solution,
        outcome,
        modulesDeployed,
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
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

