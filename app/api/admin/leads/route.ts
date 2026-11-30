import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type') || 'all';
  const search = searchParams.get('search')?.toLowerCase() || '';

  try {
    const [inquiries, consultations, applications, subscribers] = await Promise.all([
      (type === 'all' || type === 'inquiries')
        ? prisma.contactInquiry.findMany({
            where: search ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
                { company: { contains: search, mode: 'insensitive' } },
              ],
            } : undefined,
            orderBy: { createdAt: 'desc' },
            take: 100,
          })
        : [],
      (type === 'all' || type === 'consultations')
        ? prisma.consultationBooking.findMany({
            where: search ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
                { company: { contains: search, mode: 'insensitive' } },
              ],
            } : undefined,
            orderBy: { createdAt: 'desc' },
            take: 100,
          })
        : [],
      (type === 'all' || type === 'applications')
        ? prisma.careerApplication.findMany({
            where: search ? {
              OR: [
                { fullName: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
                { roleApplied: { contains: search, mode: 'insensitive' } },
              ],
            } : undefined,
            orderBy: { createdAt: 'desc' },
            take: 100,
          })
        : [],
      (type === 'all' || type === 'subscribers')
        ? prisma.newsletterSubscriber.findMany({
            where: search ? {
              email: { contains: search, mode: 'insensitive' },
            } : undefined,
            orderBy: { createdAt: 'desc' },
            take: 100,
          })
        : [],
    ]);

    return NextResponse.json({
      inquiries,
      consultations,
      applications,
      subscribers,
      counts: {
        inquiries: inquiries.length,
        consultations: consultations.length,
        applications: applications.length,
        subscribers: subscribers.length,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { type, id, status } = await req.json();

    if (!type || !id || !status) {
      return NextResponse.json({ error: 'Missing type, id, or status' }, { status: 400 });
    }

    let updatedRecord: any = null;

    if (type === 'inquiry') {
      updatedRecord = await prisma.contactInquiry.update({
        where: { id },
        data: { status },
      });
    } else if (type === 'consultation') {
      updatedRecord = await prisma.consultationBooking.update({
        where: { id },
        data: { status },
      });
    } else if (type === 'application') {
      updatedRecord = await prisma.careerApplication.update({
        where: { id },
        data: { status },
      });
    } else {
      return NextResponse.json({ error: 'Invalid lead type' }, { status: 400 });
    }

    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'UPDATE',
        entityType: type,
        entityId: id,
        details: { newStatus: status },
      },
    }).catch(() => {});

    return NextResponse.json({ success: true, record: updatedRecord });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

