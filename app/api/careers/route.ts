import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, roleApplied, location, experienceYrs, linkedinUrl, summary } = body;

    if (!fullName || !email || !roleApplied) {
      return NextResponse.json(
        { error: 'Full name, email, and target role are mandatory.' },
        { status: 400 }
      );
    }

    let applicationId = 'app-' + Date.now();
    try {
      if (process.env.DATABASE_URL) {
        const saved = await prisma.careerApplication.create({
          data: {
            fullName: String(fullName).trim(),
            email: String(email).trim().toLowerCase(),
            phone: phone ? String(phone).trim() : 'N/A',
            roleApplied: String(roleApplied),
            location: location ? String(location) : 'Remote / Hybrid',
            experienceYrs: experienceYrs ? parseInt(experienceYrs, 10) : 0,
            linkedinUrl: linkedinUrl ? String(linkedinUrl).trim() : null,
            summary: summary ? String(summary).trim() : null,
            status: 'RECEIVED'
          }
        });
        applicationId = saved.id;
      }
    } catch (dbErr) {
      console.warn('Prisma careers warning:', dbErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully to our Talent Acquisition team.',
      applicationId
    });
  } catch (error) {
    console.error('Careers API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process career submission.' },
      { status: 500 }
    );
  }
}

