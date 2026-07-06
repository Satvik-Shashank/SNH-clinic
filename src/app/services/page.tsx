import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Heart,
  Baby,
  Sparkles,
  Activity,
  Scissors,
  ScanLine,
  Apple,
  Stethoscope,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, CLINIC_INFO } from '@/lib/utils';

export const metadata: Metadata = {
  title: `Our Services | ${CLINIC_INFO.name}`,
  description:
    'Comprehensive healthcare services at Sireesha Nursing Home — Gynecology, Obstetrics, Infertility Treatment, Diabetology, Laparoscopic Surgery, Radiology, Nutrition & General Surgery in Hyderabad.',
};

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

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-700 to-teal-600 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Our Services
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-teal-100">
              Comprehensive healthcare services tailored to your needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName] || Stethoscope;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group"
              >
                <div className="flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-200 hover:border-teal-200 hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    {service.name}
                  </h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600">
                    {service.shortDesc}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-teal-600 transition-colors group-hover:text-teal-700">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 p-8 text-center text-white sm:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Need Help Choosing the Right Service?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-teal-100">
              Our team is here to guide you. Call us or book an appointment to
              discuss your healthcare needs with our specialists.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-lg bg-white px-6 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-50"
              >
                Contact Us
              </Link>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="inline-flex h-11 items-center rounded-lg border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Call {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
