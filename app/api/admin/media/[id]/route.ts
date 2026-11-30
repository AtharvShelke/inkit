import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole } from '@prisma/client';
import fs from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-dynamic';

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;
  const { searchParams } = new URL(req.url);
  const force = searchParams.get('force') === 'true';

  try {
    const asset = await prisma.mediaAsset.findUnique({
      where: { id },
      include: { usages: true },
    });

    if (!asset) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
    }

    // Deletion safeguard: Check usage references
    if (asset.usages.length > 0 && !force) {
      return NextResponse.json(
        {
          error: `This asset is referenced in ${asset.usages.length} content item(s). Confirm deletion with force=true if you really wish to proceed.`,
          usageCount: asset.usages.length,
        },
        { status: 409 }
      );
    }

    // Delete record from DB
    await prisma.mediaAsset.delete({ where: { id } });

    // Optionally delete from disk if it was an uploaded file
    const localPath = path.resolve('public', asset.publicUrl.replace(/^\//, ''));
    if (fs.existsSync(localPath)) {
      try {
        fs.unlinkSync(localPath);
      } catch {}
    }

    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'DELETE_MEDIA',
        entityType: 'MediaAsset',
        entityId: id,
        details: { fileName: asset.fileName, publicUrl: asset.publicUrl },
      },
    }).catch(() => {});

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

