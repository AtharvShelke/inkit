import { NextRequest, NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const type = searchParams.get('type');

  try {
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
    unstable_rethrow(err);
    console.error('Failed to fetch life at inkit:', err);
    return NextResponse.json({ error: 'Failed to fetch life at inkit' }, { status: 500 });
  }
}
