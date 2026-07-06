import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { withAuth } from '@/lib/auth/middleware';
import { updateScheduleSchema, scheduleOverrideSchema } from '@/lib/validators';
import { DayOfWeek } from '@prisma/client';

// GET /api/doctors/me/schedule — Get schedules & overrides for the logged-in doctor
export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    const doctor = await prisma.doctor.findUnique({
      where: { userId: user.userId },
      include: {
        schedules: true,
        overrides: {
          where: { date: { gte: new Date() } },
          orderBy: { date: 'asc' },
        },
      },
    });

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor profile not found' }, { status: 404 });
    }

    return NextResponse.json({
      schedules: doctor.schedules,
      overrides: doctor.overrides.map(o => ({
        id: o.id,
        date: o.date.toISOString().split('T')[0],
        startTime: o.startTime,
        endTime: o.endTime,
        isBlocked: o.isBlocked,
        reason: o.reason,
      })),
    });
  } catch (error) {
    console.error('Fetch schedule error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}, ['DOCTOR']);

// POST /api/doctors/me/schedule — Update recurring weekly schedule slot
export const POST = withAuth(async (request: NextRequest, user) => {
  try {
    const doctor = await prisma.doctor.findUnique({
      where: { userId: user.userId },
    });

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor profile not found' }, { status: 404 });
    }

    const body = await request.json();
    const result = updateScheduleSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid schedule parameters', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { dayOfWeek, startTime, endTime, slotDuration, isActive } = result.data;

    // Create or update schedule slot
    const schedule = await prisma.doctorSchedule.upsert({
      where: {
        doctorId_dayOfWeek: {
          doctorId: doctor.id,
          dayOfWeek: dayOfWeek as DayOfWeek,
        },
      },
      create: {
        doctorId: doctor.id,
        dayOfWeek: dayOfWeek as DayOfWeek,
        startTime,
        endTime,
        slotDuration,
        isActive,
      },
      update: {
        startTime,
        endTime,
        slotDuration,
        isActive,
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: user.userId,
        action: 'schedule.updated',
        entityType: 'doctorSchedule',
        entityId: schedule.id,
        metadata: { dayOfWeek, startTime, endTime },
      },
    });

    return NextResponse.json({
      message: 'Schedule slot updated successfully.',
      schedule,
    });
  } catch (error) {
    console.error('Update schedule slot error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}, ['DOCTOR']);

// PUT /api/doctors/me/schedule — Create schedule override (e.g. block a date)
export const PUT = withAuth(async (request: NextRequest, user) => {
  try {
    const doctor = await prisma.doctor.findUnique({
      where: { userId: user.userId },
    });

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor profile not found' }, { status: 404 });
    }

    const body = await request.json();
    const result = scheduleOverrideSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid override parameters', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { date, startTime, endTime, isBlocked, reason } = result.data;
    const overrideDate = new Date(date);

    const override = await prisma.scheduleOverride.upsert({
      where: {
        doctorId_date: {
          doctorId: doctor.id,
          date: overrideDate,
        },
      },
      create: {
        doctorId: doctor.id,
        date: overrideDate,
        startTime,
        endTime,
        isBlocked,
        reason,
      },
      update: {
        startTime,
        endTime,
        isBlocked,
        reason,
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: user.userId,
        action: 'schedule.override_created',
        entityType: 'scheduleOverride',
        entityId: override.id,
        metadata: { date, isBlocked, reason },
      },
    });

    return NextResponse.json({
      message: 'Schedule override saved successfully.',
      override: {
        id: override.id,
        date,
        isBlocked,
      },
    });
  } catch (error) {
    console.error('Create schedule override error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}, ['DOCTOR']);
