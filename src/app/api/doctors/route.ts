import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

// GET /api/doctors — List all doctors (public)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const specialization = searchParams.get('specialization');

  const where: Record<string, unknown> = {
    isAvailable: true,
    user: { isActive: true, deletedAt: null },
  };

  if (specialization) {
    where.specialization = { contains: specialization, mode: 'insensitive' };
  }

  const doctors = await prisma.doctor.findMany({
    where,
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      schedules: {
        where: { isActive: true },
        select: {
          dayOfWeek: true,
          startTime: true,
          endTime: true,
          slotDuration: true,
        },
      },
      services: {
        include: {
          service: {
            select: { name: true, slug: true },
          },
        },
      },
    },
    orderBy: { displayOrder: 'asc' },
  });

  return NextResponse.json({
    doctors: doctors.map((doc) => ({
      id: doc.id,
      slug: doc.slug,
      firstName: doc.user.firstName,
      lastName: doc.user.lastName,
      fullName: `Dr. ${doc.user.firstName} ${doc.user.lastName}`,
      qualification: doc.qualification,
      specialization: doc.specialization,
      experience: doc.experience,
      bio: doc.bio,
      languages: doc.languages,
      photoUrl: doc.photoUrl,
      isAvailable: doc.isAvailable,
      consultationFee: doc.consultationFee,
      schedules: doc.schedules,
      services: doc.services.map((ds) => ds.service),
    })),
  });
}
