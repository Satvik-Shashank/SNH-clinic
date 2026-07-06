'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, Phone, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CLINIC_INFO } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-300',
        scrolled ? 'shadow-md' : 'shadow-none'
      )}
    >
      {/* Top bar — phone number */}
      <div className="hidden border-b border-gray-100 bg-slate-50 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end px-4 py-1.5 sm:px-6 lg:px-8">
          <a
            href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 transition-colors hover:text-teal-800"
          >
            <Phone className="size-3" />
            {CLINIC_INFO.phone}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/images/logo.png"
            alt={CLINIC_INFO.name}
            width={180}
            height={48}
            className="h-10 w-auto lg:h-12"
            priority
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-teal-50 hover:text-teal-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-teal-700"
          >
            <Phone className="size-4" />
            <span className="hidden xl:inline">{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <Link href="/appointments/book">
            <Button className="gap-2 rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700">
              <Calendar className="size-4" />
              Book Appointment
            </Button>
          </Link>
        </div>

        {/* Mobile: phone + hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
            className="inline-flex size-9 items-center justify-center rounded-full text-teal-700 transition-colors hover:bg-teal-50"
            aria-label="Call us"
          >
            <Phone className="size-5" />
          </a>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="size-9"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[300px] p-0">
              <SheetHeader className="border-b border-gray-100 px-5 py-4">
                <SheetTitle>
                  <Image
                    src="/images/logo.png"
                    alt={CLINIC_INFO.name}
                    width={140}
                    height={38}
                    className="h-9 w-auto"
                  />
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col px-3 py-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <SheetClose key={link.href} render={<span />}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-teal-50 hover:text-teal-700"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto border-t border-gray-100 p-5">
                <Link
                  href="/appointments/book"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
                >
                  <Calendar className="size-4" />
                  Book Appointment
                </Link>
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                >
                  <Phone className="size-4" />
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
