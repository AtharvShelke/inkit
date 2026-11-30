import { NextRequest, NextResponse } from 'next/server';
import { getPublishedTestimonials } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const featured = req.nextUrl.searchParams.get('featured') === 'true';
    const limitParam = req.nextUrl.searchParams.get('limit');
    const limit = limitParam ? Number(limitParam) : undefined;

    const testimonials = await getPublishedTestimonials({
      featuredOnly: featured,
      limit: Number.isFinite(limit) ? limit : undefined,
    });

    return NextResponse.json(testimonials);
  } catch (err) {
    console.error('Failed to fetch testimonials:', err);
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}
