import crypto from 'node:crypto';
import { prisma } from './prisma';
import { AdminRole, AdminUser } from '@prisma/client';
import { cookies } from 'next/headers';

const SESSION_COOKIE_NAME = 'inkit_admin_session';
const SESSION_MAX_AGE_DAYS = 7;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64);
  return `${salt}:${derivedKey.toString('hex')}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  try {
    const [salt, key] = storedHash.split(':');
    if (!salt || !key) return false;
    const keyBuffer = Buffer.from(key, 'hex');
    const derivedKey = crypto.scryptSync(password, salt, 64);
    return crypto.timingSafeEqual(keyBuffer, derivedKey);
  } catch {
    return false;
  }
}

export async function createAdminSession(userId: string, reqIp?: string, userAgent?: string): Promise<string> {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_DAYS * 24 * 60 * 60 * 1000);

  await prisma.adminSession.create({
    data: {
      token,
      userId,
      expiresAt,
      ipAddress: reqIp,
      userAgent,
    },
  });

  // Update last login
  await prisma.adminUser.update({
    where: { id: userId },
    data: { lastLoginAt: new Date() },
  });

  return token;
}

export async function getAdminSessionFromCookies(): Promise<{ user: AdminUser; token: string } | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const session = await prisma.adminSession.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!session || !session.user || !session.user.isActive) {
      return null;
    }

    if (new Date() > session.expiresAt) {
      await prisma.adminSession.delete({ where: { token } }).catch(() => {});
      return null;
    }

    return { user: session.user, token };
  } catch {
    return null;
  }
}

export async function deleteAdminSession(token: string): Promise<void> {
  try {
    await prisma.adminSession.delete({ where: { token } });
  } catch {}
}

export function roleHasPermission(userRole: AdminRole, requiredRoles: AdminRole[]): boolean {
  if (userRole === AdminRole.SUPER_ADMIN) return true;
  return requiredRoles.includes(userRole);
}

export { SESSION_COOKIE_NAME };
