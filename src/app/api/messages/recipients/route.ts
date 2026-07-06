import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { withAuth } from '@/lib/auth/middleware';

// GET /api/messages/recipients — List users you can start a chat with
export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    let recipients: { id: string; firstName: string; lastName: string; role: string }[] = [];

    if (user.role === 'PATIENT') {
      // Patients can chat with Doctors, Reception, or Admins
      const users = await prisma.user.findMany({
        where: {
          role: { in: ['DOCTOR', 'RECEPTION', 'ADMIN'] },
          isActive: true,
          deletedAt: null,
        },
        select: { id: true, firstName: true, lastName: true, role: true },
      });
      recipients = users;
    } else {
      // Doctors & Staff can chat with everyone (Patients, other doctors, staff)
      const users = await prisma.user.findMany({
        where: {
          id: { not: user.userId },
          isActive: true,
          deletedAt: null,
        },
        select: { id: true, firstName: true, lastName: true, role: true },
      });
      recipients = users;
    }

    return NextResponse.json({
      recipients: recipients.map((r) => ({
        id: r.id,
        name: `${r.firstName} ${r.lastName}`,
        role: r.role,
      })),
    });
  } catch (error) {
    console.error('List chat recipients error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});
