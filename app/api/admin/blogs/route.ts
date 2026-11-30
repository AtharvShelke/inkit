import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole, ContentStatus } from '@prisma/client';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search');
  const status = searchParams.get('status');

  const where: any = {};
  if (status && status !== 'ALL') {
    where.status = status as ContentStatus;
  }
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { slug: { contains: search, mode: 'insensitive' } },
    ];
  }

  const blogs = await prisma.blogPost.findMany({
    where,
    orderBy: { publishDate: 'desc' },
  });

  return NextResponse.json(blogs);
}

export async function POST(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN, AdminRole.EDITOR])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { title, slug, excerpt, content, categoryName, tags, thumbnailImage, mainImage, isFeatured, status } = body;

    if (!title || !slug) {
      return NextResponse.json({ error: 'Title and slug are required' }, { status: 400 });
    }

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        excerpt: excerpt || title,
        content: content || '',
        categoryName,
        tags: Array.isArray(tags) ? tags : [],
        thumbnailImage,
        mainImage,
        isFeatured: Boolean(isFeatured),
        status: status || ContentStatus.DRAFT,
      },
    });

    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'CREATE',
        entityType: 'BlogPost',
        entityId: post.id,
        details: { title: post.title, slug: post.slug },
      },
    }).catch(() => {});

    return NextResponse.json(post);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

