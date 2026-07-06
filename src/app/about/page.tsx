import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Award,
  ShieldCheck,
  Users,
  ArrowRight,
  Pill,
  ScanLine,
  DoorOpen,
  Armchair,
  Car,
  Phone,
  Stethoscope,
  MapPin,
  Clock,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CLINIC_INFO, DOCTORS } from '@/lib/utils';

export const metadata: Metadata = {
  title: `About Us — ${CLINIC_INFO.name}`,
  description:
    'Learn about Sireesha Nursing Home — a trusted multi-specialty healthcare facility in Chanda Nagar, Hyderabad. Founded in 2002 by Dr. Ganga Sireesha, serving the community for over 20 years with compassionate, patient-centric care.',
  openGraph: {
    title: `About Us — ${CLINIC_INFO.name}`,
    description:
      'A legacy of compassionate healthcare in the heart of Hyderabad. Over 20 years of trusted medical care in Chanda Nagar.',
    type: 'website',
  },
};

const values = [
  {
    icon: Heart,
    title: 'Compassionate Care',
    description:
      'Every patient is treated like family. We prioritize empathy and understanding in every interaction.',
  },
  {
    icon: Award,
    title: 'Clinical Excellence',
    description:
      'Our team of 8 specialist doctors brings decades of combined expertise across multiple medical disciplines.',
  },
  {
    icon: ShieldCheck,
    title: 'Patient Trust',
    description:
      'Built on transparency, ethical practice, and the trust of thousands of families over two decades.',
  },
  {
    icon: Users,
    title: 'Community Focus',
    description:
      'Deeply rooted in Chanda Nagar, we are committed to accessible, affordable healthcare for every family.',
  },
] as const;

const facilities = [
  {
    icon: Pill,
    title: 'In-house Pharmacy',
    description: 'Convenient on-site pharmacy for all prescriptions and medications.',
  },
  {
    icon: ScanLine,
    title: 'Diagnostic & Imaging Services',
    description: 'Comprehensive radiology, ultrasound, and laboratory diagnostics under one roof.',
  },
  {
    icon: DoorOpen,
    title: 'Modern Consultation Rooms',
    description: 'Well-equipped, private consultation rooms for thorough patient examinations.',
  },
  {
    icon: Armchair,
    title: 'Comfortable Waiting Area',
    description: 'Spacious and comfortable waiting area designed for patient and family comfort.',
  },
  {
    icon: Car,
    title: 'Parking Available',
    description: 'Convenient parking facility for patients visiting the clinic.',
  },
  {
    icon: Phone,
    title: 'Emergency Services (24/7 Phone)',
    description: `Round-the-clock phone support for emergencies. Call ${CLINIC_INFO.phoneDisplay}.`,
  },
] as const;

