import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '@/lib/utils';

const QUICK_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/doctors', label: 'Our Doctors' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
  { href: '/appointments/book', label: 'Book Appointment' },
] as const;

const FOOTER_SERVICES = SERVICES.slice(0, 5);

export function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.png"
                alt={CLINIC_INFO.name}
                width={160}
                height={44}
                className="h-11 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              {CLINIC_INFO.name} has been Hyderabad&apos;s trusted multi-specialty
              healthcare destination for over {CLINIC_INFO.yearsOfExperience} years,
              specializing in women&apos;s health, obstetrics, and comprehensive
              family care.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="inline-flex size-9 items-center justify-center rounded-full bg-slate-800 text-gray-400 transition-colors hover:bg-teal-600 hover:text-white"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex size-9 items-center justify-center rounded-full bg-slate-800 text-gray-400 transition-colors hover:bg-teal-600 hover:text-white"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="inline-flex size-9 items-center justify-center rounded-full bg-slate-800 text-gray-400 transition-colors hover:bg-teal-600 hover:text-white"
              >
                <Youtube className="size-4" />
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-teal-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-gray-400 transition-colors hover:text-teal-400"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-sm font-medium text-teal-400 transition-colors hover:text-teal-300"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal-400" />
                <span className="text-sm text-gray-400">
                  {CLINIC_INFO.fullAddress}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-teal-400"
                >
                  <Phone className="size-4 shrink-0 text-teal-400" />
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-teal-400"
                >
                  <Mail className="size-4 shrink-0 text-teal-400" />
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-teal-400" />
                <span className="text-sm text-gray-400">24/7 Emergency Available</span>
              </li>
            </ul>
            {/* Emergency badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400">
              <span className="size-2 animate-pulse rounded-full bg-red-500" />
              24/7 Emergency
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <Link href="/privacy" className="transition-colors hover:text-gray-300">
              Privacy Policy
            </Link>
            <span className="text-gray-700">|</span>
            <Link href="/terms" className="transition-colors hover:text-gray-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
