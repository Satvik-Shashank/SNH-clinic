'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DOCTORS } from '@/lib/utils';
import { DoctorCard } from '@/components/doctors/doctor-card';

export function MeetDoctors() {
  const [isVisible, setIsVisible] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const currentRef = textRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section className="bg-slate-900 pt-24 pb-48 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800/50 skew-x-12 origin-top-right transform -translate-x-1/4 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-teal-900/40 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div 
            ref={textRef}
            className={`max-w-2xl transform transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <Badge className="bg-teal-500/20 text-teal-300 border-none mb-4 hover:bg-teal-500/30">Our Specialists</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Meet Our Expert Medical Team
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Our clinic brings together 8 dedicated specialists with decades of combined experience, committed to delivering clinical excellence.
            </p>
          </div>
          <Link href="/doctors" className="inline-block shrink-0" prefetch={true}>
            <Button variant="outline" className="rounded-full border-slate-700 bg-slate-800/50 text-white hover:bg-slate-700 hover:text-teal-300 px-6 backdrop-blur-sm transition-all">
              View All Doctors
              <ArrowRight className="size-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Show first 4 doctors in a grid for the homepage */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.slice(0, 4).map((doctor) => (
            <div key={doctor.id} className="group transform transition-all duration-300 hover:-translate-y-2">
              <DoctorCard
                slug={doctor.slug}
                fullName={doctor.fullName}
                qualification={doctor.qualification}
                specialization={doctor.specialization}
                experience={doctor.experience}
                photoUrl={doctor.photoUrl}
                languages={doctor.languages}
                isAvailable={true}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
