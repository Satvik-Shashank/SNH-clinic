import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  GraduationCap,
  Clock,
  Languages,
  Briefcase,
  Phone,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CLINIC_INFO, DOCTORS } from '@/lib/utils';

interface DoctorProfilePageProps {
  params: Promise<{ slug: string }>;
}

function findDoctorBySlug(slug: string) {
  return DOCTORS.find((d) => d.slug === slug);
}

export async function generateStaticParams() {
  return DOCTORS.map((doctor) => ({
    slug: doctor.slug,
  }));
}

export async function generateMetadata({
  params,
}: DoctorProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = findDoctorBySlug(slug);

  if (!doctor) {
    return {
      title: `Doctor Not Found — ${CLINIC_INFO.name}`,
    };
  }

  return {
    title: `${doctor.fullName} — ${doctor.specialization} | ${CLINIC_INFO.name}`,
    description: `${doctor.fullName}, ${doctor.qualification} — ${doctor.specialization} with ${doctor.experience} of experience at ${CLINIC_INFO.name}, ${CLINIC_INFO.area}, Hyderabad. Book an appointment today.`,
    openGraph: {
      title: `${doctor.fullName} — ${doctor.specialization}`,
      description: `${doctor.qualification} · ${doctor.experience} of experience · ${CLINIC_INFO.name}`,
      type: 'profile',
      images: [{ url: doctor.photoUrl, width: 400, height: 500, alt: doctor.fullName }],
    },
  };
}

export default async function DoctorProfilePage({ params }: DoctorProfilePageProps) {
  const { slug } = await params;
  const doctor = findDoctorBySlug(slug);

  if (!doctor) {
    notFound();
  }

  const isFounder = doctor.slug === 'dr-ganga-sireesha';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Back Navigation ── */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/doctors"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-teal-600"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Doctors
          </Link>
        </div>
      </div>

      {/* ── Doctor Profile Header ── */}
      <section className="py-10 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[400px_1fr] lg:items-start">
            {/* Photo */}
            <div className="mx-auto w-full max-w-[400px]">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <Image
                  src={doctor.photoUrl}
                  alt={`${doctor.fullName} — ${doctor.specialization} at ${CLINIC_INFO.name}`}
                  width={400}
                  height={500}
                  className="h-auto w-full object-cover object-top"
                  priority
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-5">
              {/* Name & Title */}
              <div>
                {isFounder && (
                  <Badge className="mb-3 bg-amber-50 text-amber-700 border border-amber-200">
                    Founder & Lead Specialist
                  </Badge>
                )}
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
                  {doctor.fullName}
                </h1>
              </div>

              {/* Qualification */}
              <div className="flex items-center gap-2 text-gray-600">
                <GraduationCap className="size-5 text-gray-400" />
                <span className="text-base">{doctor.qualification}</span>
              </div>

              {/* Specialization Badge */}
              <div>
                <Badge className="bg-teal-50 text-teal-700 border border-teal-200 text-sm px-3 py-1 h-auto">
                  {doctor.specialization}
                </Badge>
              </div>

              {/* Experience */}
              <div className="flex items-center gap-2 text-gray-600">
                <Briefcase className="size-5 text-gray-400" />
                <span>
                  <span className="font-semibold text-gray-900">{doctor.experience}</span> of
                  experience
                </span>
              </div>

              {/* Languages */}
              <div className="flex items-start gap-2">
                <Languages className="mt-0.5 size-5 text-gray-400" />
                <div className="flex flex-wrap gap-2">
                  {doctor.languages.map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center rounded-md bg-gray-50 px-2.5 py-1 text-sm font-medium text-gray-600 border border-gray-200"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Link href={`/appointments/book?doctor=${doctor.slug}`}>
                  <Button
                    className="gap-2 bg-teal-600 text-white hover:bg-teal-700"
                    size="lg"
                  >
                    <Calendar className="size-4" />
                    Book Appointment
                  </Button>
                </Link>
                <Link href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}>
                  <Button variant="outline" size="lg" className="gap-2">
                    <Phone className="size-4" />
                    Call {CLINIC_INFO.phoneDisplay}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-5xl" />

      {/* ── Bio Section ── */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            About {doctor.fullName}
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed text-base">
            {doctor.bio}
          </p>
        </div>
      </section>

      <Separator className="mx-auto max-w-5xl" />

      {/* ── Areas of Expertise ── */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">Areas of Expertise</h2>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {doctor.expertise.map((area) => (
              <span
                key={area}
                className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm border border-gray-100 transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-5xl" />

      {/* ── Appointment Booking CTA ── */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-teal-600 to-teal-700 p-8 text-center md:p-12">
            <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm mb-5">
              <Clock className="size-7" />
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Book an Appointment with {doctor.fullName}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-teal-100">
              Schedule a consultation at your convenience. Our team will confirm your appointment
              promptly.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href={`/appointments/book?doctor=${doctor.slug}`}>
                <Button
                  className="gap-2 bg-white text-teal-700 hover:bg-teal-50"
                  size="lg"
                >
                  <Calendar className="size-4" />
                  Book Now
                </Button>
              </Link>
              <Link href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}>
                <Button
                  className="gap-2 bg-white/15 text-white border-white/20 hover:bg-white/25"
                  size="lg"
                >
                  <Phone className="size-4" />
                  Call {CLINIC_INFO.phoneDisplay}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
