import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { withAuth } from '@/lib/auth/middleware';
import { updateAppointmentStatusSchema } from '@/lib/validators';

interface Params {
  params: Promise<{ id: string }>;
}

// GET /api/appointments/[id] — Fetch single appointment details
export const GET = withAuth(async (request: NextRequest, user, { params }: Params) => {
  try {
    const { id } = await params;

    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: {
          include: {
            user: {
              select: { firstName: true, lastName: true, phone: true, email: true },
            },
          },
        },
        doctor: {
          include: {
            user: {
              select: { firstName: true, lastName: true },
            },
          },
        },
      },
    });

    if (!appointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    // Security Check: Verify ownership
    if (user.role === 'PATIENT' && appointment.patient.userId !== user.userId) {
      return NextResponse.json({ error: 'Unauthorized access' }, { status: 403 });
    }
    if (user.role === 'DOCTOR' && appointment.doctor.userId !== user.userId) {
      return NextResponse.json({ error: 'Unauthorized access' }, { status: 403 });
    }

    return NextResponse.json({
      appointment: {
        id: appointment.id,
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
        patientName: `${appointment.patient.user.firstName} ${appointment.patient.user.lastName}`,
        patientPhone: appointment.patient.user.phone,
        doctorName: `Dr. ${appointment.doctor.user.firstName} ${appointment.doctor.user.lastName}`,
        date: appointment.date.toISOString().split('T')[0],
        startTime: appointment.startTime,
        endTime: appointment.endTime,
        status: appointment.status,
        type: appointment.type,
        notes: appointment.notes,
        cancelReason: appointment.cancelReason,
        checkedInAt: appointment.checkedInAt,
        completedAt: appointment.completedAt,
        createdAt: appointment.createdAt,
      },
    });
  } catch (error) {
    console.error('Fetch appointment detail error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});

// PATCH /api/appointments/[id] — Cancel, confirm, reschedule, or complete appointment
export const PATCH = withAuth(async (request: NextRequest, user, { params }: Params) => {
  try {
    const { id } = await params;
    const body = await request.json();

    // Validate inputs
    const result = updateAppointmentStatusSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid status update parameters', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { status, cancelReason } = result.data;

    // Fetch existing appointment to verify rules
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: true,
        doctor: {
          include: { user: true },
        },
      },
    });

    if (!appointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    // Security Check: Verify permission
    if (user.role === 'PATIENT') {
      // Patients can only CANCEL their own appointments
      if (appointment.patient.userId !== user.userId) {
        return NextResponse.json({ error: 'Unauthorized access' }, { status: 403 });
      }
      if (status !== 'CANCELLED') {
        return NextResponse.json({ error: 'Patients can only cancel appointments' }, { status: 403 });
      }
    } else if (user.role === 'DOCTOR') {
      // Doctors can manage status of appointments assigned to them
      if (appointment.doctor.userId !== user.userId) {
        return NextResponse.json({ error: 'Unauthorized access' }, { status: 403 });
      }
    }

    // Update fields
    const updateData: Record<string, any> = { status };
    if (status === 'CANCELLED') {
      updateData.cancelReason = cancelReason || 'Cancelled by user';
    } else if (status === 'COMPLETED') {
      updateData.completedAt = new Date();
    }

    const updatedAppt = await prisma.appointment.update({
      where: { id },
      data: updateData,
    });

    // Notify users of changes
    const doctorName = `Dr. ${appointment.doctor.user.firstName} ${appointment.doctor.user.lastName}`;
    const dateStr = appointment.date.toISOString().split('T')[0];

    // Notification for patient
    await prisma.notification.create({
      data: {
        userId: appointment.patient.userId,
        type: status === 'CONFIRMED' ? 'APPOINTMENT_CONFIRMED' : 'APPOINTMENT_CANCELLED',
        title: `Appointment ${status.charAt(0) + status.slice(1).toLowerCase()}`,
        message: `Your appointment with ${doctorName} on ${dateStr} at ${appointment.startTime} has been ${status.toLowerCase()}.`,
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: user.userId,
        action: `appointment.${status.toLowerCase()}`,
        entityType: 'appointment',
        entityId: id,
        metadata: { prevStatus: appointment.status, newStatus: status },
      },
    });

    return NextResponse.json({
      message: `Appointment ${status.toLowerCase()} successfully.`,
      appointment: {
        id: updatedAppt.id,
        status: updatedAppt.status,
      },
    });
  } catch (error) {
    console.error('Update appointment status error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});
