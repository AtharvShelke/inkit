import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const services = await prisma.serviceItem.findMany({
    orderBy: { displayOrder: 'asc' },
  });
  return NextResponse.json(services);
}

export async function POST(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.MARKETING_ADMIN, AdminRole.CONTENT_ADMIN])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { title, slug, familyId, shortDescription, fullDescription, category, technologies, benefits, features, status } = body;

    const count = await prisma.serviceItem.count();
    const service = await prisma.serviceItem.create({
      data: {
        title,
        slug,
        familyId,
        shortDescription,
        fullDescription,
        category,
        technologies: Array.isArray(technologies) ? technologies : [],
        benefits: Array.isArray(benefits) ? benefits : [],
        features: Array.isArray(features) ? features : [],
        status: status || ContentStatus.PUBLISHED,
        displayOrder: count + 1,
      },
    });

    return NextResponse.json(service);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
