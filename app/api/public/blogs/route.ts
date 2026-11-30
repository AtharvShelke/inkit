import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getPublishedBlogPosts, getBlogCategories } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const category = searchParams.get('category') || undefined;
    const search = searchParams.get('search') || undefined;
    const tag = searchParams.get('tag') || undefined;

    const [posts, categories] = await Promise.all([
      getPublishedBlogPosts({ category, search, tag }),
      getBlogCategories(),
    ]);

    let tags: Array<{ id: string; name: string; slug: string }> = [];
    try {
      tags = await prisma.blogTag.findMany({
        orderBy: { name: 'asc' },
        take: 30,
      });
    } catch {
      tags = [];
    }

    return NextResponse.json({ posts, categories, tags });
  } catch (err) {
    console.error('Failed to fetch blogs:', err);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}
