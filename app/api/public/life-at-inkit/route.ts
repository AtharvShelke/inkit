import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const type = searchParams.get('type');

    const where: any = {
      enable: true,
    };

    if (type && type !== 'All') {
      where.eventType = type;
    }

    const events = await prisma.lifeAtInkit.findMany({
      where,
      orderBy: { eventDateTime: 'desc' },
    });

    return NextResponse.json(events);
  } catch (err: any) {
    console.error('Failed to fetch life at inkit:', err);
    return NextResponse.json({ error: 'Failed to fetch life at inkit' }, { status: 500 });
  }
}
