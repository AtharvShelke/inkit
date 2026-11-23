import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const items = await prisma.galleryItem.findMany({
      where: { enable: true },
      orderBy: { displayOrder: 'asc' },
    });
    return NextResponse.json(items);
  } catch (err: any) {
    console.error('Failed to fetch gallery items:', err);
    return NextResponse.json({ error: 'Failed to fetch gallery items' }, { status: 500 });
  }
}
