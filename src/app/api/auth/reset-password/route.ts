import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { resetPasswordSchema } from '@/lib/validators';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate inputs
    const result = resetPasswordSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    const { email } = result.data;

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (user) {
      // Create a password reset log / token in development
      const resetToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      
      console.log(`[DEVELOPMENT] PASSWORD RESET REQUEST FOR ${email}`);
      console.log(`[DEVELOPMENT] Reset URL: http://localhost:3000/reset-password/confirm?token=${resetToken}&email=${encodeURIComponent(email)}`);

      // Audit log
      await prisma.auditLog.create({
        data: {
          userId: user.id,
          action: 'user.password_reset_requested',
          entityType: 'user',
          entityId: user.id,
          metadata: { resetToken },
          ipAddress: request.headers.get('x-forwarded-for') || undefined,
          userAgent: request.headers.get('user-agent') || undefined,
        },
      });
    }

    // Always return a success response to prevent user enumeration
    return NextResponse.json({
      message: 'If the email is registered, a password reset link has been sent.',
    });
  } catch (error) {
    console.error('Password reset request API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
