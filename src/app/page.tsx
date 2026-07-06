import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Phone,
  Clock,
  Award,
  ShieldCheck,
  Users,
  Heart,
  Baby,
  Sparkles,
  Activity,
  Scissors,
  ScanLine,
  Apple,
  Stethoscope,
  ArrowRight,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CLINIC_INFO, DOCTORS, SERVICES } from '@/lib/utils';
import { DoctorCard } from '@/components/doctors/doctor-card';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Baby,
  Sparkles,
  Activity,
  Scissors,
  ScanLine,
  Apple,
  Stethoscope,
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-pink-50/20 py-20 md:py-32">
        {/* Abstract background shapes */}
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-teal-100/50 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-pink-100/30 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Content */}
            <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
              <Badge className="mb-4 bg-teal-50 text-teal-700 border border-teal-200 text-sm py-1 px-3">
                ✨ {CLINIC_INFO.yearsOfExperience} Years of Healthcare Excellence
              </Badge>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:leading-tight">
                Compassionate Care, <br />
                <span className="text-teal-600">Trusted Expertise</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed md:text-xl">
                Sireesha Nursing Home is your family&apos;s trusted healthcare partner in Chanda Nagar, Hyderabad. 
                Led by Dr. Ganga Sireesha, we specialize in women&apos;s health, pregnancy care, and multi-specialty clinical excellence.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link href="/appointments/book" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto gap-2 bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-6 text-base font-semibold shadow-md">
                    <Calendar className="size-5" />
                    Book Appointment
                  </Button>
                </Link>
                <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full sm:w-auto gap-2 border-slate-200 text-slate-700 rounded-full px-8 py-6 text-base font-semibold hover:bg-slate-50">
                    <Phone className="size-5 text-teal-600" />
                    Call {CLINIC_INFO.phoneDisplay}
                  </Button>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-100 pt-8 sm:grid-cols-4 w-full text-left">
                <div>
                  <p className="text-3xl font-bold text-slate-950">{CLINIC_INFO.yearsOfExperience}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Years of Trust</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-950">{DOCTORS.length}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Specialists</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-950">24/7</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Emergency Line</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-950">4.5★</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient Rating</p>
                </div>
              </div>
            </div>

            {/* Right Graphic/Preview */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="relative mx-auto w-full max-w-[450px]">
                {/* Decorative glow behind */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500 to-pink-500 opacity-20 blur-xl" />
                
                {/* Main Hero Card */}
                <div className="relative overflow-hidden rounded-2xl border border-white bg-white/70 p-6 shadow-xl backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-teal-50 border border-teal-100">
                      <Image
                        src={DOCTORS[0].photoUrl}
                        alt={DOCTORS[0].fullName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg">{DOCTORS[0].fullName}</h3>
                      <p className="text-sm text-teal-600 font-medium">{DOCTORS[0].specialization}</p>
                      <p className="text-xs text-slate-500">{DOCTORS[0].qualification}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                      <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Primary Specialty</p>
                      <p className="text-sm font-semibold text-slate-800 mt-1">Obstetrics, Gynecology & Infertility Treatment</p>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500 font-medium">Availability Status</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 border border-emerald-100">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Consultations Open
                      </span>
                    </div>

                    <Link href={`/doctors/${DOCTORS[0].slug}`} className="block">
                      <Button className="w-full bg-slate-900 text-white hover:bg-slate-800 rounded-xl py-5 text-sm font-semibold">
                        View Doctor Profile
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick Actions Section ── */}
      <section className="-mt-8 relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/appointments/book" className="group">
            <Card className="border-0 shadow-lg group-hover:scale-[1.01] transition-transform rounded-2xl overflow-hidden bg-white">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <Calendar className="size-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Book Appointment</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Schedule a visit online</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/doctors" className="group">
            <Card className="border-0 shadow-lg group-hover:scale-[1.01] transition-transform rounded-2xl overflow-hidden bg-white">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <Users className="size-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Find a Doctor</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Meet our 8 specialists</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="group">
            <Card className="border-0 shadow-lg group-hover:scale-[1.01] transition-transform rounded-2xl overflow-hidden bg-white">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <Phone className="size-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Call Clinic</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{CLINIC_INFO.phoneDisplay}</p>
                </div>
              </CardContent>
            </Card>
          </a>

          <Link href="/contact" className="group">
            <Card className="border-0 shadow-lg group-hover:scale-[1.01] transition-transform rounded-2xl overflow-hidden bg-white">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <ShieldAlert className="size-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Emergency Contact</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Available 24/7</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* ── Services Section ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="bg-teal-50 text-teal-700 border border-teal-200 mb-3">Our Services</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Comprehensive Multi-Specialty Healthcare
            </h2>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              Sireesha Nursing Home provides expert care across key medical specialties. Explore our core service offerings below.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = iconMap[service.iconName] || Stethoscope;
              return (
                <Link key={service.slug} href={`/services/${service.slug}`} className="group block">
                  <div className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-200 hover:shadow-md hover:-translate-y-1">
                    <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Icon className="size-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-950 group-hover:text-teal-700 transition-colors">
                      {service.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                      {service.shortDesc}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-600">
                      Learn More
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="outline" size="lg" className="rounded-full border-teal-200 text-teal-700 hover:bg-teal-50 px-8">
                Explore All Services
                <ChevronRight className="size-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Doctors Section ── */}
      <section className="bg-slate-100/50 py-20 md:py-28 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div className="max-w-2xl">
              <Badge className="bg-teal-50 text-teal-700 border border-teal-200 mb-3">Our Specialists</Badge>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Meet Our Expert Medical Team
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Our clinic has 8 dedicated specialists bringing years of experience to provide clinical excellence.
              </p>
            </div>
            <Link href="/doctors" className="mt-4 md:mt-0 inline-block">
              <Button className="rounded-full bg-teal-600 hover:bg-teal-700 text-white px-6">
                View All Doctors
                <ArrowRight className="size-4 ml-1.5" />
              </Button>
            </Link>
          </div>

          {/* Show first 3 doctors */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTORS.slice(0, 3).map((doctor) => (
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

      {/* ── Why Choose Us Section ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="bg-teal-50 text-teal-700 border border-teal-200 mb-3">Why Choose Us</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Setting the Standard in Healthcare
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              We combine the technical quality of a premium corporate hospital with the personalized warmth of a community home.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center p-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 mb-5">
                <Award className="size-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-950">20+ Years of Trust</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Serving Chanda Nagar since 2002 with a reputation built on ethics and medical success.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 mb-5">
                <Users className="size-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-950">Expert Specialist Team</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                8 qualified doctors spanning general medicine, surgery, pediatrics, and radiology.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 mb-5">
                <Clock className="size-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-950">Integrated Diagnostics</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                In-house pharmacy, diagnostics, and imaging services for seamless consults.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 mb-5">
                <ShieldCheck className="size-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-950">Patient-First Care</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Warm, accessible, and personalized approach with no corporate overhead or bureaucracy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner Section ── */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 to-teal-800 px-6 py-16 text-center shadow-xl sm:px-12 md:py-20">
          {/* Abstract glow shapes */}
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute -top-40 -left-40 size-96 rounded-full bg-white blur-3xl" />
            <div className="absolute -bottom-40 -right-40 size-96 rounded-full bg-white blur-3xl" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-white">
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
              Ready to Book Your Visit?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-teal-100 leading-relaxed">
              Book your appointment online today, or call our emergency desk. Experience personalized care from our dedicated team.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/appointments/book" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-white text-teal-800 hover:bg-teal-50 rounded-full px-8 py-6 text-base font-semibold shadow-md">
                  Book Online Now
                </Button>
              </Link>
              <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto border border-white/30 bg-white/10 hover:bg-white/20 text-white rounded-full px-8 py-6 text-base font-semibold">
                  Call {CLINIC_INFO.phoneDisplay}
                </Button>
              </a>
            </div>
            <p className="mt-6 text-xs text-teal-200">
              📍 {CLINIC_INFO.fullAddress}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
