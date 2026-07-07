'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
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
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-0' : 'bg-white shadow-none py-1'
      )}
    >

      {/* Main nav */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-24 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/images/logo.png"
            alt={CLINIC_INFO.name}
            width={280}
            height={80}
            className="h-16 w-auto lg:h-20 object-contain"
            priority
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-teal-50 text-teal-700" 
                    : "text-gray-600 hover:bg-slate-50 hover:text-teal-600"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-teal-700"
          >
            <Phone className="size-4 text-teal-600" />
            <span className="hidden xl:inline">{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <Link href="/appointments/book" prefetch={true}>
            <Button className="gap-2 rounded-full bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-all hover:scale-[1.02] active:scale-95">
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
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="size-9 text-slate-700 hover:bg-slate-100"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>

            <SheetContent side="right" className="w-[300px] p-0 border-l-0 shadow-2xl">
              <SheetHeader className="border-b border-gray-100 px-5 py-4 bg-slate-50">
                <SheetTitle className="text-left">
                  <Image
                    src="/images/logo.png"
                    alt={CLINIC_INFO.name}
                    width={140}
                    height={38}
                    className="h-8 w-auto object-contain"
                  />
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col px-3 py-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                  return (
                    <SheetClose key={link.href} render={<span />}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block rounded-lg px-3 py-3 text-base font-medium transition-colors",
                          isActive 
                            ? "bg-teal-50 text-teal-700" 
                            : "text-gray-700 hover:bg-slate-50 hover:text-teal-600"
                        )}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>

              <div className="mt-auto border-t border-gray-100 p-5 bg-slate-50">
                <Link
                  href="/appointments/book"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-700 active:scale-95"
                >
                  <Calendar className="size-4" />
                  Book Appointment
                </Link>
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 active:scale-95"
                >
                  <Phone className="size-4 text-teal-600" />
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
