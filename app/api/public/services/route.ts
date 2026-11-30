import { NextRequest, NextResponse } from 'next/server';
import { getAllServicesEnriched, getServiceBySlugFromCMS } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const slug = sp.get('slug');
    if (slug) {
      const service = await getServiceBySlugFromCMS(slug);
      if (!service) {
        return NextResponse.json({ error: 'Service not found' }, { status: 404 });
      }
      return NextResponse.json(service);
    }

    const services = await getAllServicesEnriched({
      familyId: sp.get('family') || undefined,
      category: sp.get('category') || undefined,
      vendor: sp.get('vendor') || undefined,
      search: sp.get('search') || undefined,
    });

    return NextResponse.json(services);
  } catch (err) {
    console.error('Failed to fetch services:', err);
    return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 });
  }
}
