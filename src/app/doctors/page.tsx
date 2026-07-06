import type { Metadata } from 'next';
import { Stethoscope } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { CLINIC_INFO, DOCTORS } from '@/lib/utils';
import { DoctorCard } from '@/components/doctors/doctor-card';

export const metadata: Metadata = {
  title: `Our Doctors — ${CLINIC_INFO.name}`,
  description: `Meet our team of ${DOCTORS.length} experienced specialist doctors at ${CLINIC_INFO.name}, ${CLINIC_INFO.area}, Hyderabad. Specialists in gynecology, general medicine, surgery, neonatology, radiology, nutrition, and more.`,
  openGraph: {
    title: `Our Doctors — ${CLINIC_INFO.name}`,
    description: `Meet our team of ${DOCTORS.length} experienced specialists providing comprehensive healthcare in ${CLINIC_INFO.area}, Hyderabad.`,
    type: 'website',
  },
};

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-teal-700 via-teal-600 to-teal-800 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm mb-5">
            <Stethoscope className="size-7" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Our Doctors
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-teal-100">
            Meet our team of experienced specialists committed to your health and wellbeing
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Badge className="bg-white/15 text-white border-white/20 backdrop-blur-sm">
              {DOCTORS.length} Specialists
            </Badge>
            <Badge className="bg-white/15 text-white border-white/20 backdrop-blur-sm">
              Multi-Specialty Care
            </Badge>
            <Badge className="bg-white/15 text-white border-white/20 backdrop-blur-sm">
              {CLINIC_INFO.yearsOfExperience} Years of Trust
            </Badge>
          </div>
        </div>
      </section>

      {/* ── Doctor Grid ── */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTORS.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                slug={doctor.slug}
                fullName={doctor.fullName}
                qualification={doctor.qualification}
                specialization={doctor.specialization}
                experience={doctor.experience}
                photoUrl={doctor.photoUrl}
                languages={doctor.languages}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
