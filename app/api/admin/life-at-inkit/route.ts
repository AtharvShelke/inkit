import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole } from '@prisma/client';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const events = await prisma.lifeAtInkit.findMany({
    orderBy: { eventDateTime: 'desc' },
  });
  return NextResponse.json(events);
}

export async function POST(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN, AdminRole.EDITOR])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { title, slug, eventType, shortDescription, longDescription, location, eventDateTime, thumbnailImage, mainImage, galleryImages, enable } = body;

    const event = await prisma.lifeAtInkit.create({
      data: {
        title,
        slug,
        eventType,
        shortDescription,
        longDescription,
        location,
        eventDateTime: eventDateTime ? new Date(eventDateTime) : new Date(),
        thumbnailImage,
        mainImage,
        galleryImages: Array.isArray(galleryImages) ? galleryImages : [],
        enable: enable !== false,
      },
    });

    return NextResponse.json(event);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

