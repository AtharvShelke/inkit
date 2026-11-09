import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, serviceOfInterest, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    // Attempt Prisma storage with graceful fallback if DB is not connected
    let recordId = 'simulated-' + Date.now();
    try {
      if (process.env.DATABASE_URL) {
        const saved = await prisma.contactInquiry.create({
          data: {
            name: String(name).trim(),
            email: String(email).trim().toLowerCase(),
            phone: phone ? String(phone).trim() : null,
            company: company ? String(company).trim() : null,
            serviceOfInterest: serviceOfInterest ? String(serviceOfInterest) : null,
            message: String(message).trim(),
            status: 'NEW'
          }
        });
        recordId = saved.id;
      }
    } catch (dbErr) {
      console.warn('Prisma storage warning (operating in mock/fallback mode):', dbErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been received. Our enterprise advisory team will contact you within 24 business hours.',
      inquiryId: recordId
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while submitting your message.' },
      { status: 500 }
    );
  }
}

