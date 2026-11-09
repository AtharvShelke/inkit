import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, source } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    try {
      if (process.env.DATABASE_URL) {
        await prisma.newsletterSubscriber.upsert({
          where: { email: String(email).trim().toLowerCase() },
          update: { active: true },
          create: {
            email: String(email).trim().toLowerCase(),
            source: source ? String(source) : 'website-footer',
            active: true
          }
        });
      }
    } catch (dbErr) {
      console.warn('Prisma newsletter warning:', dbErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Subscribed successfully to INK IT Solutions enterprise insights.'
    });
  } catch (error) {
    console.error('Newsletter API Error:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe at this time.' },
      { status: 500 }
    );
  }
}

