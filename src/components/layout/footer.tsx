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
  ArrowRight,
} from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '@/lib/utils';
import { Button } from '@/components/ui/button';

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
            <Link href="/" className="inline-block transition-transform hover:opacity-90 active:scale-95 bg-white p-2 rounded-xl">
              <Image
                src="/images/logo.png"
                alt={CLINIC_INFO.name}
                width={160}
                height={44}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-gray-400 pr-4">
              {CLINIC_INFO.name}{' '}has been Hyderabad&apos;s trusted multi-specialty
              healthcare destination for over {CLINIC_INFO.yearsOfExperience} years,
              specializing in women&apos;s health, obstetrics, and comprehensive family care.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.facebook.com/sireeshanursinghome"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex size-10 items-center justify-center rounded-full bg-slate-800 text-gray-400 transition-all hover:bg-teal-600 hover:text-white hover:scale-110 active:scale-95"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href="https://www.instagram.com/dr_sireesha_gynaecologist/reels/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full bg-slate-800 text-gray-400 transition-all hover:bg-teal-600 hover:text-white hover:scale-110 active:scale-95"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="https://www.youtube.com/channel/UCe968Cm8aez4x-SQwxpIvww"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex size-10 items-center justify-center rounded-full bg-slate-800 text-gray-400 transition-all hover:bg-teal-600 hover:text-white hover:scale-110 active:scale-95"
              >
                <Youtube className="size-4" />
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-6 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-sm text-gray-400 transition-colors hover:text-teal-400"
                  >
                    <ArrowRight className="mr-2 size-3 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-6 space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center text-sm text-gray-400 transition-colors hover:text-teal-400"
                  >
                    <ArrowRight className="mr-2 size-3 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                    {service.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center text-sm font-medium text-teal-400 transition-colors hover:text-teal-300"
                >
                  View All Services <ArrowRight className="ml-1 size-4" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-6 space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin className="mt-1 size-5 shrink-0 text-teal-400" />
                <span className="text-sm text-gray-400 leading-relaxed">
                  {CLINIC_INFO.fullAddress}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-teal-400"
                >
                  <Phone className="size-5 shrink-0 text-teal-400" />
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-teal-400"
                >
                  <Mail className="size-5 shrink-0 text-teal-400" />
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-5 shrink-0 text-teal-400" />
                <span className="text-sm text-gray-400">24/7 Emergency Available</span>
              </li>
            </ul>
            {/* Emergency badge */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-red-500/10 border border-red-500/20 px-4 py-2 text-sm font-medium text-red-400 shadow-inner">
              <span className="size-2 animate-pulse rounded-full bg-red-500" />
              24/7 Emergency Desk
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 bg-slate-900/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
            <Link href="/privacy" className="transition-colors hover:text-gray-300">
              Privacy Policy
            </Link>
            <span className="text-slate-700">|</span>
            <Link href="/terms" className="transition-colors hover:text-gray-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
