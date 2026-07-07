'use client';

import { useState, useEffect, useRef } from 'react';
import { Stethoscope, Pill, Bed, Coffee, Microscope } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const FACILITIES = [
  {
    icon: Stethoscope,
    title: 'Modern Consultation Rooms',
    desc: 'Spacious, private, and hygienic rooms equipped with the latest diagnostic tools for unhurried doctor-patient interactions.',
  },
  {
    icon: Microscope,
    title: 'Advanced Diagnostics',
    desc: 'In-house laboratory and imaging center ensuring quick, accurate test results without the need to travel elsewhere.',
  },
  {
    icon: Pill,
    title: '24/7 Pharmacy Support',
    desc: 'Fully stocked in-house pharmacy providing authentic medicines round the clock for your convenience.',
  },
  {
    icon: Bed,
    title: 'Comfortable Recovery Wards',
    desc: 'Clean, sanitized, and well-ventilated patient rooms designed to accelerate healing in a peaceful environment.',
  },
  {
    icon: Coffee,
    title: 'Premium Waiting Areas',
    desc: 'Relaxing ambient waiting lounges with comfortable seating, reading materials, and dedicated patient assistance staff.',
  }
];

export function Facilities() {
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
    <section className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div 
          ref={textRef}
          className={`text-center max-w-3xl mx-auto mb-16 transform transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <Badge className="bg-teal-100 text-teal-800 border-none mb-4 hover:bg-teal-200">World-Class Facilities</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Designed for Your Comfort & Healing
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Our hospital infrastructure is thoughtfully designed to provide a safe, sterile, and soothing environment for patients and their families.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((facility, index) => {
            const Icon = facility.icon;
            // Make the first item span 2 columns on large screens for a dynamic layout
            const isFeatured = index === 0;
            return (
              <Card key={index} className={`border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group ${isFeatured ? 'lg:col-span-2' : ''}`}>
                <CardContent className="p-0 flex flex-col h-full">
                  <div className={`p-8 ${isFeatured ? 'bg-teal-600 text-white' : 'bg-white text-slate-900'}`}>
                    <div className={`mb-6 flex size-12 items-center justify-center rounded-xl ${isFeatured ? 'bg-white/20 text-white' : 'bg-teal-50 text-teal-600'}`}>
                      <Icon className="size-6" />
                    </div>
                    <h3 className={`text-xl font-bold mb-3 ${isFeatured ? 'text-white' : 'text-slate-900'}`}>
                      {facility.title}
                    </h3>
                    <p className={`leading-relaxed ${isFeatured ? 'text-teal-50' : 'text-slate-500'}`}>
                      {facility.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
