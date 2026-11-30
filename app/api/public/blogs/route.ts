import { NextRequest, NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getPublishedBlogPosts, getBlogCategories } from '@/lib/content';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const category = searchParams.get('category') || undefined;
  const search = searchParams.get('search') || undefined;
  const tag = searchParams.get('tag') || undefined;

  try {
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
    unstable_rethrow(err);
    console.error('Failed to fetch blogs:', err);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}
