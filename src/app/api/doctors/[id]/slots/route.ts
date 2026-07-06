import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { generateTimeSlots, getDayOfWeek } from '@/lib/utils';
import { DayOfWeek } from '@prisma/client';

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const dateStr = searchParams.get('date'); // "YYYY-MM-DD"

    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return NextResponse.json({ error: 'Valid date parameter YYYY-MM-DD is required' }, { status: 400 });
    }

    const queryDate = new Date(dateStr);

    // Fetch doctor schedule
    const doctor = await prisma.doctor.findUnique({
      where: { id },
      include: {
        schedules: true,
        overrides: {
          where: { date: queryDate },
        },
      },
    });

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    // Check if whole day is blocked by overrides
    const dayOverride = doctor.overrides[0] || null;
    if (dayOverride && dayOverride.isBlocked) {
      return NextResponse.json({ slots: [], reason: dayOverride.reason || 'Doctor is unavailable on this date' });
    }

    // Get day of the week
    const dayName = getDayOfWeek(queryDate) as DayOfWeek;
    const schedule = doctor.schedules.find((s) => s.dayOfWeek === dayName && s.isActive);

    if (!schedule) {
      return NextResponse.json({ slots: [], reason: 'Doctor does not consult on this day of the week' });
    }

    // Start/End times (taking override if present)
    const startTime = (dayOverride && dayOverride.startTime) || schedule.startTime;
    const endTime = (dayOverride && dayOverride.endTime) || schedule.endTime;

    // Generate all potential slots
    const allSlots = generateTimeSlots(startTime, endTime, schedule.slotDuration);

    // Fetch existing bookings for this date (excluding cancelled)
    const existingBookings = await prisma.appointment.findMany({
      where: {
        doctorId: id,
        date: queryDate,
        status: { in: ['PENDING', 'CONFIRMED', 'COMPLETED'] },
      },
      select: {
        startTime: true,
      },
    });

    const bookedSlots = new Set(existingBookings.map((b) => b.startTime));

    // Map slots with availability flag
    const slots = allSlots.map((time) => {
      const isBooked = bookedSlots.has(time);
      return {
        time,
        available: !isBooked,
      };
    });

    return NextResponse.json({
      slots,
      slotDuration: schedule.slotDuration,
    });
  } catch (error) {
    console.error('Fetch available slots error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
