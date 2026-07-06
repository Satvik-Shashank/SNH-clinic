import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthUser, clearAuthCookies } from '@/lib/auth/middleware';

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthUser(request);

    if (user) {
      // Revoke all refresh tokens for this user
      await prisma.refreshToken.updateMany({
        where: { userId: user.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      });

      // Audit log
      await prisma.auditLog.create({
        data: {
          userId: user.userId,
          action: 'user.logout',
          entityType: 'user',
          entityId: user.userId,
          ipAddress: request.headers.get('x-forwarded-for') || undefined,
          userAgent: request.headers.get('user-agent') || undefined,
        },
      });
    }

    const response = NextResponse.json({ message: 'Logged out successfully' });
    return clearAuthCookies(response);
  } catch (error) {
    console.error('Logout error:', error);
    const response = NextResponse.json({ message: 'Logged out' });
    return clearAuthCookies(response);
  }
}
