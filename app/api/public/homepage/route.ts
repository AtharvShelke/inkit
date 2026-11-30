import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';
import { getHomepageData } from '@/lib/content';

export async function GET() {
  try {
    const payload = await getHomepageData();
    return NextResponse.json(payload);
  } catch (err) {
    unstable_rethrow(err);
    console.error('Failed to fetch homepage payload:', err);
    return NextResponse.json({ error: 'Failed to fetch homepage payload' }, { status: 500 });
  }
}
