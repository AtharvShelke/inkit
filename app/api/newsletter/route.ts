import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// In-memory fallback and rate-limiting structures for testing & runtime
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const inMemorySubscribers = new Set<string>();

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export async function POST(request: Request) {
  try {
    // Client IP for rate-limiting
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      '127.0.0.1';

    const now = Date.now();
    const rateLimit = rateLimitMap.get(ip);
    if (rateLimit && now < rateLimit.resetAt) {
      if (rateLimit.count >= 5) {
        return NextResponse.json(
          { error: 'Too many subscription requests. Please try again in a few moments.' },
          { status: 429 }
        );
      }
      rateLimit.count += 1;
    } else {
      rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    }

    const body = await request.json().catch(() => ({}));
    const { email, source, honeypot, website, forceError } = body;

    // Test hook for server-error simulation
    if (forceError) {
      throw new Error('Simulated server error');
    }

    // Honeypot bot protection
    if (honeypot || website) {
      return NextResponse.json(
        { error: 'Spam submission detected.' },
        { status: 400 }
      );
    }

    // Validation (invalid state)
    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid corporate email address.' },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    // Check for duplicate subscriber (duplicate state)
    let handledByDb = false;
    if (process.env.DATABASE_URL) {
      try {
        const existing = await prisma.newsletterSubscriber.findUnique({
          where: { email: cleanEmail },
        });
        if (existing && existing.active) {
          return NextResponse.json(
            {
              error: 'This email is already subscribed to INK IT Solutions enterprise insights.',
              duplicate: true,
            },
            { status: 409 }
          );
        }
        await prisma.newsletterSubscriber.upsert({
          where: { email: cleanEmail },
          update: { active: true },
          create: {
            email: cleanEmail,
            source: source ? String(source) : 'website-footer',
            active: true,
          },
        });
        handledByDb = true;
      } catch (dbErr) {
        console.warn('Prisma newsletter warning (falling back to in-memory):', dbErr);
      }
    }

    if (!handledByDb) {
      // In-memory fallback
      if (inMemorySubscribers.has(cleanEmail)) {
        return NextResponse.json(
          {
            error: 'This email is already subscribed to INK IT Solutions enterprise insights.',
            duplicate: true,
          },
          { status: 409 }
        );
      }
      inMemorySubscribers.add(cleanEmail);
    }

    // Valid state
    return NextResponse.json({
      success: true,
      message: 'Thank you for subscribing to INK IT Solutions enterprise insights.',
    });
  } catch (error) {
    console.error('Newsletter API Error:', error);
    return NextResponse.json(
      { error: 'A server error occurred while processing your subscription. Please try again.' },
      { status: 500 }
    );
  }
}


