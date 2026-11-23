import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole } from '@prisma/client';

export async function GET() {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const [settings, announcements, menus] = await Promise.all([
      prisma.siteSetting.findMany({ orderBy: { key: 'asc' } }),
      prisma.announcement.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.navigationMenu.findMany({ orderBy: { name: 'asc' } }),
    ]);

    return NextResponse.json({ settings, announcements, menus });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.SUPER_ADMIN, AdminRole.MARKETING_ADMIN])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { settings, announcement } = body;

    if (Array.isArray(settings)) {
      for (const item of settings) {
        if (item.key) {
          await prisma.siteSetting.upsert({
            where: { key: item.key },
            update: { value: String(item.value), description: item.description },
            create: { key: item.key, value: String(item.value), description: item.description },
          });
        }
      }
    }

    if (announcement) {
      if (announcement.id) {
        await prisma.announcement.update({
          where: { id: announcement.id },
          data: {
            message: announcement.message,
            link: announcement.link,
            linkText: announcement.linkText,
            badgeText: announcement.badgeText,
            isActive: Boolean(announcement.isActive),
            type: announcement.type || 'info',
          },
        });
      } else if (announcement.message) {
        await prisma.announcement.create({
          data: {
            message: announcement.message,
            link: announcement.link,
            linkText: announcement.linkText,
            badgeText: announcement.badgeText,
            isActive: Boolean(announcement.isActive),
            type: announcement.type || 'info',
          },
        });
      }
    }

    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'UPDATE',
        entityType: 'SiteSettings',
        entityId: 'global',
        details: { updatedKeys: Array.isArray(settings) ? settings.map((s) => s.key) : [] },
      },
    }).catch(() => {});

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
