import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ContentStatus } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const tag = searchParams.get('tag');

    const where: any = {
      status: ContentStatus.PUBLISHED,
    };

    if (category && category !== 'All') {
      where.categoryName = category;
    }

    if (tag) {
      where.tags = { has: tag };
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [posts, categories, tags] = await Promise.all([
      prisma.blogPost.findMany({
        where,
        orderBy: [
          { isFeatured: 'desc' },
          { displayOrder: 'asc' },
          { publishDate: 'desc' },
        ],
      }),
      prisma.blogCategory.findMany({
        where: { isActive: true },
        orderBy: { displayOrder: 'asc' },
      }),
      prisma.blogTag.findMany({
        orderBy: { name: 'asc' },
        take: 30,
      }),
    ]);

    return NextResponse.json({ posts, categories, tags });
  } catch (err: any) {
    console.error('Failed to fetch blogs:', err);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}
