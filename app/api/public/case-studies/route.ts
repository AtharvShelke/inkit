import { NextRequest, NextResponse } from 'next/server';
import { getPublishedCaseStudies } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const category = searchParams.get('category') || undefined;
    const industry = searchParams.get('industry') || undefined;
    const featured = searchParams.get('featured') === 'true';

    const studies = await getPublishedCaseStudies({
      category,
      industry,
      featuredOnly: featured,
    });

    return NextResponse.json(studies);
  } catch (err) {
    console.error('Failed to fetch case studies:', err);
    return NextResponse.json({ error: 'Failed to fetch case studies' }, { status: 500 });
  }
}
