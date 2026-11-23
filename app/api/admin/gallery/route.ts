import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole } from '@prisma/client';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const items = await prisma.galleryItem.findMany({
    orderBy: { displayOrder: 'asc' },
  });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN, AdminRole.EDITOR])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { eventName, category, galleryImages, thumbnailImage, caption, enable } = body;

    const count = await prisma.galleryItem.count();
    const item = await prisma.galleryItem.create({
      data: {
        eventName,
        category: category || 'Corporate Celebrations & Culture',
        galleryImages: Array.isArray(galleryImages) ? galleryImages : [],
        thumbnailImage: thumbnailImage || (Array.isArray(galleryImages) && galleryImages[0]) || null,
        caption,
        enable: enable !== false,
        displayOrder: count + 1,
      },
    });

    return NextResponse.json(item);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

