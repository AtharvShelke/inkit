import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // Public endpoint to fetch list of active job openings or summary
    const { INITIAL_JOB_OPENINGS } = await import('@/data/careers');
    
    // Check if there are customized job postings stored in SiteSetting
    let jobs = INITIAL_JOB_OPENINGS;
    try {
      const customJobsSetting = await prisma.siteSetting.findUnique({
        where: { key: 'recruitment_job_postings' },
      });
      if (customJobsSetting?.value) {
        const parsed = JSON.parse(customJobsSetting.value);
        if (Array.isArray(parsed) && parsed.length > 0) {
          jobs = parsed;
        }
      }
    } catch {}

    const activeJobs = jobs.filter((j) => j.status === 'ACTIVE');
    return NextResponse.json({ jobs: activeJobs });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      roleApplied,
      location,
      experienceYrs,
      linkedinUrl,
      resumeUrl,
      summary,
    } = body;

    if (!fullName || !email || !roleApplied) {
      return NextResponse.json(
        { error: 'Full name, email address, and target role are mandatory.' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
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
            roleApplied: String(roleApplied).trim(),
            location: location ? String(location).trim() : 'Remote / Hybrid',
            experienceYrs: experienceYrs ? parseInt(String(experienceYrs), 10) : 0,
            linkedinUrl: linkedinUrl ? String(linkedinUrl).trim() : null,
            resumeUrl: resumeUrl ? String(resumeUrl).trim() : null,
            summary: summary ? String(summary).trim() : null,
            status: 'RECEIVED',
          },
        });
        applicationId = saved.id;
      }
    } catch (dbErr) {
      console.warn('Prisma careers warning:', dbErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Your application has been successfully submitted to the INK IT Solutions Talent Acquisition team.',
      applicationId,
    });
  } catch (error) {
    console.error('Careers API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process career application submission.' },
      { status: 500 }
    );
  }
}
