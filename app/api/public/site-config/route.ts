import { NextResponse } from 'next/server';
import { getSiteConfig } from '@/lib/content';

export async function GET() {
  try {
    const config = await getSiteConfig();
    return NextResponse.json(config);
  } catch (err) {
    console.error('Failed to fetch site config:', err);
    return NextResponse.json({ error: 'Failed to fetch site config' }, { status: 500 });
  }
}
