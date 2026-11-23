import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ContentStatus } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const category = searchParams.get('category');

    const where: any = {
      status: ContentStatus.PUBLISHED,
    };

    if (category && category !== 'All') {
      where.category = category;
    }

    const studies = await prisma.caseStudy.findMany({
      where,
      orderBy: [
        { isFeatured: 'desc' },
        { displayOrder: 'asc' },
        { createdAt: 'desc' },
      ],
    });

    return NextResponse.json(studies);
  } catch (err: any) {
    console.error('Failed to fetch case studies:', err);
    return NextResponse.json({ error: 'Failed to fetch case studies' }, { status: 500 });
  }
}
