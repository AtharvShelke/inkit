import { NextRequest, NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';
import { getPublishedTestimonials } from '@/lib/content';

export async function GET(req: NextRequest) {
  const featured = req.nextUrl.searchParams.get('featured') === 'true';
  const limitParam = req.nextUrl.searchParams.get('limit');
  const limit = limitParam ? Number(limitParam) : undefined;

  try {
    const testimonials = await getPublishedTestimonials({
      featuredOnly: featured,
      limit: Number.isFinite(limit) ? limit : undefined,
    });

    return NextResponse.json(testimonials);
  } catch (err) {
    unstable_rethrow(err);
    console.error('Failed to fetch testimonials:', err);
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}
