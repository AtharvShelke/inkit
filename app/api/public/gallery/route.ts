import { NextRequest, NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';
import { getGalleryItems, getLifeAtInkitEvents } from '@/lib/content';

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get('mode');

  try {
    if (mode === 'unified') {
      const [photos, albums] = await Promise.all([getGalleryItems(), getLifeAtInkitEvents()]);
      return NextResponse.json({ photos, albums });
    }

    const items = await getGalleryItems();
    return NextResponse.json(items);
  } catch (err) {
    unstable_rethrow(err);
    console.error('Failed to fetch gallery items:', err);
    return NextResponse.json({ error: 'Failed to fetch gallery items' }, { status: 500 });
  }
}
