'use client';

import { useState } from 'react';
import { X, Calendar, Phone } from 'lucide-react';
import Link from 'next/link';

export function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-teal-600 via-teal-500 to-blue-600 text-white overflow-hidden shadow-md z-50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full blur-2xl" />
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-teal-300 rounded-full blur-2xl" />
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between py-2.5">
          <div className="flex-1 flex items-center justify-center lg:justify-start space-x-6 text-sm font-medium">
            <span className="hidden sm:inline-flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              Accepting New Patients
            </span>
            <span className="hidden sm:inline text-teal-100">|</span>
            <a href="tel:+919133577773" className="flex items-center gap-2 hover:text-teal-100 transition-colors">
              <Phone className="size-4" />
              <span>Emergency: 91335 77773</span>
            </a>
            <span className="hidden lg:inline text-teal-100">|</span>
            <Link href="/appointments/book" className="hidden lg:flex items-center gap-2 hover:text-teal-100 transition-colors underline underline-offset-4 decoration-teal-300 decoration-2">
              <Calendar className="size-4" />
              <span>Book your consultation today</span>
            </Link>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="flex-shrink-0 -mr-2 p-1.5 rounded-full hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Dismiss banner"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
