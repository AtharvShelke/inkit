import { NextRequest, NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';
import { getPublishedCaseStudies } from '@/lib/content';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const category = searchParams.get('category') || undefined;
  const industry = searchParams.get('industry') || undefined;
  const featured = searchParams.get('featured') === 'true';

  try {
    const studies = await getPublishedCaseStudies({
      category,
      industry,
      featuredOnly: featured,
    });

    return NextResponse.json(studies);
  } catch (err) {
    unstable_rethrow(err);
    console.error('Failed to fetch case studies:', err);
    return NextResponse.json({ error: 'Failed to fetch case studies' }, { status: 500 });
  }
}
