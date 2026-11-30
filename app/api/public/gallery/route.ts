import { NextRequest, NextResponse } from 'next/server';
import { getGalleryItems, getLifeAtInkitEvents } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const mode = req.nextUrl.searchParams.get('mode');
    if (mode === 'unified') {
      const [photos, albums] = await Promise.all([getGalleryItems(), getLifeAtInkitEvents()]);
      return NextResponse.json({ photos, albums });
    }

    const items = await getGalleryItems();
    return NextResponse.json(items);
  } catch (err) {
    console.error('Failed to fetch gallery items:', err);
    return NextResponse.json({ error: 'Failed to fetch gallery items' }, { status: 500 });
  }
}