export default function AboutPage() {
  const founder = DOCTORS[0]; // Dr. Ganga Sireesha

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 via-teal-600 to-teal-800 py-20 md:py-28">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/20" />
          <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-white/10" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Badge className="mb-6 bg-white/15 text-white border-white/20 backdrop-blur-sm">
            Established {CLINIC_INFO.foundedYear}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            About {CLINIC_INFO.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-teal-100 md:text-xl">
            A legacy of compassionate healthcare in the heart of Hyderabad
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-teal-100">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" />
              {CLINIC_INFO.area}, {CLINIC_INFO.city}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {CLINIC_INFO.yearsOfExperience} Years of Service
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Stethoscope className="size-4" />
              {DOCTORS.length} Specialist Doctors
            </span>
          </div>
        </div>
      </section>

      {/* ── Our Story Section ── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            {/* Founder Image */}
            <div className="relative mx-auto max-w-sm lg:mx-0">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <Image
                  src={founder.photoUrl}
                  alt={`${founder.fullName} — Founder of ${CLINIC_INFO.name}`}
                  width={400}
                  height={500}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-4 text-center lg:text-left">
                <p className="text-lg font-semibold text-gray-900">{founder.fullName}</p>
                <p className="text-sm text-gray-500">
                  {founder.qualification} · {founder.specialization}
                </p>
                <p className="text-sm font-medium text-teal-600">
                  Founder & Lead Specialist
                </p>
              </div>
            </div>

            {/* Story Content */}
            <div>
              <Badge className="mb-4 bg-teal-50 text-teal-700 border border-teal-200">
                Our Story
              </Badge>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Two Decades of Healing & Trust
              </h2>

              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Sireesha Nursing Home was founded in 2002 by Dr. Ganga Sireesha, a dedicated
                  gynecologist and obstetrician with a vision to provide accessible, high-quality
                  women&apos;s healthcare in Hyderabad. What began as a specialized clinic for
                  gynecology and obstetrics has since evolved into a trusted multi-specialty
                  nursing home, serving families across Chanda Nagar and the wider Hyderabad
                  community.
                </p>
                <p>
                  Over more than 20 years of service, the clinic has grown to house a team of 8
                  specialist doctors spanning gynecology, general medicine, surgery, neonatology,
                  radiology, nutrition, and occupational health. Our growth has been driven not by
                  ambition alone, but by the trust of the thousands of families who have chosen us
                  for their most important healthcare decisions — from pregnancy and childbirth to
                  chronic disease management and surgical care.
                </p>
                <p>
                  Located in the heart of Chanda Nagar, Sireesha Nursing Home continues to uphold
                  the values it was built upon: personalized attention, ethical medical practice,
                  and a genuine commitment to every patient&apos;s wellbeing. We combine modern
                  diagnostic capabilities with the warmth and familiarity of a community clinic —
                  because we believe great healthcare should feel personal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-5xl" />

      {/* ── Mission & Values Section ── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 bg-teal-50 text-teal-700 border border-teal-200">
              Mission & Values
            </Badge>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              What Drives Us Every Day
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Our core values shape every patient interaction and clinical decision we make.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="group rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-teal-100"
                >
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{value.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-5xl" />

      {/* ── Our Team Section ── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-teal-600 to-teal-700 p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <Badge className="mb-4 bg-white/15 text-white border-white/20">
                  Our Team
                </Badge>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  {DOCTORS.length} Specialist Doctors
                </h2>
                <p className="mt-3 text-teal-100 leading-relaxed">
                  Led by our founder Dr. Ganga Sireesha, our team includes experienced
                  specialists in gynecology, general medicine, surgery, neonatology, radiology,
                  nutrition, and occupational health. Every doctor at our clinic brings years of
                  dedicated experience and a patient-first mindset.
                </p>
                <Link href="/doctors" className="mt-6 inline-block">
                  <Button
                    className="gap-2 bg-white text-teal-700 hover:bg-teal-50"
                    size="lg"
                  >
                    Meet Our Doctors
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
              </div>

              {/* Doctor avatars preview */}
              <div className="grid grid-cols-4 gap-3">
                {DOCTORS.slice(0, 4).map((doc) => (
                  <div
                    key={doc.id}
                    className="overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm"
                  >
                    <Image
                      src={doc.photoUrl}
                      alt={doc.fullName}
                      width={140}
                      height={180}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-5xl" />

      {/* ── Facilities Section ── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 bg-teal-50 text-teal-700 border border-teal-200">
              Our Facilities
            </Badge>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Everything Under One Roof
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Modern facilities designed for your comfort, convenience, and comprehensive care.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <div
                  key={facility.title}
                  className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{facility.title}</h3>
                    <p className="mt-1 text-sm text-gray-500 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="border-t border-gray-100 bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Ready to Visit Us?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Book an appointment with one of our specialists, or reach out for any healthcare
            enquiries. We&apos;re here for you.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/appointments/book">
              <Button className="gap-2 bg-teal-600 text-white hover:bg-teal-700" size="lg">
                Book an Appointment
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            <MapPin className="mr-1 inline size-3.5" />
            {CLINIC_INFO.fullAddress}
          </p>
        </div>
      </section>
    </div>
  );
}
