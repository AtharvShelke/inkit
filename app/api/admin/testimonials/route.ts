import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export async function GET() {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const items = await prisma.testimonialItem.findMany({
    orderBy: [{ isFeatured: 'desc' }, { displayOrder: 'asc' }, { createdAt: 'desc' }],
  });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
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

  try {
    const body = await req.json();
    const count = await prisma.testimonialItem.count();
    const item = await prisma.testimonialItem.create({
      data: {
        client: body.client,
        role: body.role || 'Enterprise Client',
        quoteTitle: body.quoteTitle,
        quote: body.quote,
        author: body.author || null,
        company: body.company || body.client || null,
        avatar: body.avatar || null,
        rating: Number(body.rating) || 5,
        isFeatured: body.isFeatured !== false,
        displayOrder: count + 1,
        status: (body.status as ContentStatus) || ContentStatus.PUBLISHED,
      },
    });

    await prisma.adminAuditLog
      .create({
        data: {
          userId: session.user.id,
          action: 'CREATE',
          entityType: 'TestimonialItem',
          entityId: item.id,
          details: { client: item.client, quoteTitle: item.quoteTitle },
        },
      })
      .catch(() => {});

    return NextResponse.json(item);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create testimonial';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
