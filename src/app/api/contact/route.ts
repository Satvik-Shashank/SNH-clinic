import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { contactFormSchema } from '@/lib/validators';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate inputs
    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, phone, subject, message } = result.data;

    // Create submission in database
    const submission = await prisma.contactSubmission.create({
      data: {
        name,
        email,
        phone,
        subject,
        message,
      },
    });

    // Create audit log for security/tracing (no userId since public contact form)
    await prisma.auditLog.create({
      data: {
        action: 'contact.submitted',
        entityType: 'contactSubmission',
        entityId: submission.id,
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined,
        userAgent: request.headers.get('user-agent') || undefined,
      },
    });

    return NextResponse.json(
      {
        message: 'Your message has been received. Thank you for contacting us.',
        id: submission.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact submission API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
