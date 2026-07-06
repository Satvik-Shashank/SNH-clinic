import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { withAuth } from '@/lib/auth/middleware';
import { updateProfileSchema } from '@/lib/validators';

// GET /api/users/me — Get current user profile
export const GET = withAuth(async (_request: NextRequest, user) => {
  const dbUser = await prisma.user.findUnique({
    where: { id: user.userId },
    include: {
      patient: true,
      doctor: true,
      staff: true,
    },
  });

  if (!dbUser) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json({
    user: {
      id: dbUser.id,
      email: dbUser.email,
      phone: dbUser.phone,
      firstName: dbUser.firstName,
      lastName: dbUser.lastName,
      role: dbUser.role,
      avatarUrl: dbUser.avatarUrl,
      emailVerified: dbUser.emailVerified,
      phoneVerified: dbUser.phoneVerified,
      createdAt: dbUser.createdAt,
      // Include role-specific profile
      patient: dbUser.patient
        ? {
            dateOfBirth: dbUser.patient.dateOfBirth,
            gender: dbUser.patient.gender,
            bloodGroup: dbUser.patient.bloodGroup,
            address: dbUser.patient.address,
            city: dbUser.patient.city,
            state: dbUser.patient.state,
            pincode: dbUser.patient.pincode,
            emergencyContactName: dbUser.patient.emergencyContactName,
            emergencyContactPhone: dbUser.patient.emergencyContactPhone,
          }
        : undefined,
      doctor: dbUser.doctor
        ? {
            slug: dbUser.doctor.slug,
            qualification: dbUser.doctor.qualification,
            specialization: dbUser.doctor.specialization,
            experience: dbUser.doctor.experience,
            isAvailable: dbUser.doctor.isAvailable,
          }
        : undefined,
    },
  });
});

// PATCH /api/users/me — Update current user profile
export const PATCH = withAuth(async (request: NextRequest, user) => {
  const body = await request.json();

  const result = updateProfileSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const {
    firstName,
    lastName,
    phone,
    dateOfBirth,
    gender,
    address,
    city,
    state,
    pincode,
    bloodGroup,
    emergencyContactName,
    emergencyContactPhone,
  } = result.data;

  // Update user base fields
  const userUpdate: Record<string, unknown> = {};
  if (firstName) userUpdate.firstName = firstName;
  if (lastName) userUpdate.lastName = lastName;
  if (phone) userUpdate.phone = phone.startsWith('+91') ? phone : `+91${phone}`;

  // Update patient-specific fields
  const patientUpdate: Record<string, unknown> = {};
  if (dateOfBirth) patientUpdate.dateOfBirth = new Date(dateOfBirth);
  if (gender) patientUpdate.gender = gender;
  if (address !== undefined) patientUpdate.address = address;
  if (city !== undefined) patientUpdate.city = city;
  if (state !== undefined) patientUpdate.state = state;
  if (pincode !== undefined) patientUpdate.pincode = pincode;
  if (bloodGroup !== undefined) patientUpdate.bloodGroup = bloodGroup;
  if (emergencyContactName !== undefined) patientUpdate.emergencyContactName = emergencyContactName;
  if (emergencyContactPhone !== undefined) patientUpdate.emergencyContactPhone = emergencyContactPhone;

  const updatedUser = await prisma.user.update({
    where: { id: user.userId },
    data: {
      ...userUpdate,
      patient:
        Object.keys(patientUpdate).length > 0
          ? { update: patientUpdate }
          : undefined,
    },
    include: { patient: true },
  });

  // Audit log
  await prisma.auditLog.create({
    data: {
      userId: user.userId,
      action: 'user.profile_updated',
      entityType: 'user',
      entityId: user.userId,
      metadata: { updatedFields: Object.keys({ ...userUpdate, ...patientUpdate }) },
    },
  });

  return NextResponse.json({
    message: 'Profile updated successfully',
    user: {
      id: updatedUser.id,
      email: updatedUser.email,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      phone: updatedUser.phone,
    },
  });
});
