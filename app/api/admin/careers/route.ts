import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole } from '@prisma/client';
import { INITIAL_JOB_OPENINGS, JobOpening } from '@/data/careers';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const statusFilter = searchParams.get('status') || 'ALL';
  const searchQuery = searchParams.get('search')?.toLowerCase().trim() || '';
  const roleFilter = searchParams.get('role') || 'ALL';

  try {
    // 1. Fetch all applications
    const whereClause: any = {};

    if (statusFilter !== 'ALL') {
      whereClause.status = statusFilter;
    }

    if (roleFilter !== 'ALL') {
      whereClause.roleApplied = roleFilter;
    }

    if (searchQuery) {
      whereClause.OR = [
        { fullName: { contains: searchQuery, mode: 'insensitive' } },
        { email: { contains: searchQuery, mode: 'insensitive' } },
        { phone: { contains: searchQuery, mode: 'insensitive' } },
        { roleApplied: { contains: searchQuery, mode: 'insensitive' } },
        { location: { contains: searchQuery, mode: 'insensitive' } },
      ];
    }

    const [applications, allApplicationsForStats, notesSettings, customJobsSetting] = await Promise.all([
      prisma.careerApplication.findMany({
        where: whereClause,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.careerApplication.findMany({
        select: { id: true, status: true, roleApplied: true },
      }),
      prisma.siteSetting.findMany({
        where: {
          key: { startsWith: 'candidate_notes_' },
        },
      }),
      prisma.siteSetting.findUnique({
        where: { key: 'recruitment_job_postings' },
      }),
    ]);

    // Build notes lookup map
    const notesMap: Record<string, string> = {};
    for (const item of notesSettings) {
      const candidateId = item.key.replace('candidate_notes_', '');
      notesMap[candidateId] = item.value;
    }

    // Attach notes to applications
    const enrichedApplications = applications.map((app) => ({
      ...app,
      hrNotes: notesMap[app.id] || '',
    }));

    // Calculate recruitment stats
    const stats = {
      total: allApplicationsForStats.length,
      received: allApplicationsForStats.filter((a) => a.status === 'RECEIVED' || !a.status).length,
      screening: allApplicationsForStats.filter((a) => a.status === 'SCREENING').length,
      interview: allApplicationsForStats.filter((a) => a.status === 'INTERVIEW').length,
      offer: allApplicationsForStats.filter((a) => a.status === 'OFFER').length,
      hired: allApplicationsForStats.filter((a) => a.status === 'HIRED').length,
      rejected: allApplicationsForStats.filter((a) => a.status === 'REJECTED').length,
    };

    // Calculate applicants per role
    const applicantsByRole: Record<string, number> = {};
    for (const a of allApplicationsForStats) {
      applicantsByRole[a.roleApplied] = (applicantsByRole[a.roleApplied] || 0) + 1;
    }

    // Determine Job Openings (Default merged with customized)
    let jobOpenings: JobOpening[] = INITIAL_JOB_OPENINGS;
    if (customJobsSetting?.value) {
      try {
        const parsed = JSON.parse(customJobsSetting.value);
        if (Array.isArray(parsed) && parsed.length > 0) {
          jobOpenings = parsed;
        }
      } catch {}
    }

    return NextResponse.json({
      applications: enrichedApplications,
      stats,
      applicantsByRole,
      jobOpenings,
    });
  } catch (err: any) {
    console.error('Admin careers GET error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id, status, hrNotes } = await req.json();

    if (!id) {
      return NextResponse.json({ error: 'Application ID is required' }, { status: 400 });
    }

    let updatedApplication: any = null;

    if (status) {
      updatedApplication = await prisma.careerApplication.update({
        where: { id },
        data: { status },
      });
    }

    if (typeof hrNotes === 'string') {
      const noteKey = `candidate_notes_${id}`;
      await prisma.siteSetting.upsert({
        where: { key: noteKey },
        update: { value: hrNotes, description: `HR review notes for application ${id}` },
        create: { key: noteKey, value: hrNotes, description: `HR review notes for application ${id}` },
      });
    }

    // Record audit log
    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'UPDATE',
        entityType: 'CareerApplication',
        entityId: id,
        details: { status, hasNotes: typeof hrNotes === 'string' },
      },
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      application: updatedApplication,
    });
  } catch (err: any) {
    console.error('Admin careers PATCH error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.SUPER_ADMIN, AdminRole.CONTENT_ADMIN])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { action, job } = body;

    // Load current job postings
    let currentJobs: JobOpening[] = INITIAL_JOB_OPENINGS;
    const customSetting = await prisma.siteSetting.findUnique({
      where: { key: 'recruitment_job_postings' },
    });
    if (customSetting?.value) {
      try {
        const parsed = JSON.parse(customSetting.value);
        if (Array.isArray(parsed) && parsed.length > 0) {
          currentJobs = parsed;
        }
      } catch {}
    }

    if (action === 'create_job' && job) {
      const newJob: JobOpening = {
        id: job.id || 'job-' + Date.now(),
        slug: job.slug || job.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        title: job.title,
        department: job.department || 'SAP S/4HANA & Cloud ERP',
        departmentCategory: job.departmentCategory || 'erp',
        location: job.location || 'Melbourne, Australia (HQ)',
        locationCity: job.locationCity || 'Melbourne',
        locationCountry: job.locationCountry || 'Australia',
        workType: job.workType || 'Hybrid',
        experienceLevel: job.experienceLevel || 'Senior Lead',
        experienceYrs: job.experienceYrs || '5+ years',
        salaryRange: job.salaryRange || 'Market Competitive',
        overview: job.overview || '',
        responsibilities: Array.isArray(job.responsibilities) ? job.responsibilities : [],
        requirements: Array.isArray(job.requirements) ? job.requirements : [],
        benefits: Array.isArray(job.benefits) ? job.benefits : [],
        isFeatured: Boolean(job.isFeatured),
        postedDate: new Date().toISOString().slice(0, 10),
        status: job.status || 'ACTIVE',
      };
      currentJobs = [newJob, ...currentJobs];
    } else if (action === 'update_job' && job?.id) {
      currentJobs = currentJobs.map((j) => (j.id === job.id ? { ...j, ...job } : j));
    } else if (action === 'toggle_status' && job?.id) {
      currentJobs = currentJobs.map((j) =>
        j.id === job.id ? { ...j, status: j.status === 'ACTIVE' ? 'CLOSED' : 'ACTIVE' } : j
      );
    } else if (action === 'delete_job' && job?.id) {
      currentJobs = currentJobs.filter((j) => j.id !== job.id);
    }

    // Persist to SiteSetting
    await prisma.siteSetting.upsert({
      where: { key: 'recruitment_job_postings' },
      update: { value: JSON.stringify(currentJobs) },
      create: {
        key: 'recruitment_job_postings',
        value: JSON.stringify(currentJobs),
        description: 'Recruitment portal active job postings',
      },
    });

    return NextResponse.json({
      success: true,
      jobOpenings: currentJobs,
    });
  } catch (err: any) {
    console.error('Admin careers POST error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.SUPER_ADMIN])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Application ID is required' }, { status: 400 });
  }

  try {
    await prisma.careerApplication.delete({
      where: { id },
    });

    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'DELETE',
        entityType: 'CareerApplication',
        entityId: id,
      },
    }).catch(() => {});

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Admin careers DELETE error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
