import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { withAuth } from '@/lib/auth/middleware';
import { createAppointmentSchema } from '@/lib/validators';

// GET /api/appointments — List appointments based on role
export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    const where: Record<string, unknown> = {};

    // Filter by role
    if (user.role === 'PATIENT') {
      const patient = await prisma.patient.findUnique({
        where: { userId: user.userId },
      });
      if (!patient) {
        return NextResponse.json({ error: 'Patient profile not found' }, { status: 404 });
      }
      where.patientId = patient.id;
    } else if (user.role === 'DOCTOR') {
      const doctor = await prisma.doctor.findUnique({
        where: { userId: user.userId },
      });
      if (!doctor) {
        return NextResponse.json({ error: 'Doctor profile not found' }, { status: 404 });
      }
      where.doctorId = doctor.id;
    }

    // Apply status filter if present
    if (status) {
      where.status = status;
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        patient: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                phone: true,
                email: true,
              },
            },
          },
        },
        doctor: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
      orderBy: { date: 'asc' },
    });

    return NextResponse.json({
      appointments: appointments.map((appt) => ({
        id: appt.id,
        patientId: appt.patientId,
        doctorId: appt.doctorId,
        patientName: `${appt.patient.user.firstName} ${appt.patient.user.lastName}`,
        patientPhone: appt.patient.user.phone,
        doctorName: `Dr. ${appt.doctor.user.firstName} ${appt.doctor.user.lastName}`,
        date: appt.date.toISOString().split('T')[0],
        startTime: appt.startTime,
        endTime: appt.endTime,
        status: appt.status,
        type: appt.type,
        notes: appt.notes,
        cancelReason: appt.cancelReason,
        checkedInAt: appt.checkedInAt,
        completedAt: appt.completedAt,
        createdAt: appt.createdAt,
      })),
    });
  } catch (error) {
    console.error('List appointments API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});

// POST /api/appointments — Book a new appointment
export const POST = withAuth(async (request: NextRequest, user) => {
  try {
    const body = await request.json();

    // Validate inputs
    const result = createAppointmentSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { doctorId, date, startTime, type, notes } = result.data;
    const apptDate = new Date(date);

    // Get patient profile ID
    let patientId = '';
    if (user.role === 'PATIENT') {
      const patient = await prisma.patient.findUnique({
        where: { userId: user.userId },
      });
      if (!patient) {
        return NextResponse.json({ error: 'Patient profile not found' }, { status: 400 });
      }
      patientId = patient.id;
    } else if (user.role === 'RECEPTION' || user.role === 'ADMIN') {
      // Receptionist/Admin must provide patientId in body
      if (!body.patientId) {
        return NextResponse.json({ error: 'Patient ID is required for staff bookings' }, { status: 400 });
      }
      patientId = body.patientId;
    } else {
      return NextResponse.json({ error: 'Doctors cannot book appointments' }, { status: 403 });
    }

    // Verify doctor exists
    const doctor = await prisma.doctor.findUnique({
      where: { id: doctorId },
      include: {
        schedules: {
          where: { isActive: true },
        },
      },
    });

    if (!doctor || !doctor.isAvailable) {
      return NextResponse.json({ error: 'Doctor is not available' }, { status: 404 });
    }

    // Check if the doctor has schedule for the day of the week
    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const dayOfWeek = days[apptDate.getDay()];
    const daySchedule = doctor.schedules.find((s) => s.dayOfWeek === dayOfWeek);

    if (!daySchedule) {
      return NextResponse.json({ error: 'Doctor does not consult on this day' }, { status: 400 });
    }

    // Check overrides (if blocked)
    const override = await prisma.scheduleOverride.findUnique({
      where: {
        doctorId_date: {
          doctorId,
          date: apptDate,
        },
      },
    });

    if (override && override.isBlocked) {
      return NextResponse.json({ error: 'Doctor has blocked consultations on this date' }, { status: 400 });
    }

    // Compute end time based on slot duration
    const [startH, startM] = startTime.split(':').map(Number);
    const duration = daySchedule.slotDuration;
    let endM = startM + duration;
    let endH = startH;
    if (endM >= 60) {
      endH += Math.floor(endM / 60);
      endM = endM % 60;
    }
    const endTime = `${endH.toString().padStart(2, '0')}:${endM.toString().padStart(2, '0')}`;

    // Concurrency Check: Prevent Double Booking
    const existingBooking = await prisma.appointment.findUnique({
      where: {
        doctorId_date_startTime: {
          doctorId,
          date: apptDate,
          startTime,
        },
      },
    });

    if (existingBooking && existingBooking.status !== 'CANCELLED') {
      return NextResponse.json(
        { error: 'This time slot has already been booked. Please choose another slot.' },
        { status: 409 }
      );
    }

    // Create the appointment (PENDING by default for confirmation basis)
    const appointment = await prisma.appointment.create({
      data: {
        patientId,
        doctorId,
        date: apptDate,
        startTime,
        endTime,
        status: 'PENDING',
        type,
        notes,
        createdBy: user.userId,
      },
    });

    // In-app notifications for Doctor and Patient
    await prisma.notification.createMany({
      data: [
        {
          userId: user.userId,
          type: 'APPOINTMENT_CREATED',
          title: 'Appointment Request Submitted',
          message: `Your appointment request with Dr. ${doctor.slug.split('-').slice(1).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')} on ${date} at ${startTime} has been submitted and is pending confirmation.`,
        },
      ],
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: user.userId,
        action: 'appointment.created',
        entityType: 'appointment',
        entityId: appointment.id,
        metadata: { doctorId, date, startTime },
      },
    });

    return NextResponse.json(
      {
        message: 'Appointment booked successfully and is pending confirmation.',
        appointment: {
          id: appointment.id,
          date,
          startTime,
          status: appointment.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Book appointment API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});
