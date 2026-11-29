import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const study = await prisma.caseStudy.findUnique({ where: { id } });
  if (!study) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(study);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN, AdminRole.EDITOR])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  try {
    const body = await req.json();
    const updated = await prisma.caseStudy.update({
      where: { id },
      data: {
        title: body.title,
        slug: body.slug,
        client: body.client,
        category: body.category,
        industry: body.industry,
        region: body.region ?? undefined,
        publishedDate: body.publishedDate ? new Date(body.publishedDate) : null,
        clientOverview: body.clientOverview,
        challenges: body.challenges,
        solution: body.solution,
        outcome: body.outcome,
        modulesDeployed: body.modulesDeployed,
        results: Array.isArray(body.results) ? body.results : undefined,
        technologies: Array.isArray(body.technologies) ? body.technologies : [],
        isFeatured: typeof body.isFeatured === 'boolean' ? body.isFeatured : undefined,
        pdfUrl: body.pdfUrl,
        mainImage: body.mainImage,
        thumbnailImage: body.thumbnailImage,
        status: body.status as ContentStatus,
      },
    });

    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'UPDATE',
        entityType: 'CaseStudy',
        entityId: id,
        details: { title: updated.title },
      },
    }).catch(() => {});

    return NextResponse.json(updated);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update case study';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  try {
    await prisma.caseStudy.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete case study';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

