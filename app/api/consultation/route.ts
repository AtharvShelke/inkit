import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, jobTitle, solutionArea, preferredDate, timezone, notes } = body;

    if (!name || !email || !company || !solutionArea) {
      return NextResponse.json(
        { error: 'Name, corporate email, company, and solution area are required.' },
        { status: 400 }
      );
    }

    let bookingId = 'cons-' + Date.now();
    try {
      if (process.env.DATABASE_URL) {
        const saved = await prisma.consultationBooking.create({
          data: {
            name: String(name).trim(),
            email: String(email).trim().toLowerCase(),
            company: String(company).trim(),
            jobTitle: jobTitle ? String(jobTitle).trim() : null,
            solutionArea: String(solutionArea),
            preferredDate: preferredDate ? String(preferredDate) : null,
            timezone: timezone ? String(timezone) : null,
            notes: notes ? String(notes).trim() : null,
            status: 'CONFIRMED'
          }
        });
        bookingId = saved.id;
      }
    } catch (dbErr) {
      console.warn('Prisma consultation warning:', dbErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Consultation session requested. Our Managing Enterprise Architect will send calendar invites shortly.',
      bookingId
    });
  } catch (error) {
    console.error('Consultation API Error:', error);
    return NextResponse.json(
      { error: 'Unable to schedule consultation at this time.' },
      { status: 500 }
    );
  }
}

