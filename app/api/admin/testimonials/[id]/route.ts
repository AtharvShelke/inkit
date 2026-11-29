import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (
    !session ||
    !roleHasPermission(session.user.role, [
      AdminRole.CONTENT_ADMIN,
      AdminRole.MARKETING_ADMIN,
      AdminRole.EDITOR,
    ])
  ) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  try {
    const body = await req.json();
    const updated = await prisma.testimonialItem.update({
      where: { id },
      data: {
        client: body.client,
        role: body.role,
        quoteTitle: body.quoteTitle,
        quote: body.quote,
        author: body.author ?? null,
        company: body.company ?? body.client ?? null,
        avatar: body.avatar ?? null,
        rating: Number(body.rating) || 5,
        isFeatured: typeof body.isFeatured === 'boolean' ? body.isFeatured : undefined,
        status: body.status as ContentStatus,
      },
    });

    await prisma.adminAuditLog
      .create({
        data: {
          userId: session.user.id,
          action: 'UPDATE',
          entityType: 'TestimonialItem',
          entityId: id,
          details: { client: updated.client },
        },
      })
      .catch(() => {});

    return NextResponse.json(updated);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update testimonial';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (
    !session ||
    !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN, AdminRole.MARKETING_ADMIN])
  ) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  try {
    await prisma.testimonialItem.delete({ where: { id } });
    await prisma.adminAuditLog
      .create({
        data: {
          userId: session.user.id,
          action: 'DELETE',
          entityType: 'TestimonialItem',
          entityId: id,
        },
      })
      .catch(() => {});
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete testimonial';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
