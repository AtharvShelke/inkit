import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies, roleHasPermission } from '@/lib/auth';
import { AdminRole } from '@prisma/client';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search');
  const folder = searchParams.get('folder');

  const where: any = {};
  if (folder && folder !== 'all') {
    where.folder = folder;
  }
  if (search) {
    where.OR = [
      { fileName: { contains: search, mode: 'insensitive' } },
      { originalName: { contains: search, mode: 'insensitive' } },
      { altText: { contains: search, mode: 'insensitive' } },
    ];
  }

  const assets = await prisma.mediaAsset.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    take: 100,
  });

  return NextResponse.json(assets);
}

export async function POST(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session || !roleHasPermission(session.user.role, [AdminRole.CONTENT_ADMIN, AdminRole.EDITOR])) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const folder = (formData.get('folder') as string) || 'uploads';
    const altText = (formData.get('altText') as string) || '';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const hash = crypto.createHash('sha256').update(buffer).digest('hex');

    // Safe sanitized file name
    const rawName = file.name || 'upload';
    const ext = path.extname(rawName) || '.jpg';
    const baseName = path.basename(rawName, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeFileName = `${baseName}_${Date.now()}${ext}`;

    const uploadDir = path.resolve('public/media', folder);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const targetPath = path.join(uploadDir, safeFileName);
    fs.writeFileSync(targetPath, buffer);

    const publicUrl = `/media/${folder}/${safeFileName}`;

    const asset = await prisma.mediaAsset.create({
      data: {
        fileName: safeFileName,
        originalName: rawName,
        mimeType: file.type || 'application/octet-stream',
        fileSize: buffer.length,
        publicUrl,
        hash,
        folder,
        category: folder,
        altText: altText || baseName,
      },
    });

    await prisma.adminAuditLog.create({
      data: {
        userId: session.user.id,
        action: 'UPLOAD_MEDIA',
        entityType: 'MediaAsset',
        entityId: asset.id,
        details: { fileName: asset.fileName, fileSize: asset.fileSize },
      },
    }).catch(() => {});

    return NextResponse.json(asset);
  } catch (err: any) {
    console.error('Media upload error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

