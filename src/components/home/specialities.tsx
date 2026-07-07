'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowRight, Heart, Baby, Sparkles, Activity, Scissors, ScanLine, Apple, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SERVICES } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart, Baby, Sparkles, Activity, Scissors, ScanLine, Apple, Stethoscope,
};

export function Specialities() {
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
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Hexagon Background */}
      <div className="absolute -bottom-40 -right-20 w-[800px] h-[800px] opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-blue-900 w-full h-full">
          <path d="M 50,20 L 75,35 L 75,65 L 50,80 L 25,65 L 25,35 Z" />
          <path d="M 75,35 L 100,20" />
          <path d="M 75,65 L 100,80" />
          <path d="M 25,35 L 0,20" />
          <path d="M 25,65 L 0,80" />
          <path d="M 50,20 L 50,0" />
          <path d="M 50,80 L 50,100" />
          <circle cx="50" cy="20" r="1.5" fill="currentColor" />
          <circle cx="75" cy="35" r="1.5" fill="currentColor" />
          <circle cx="75" cy="65" r="1.5" fill="currentColor" />
          <circle cx="50" cy="80" r="1.5" fill="currentColor" />
          <circle cx="25" cy="65" r="1.5" fill="currentColor" />
          <circle cx="25" cy="35" r="1.5" fill="currentColor" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div 
          ref={textRef}
          className={`text-center max-w-3xl mx-auto mb-16 transform transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <Badge className="bg-blue-50 text-blue-700 border-none mb-4 hover:bg-blue-100">Our Specialities</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Comprehensive Medical Services
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            From routine check-ups to advanced surgical procedures, we offer a wide range of specialized healthcare services under one roof.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName] || Stethoscope;
            return (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group block">
                <div className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-500 hover:border-teal-500/30 hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-3 relative overflow-hidden group-hover:ring-1 group-hover:ring-teal-500/20">
                  
                  {/* Decorative background shape on hover */}
                  <div className="absolute -top-24 -right-24 size-48 rounded-full bg-teal-50 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10 mb-6 flex size-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-600 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500 shadow-sm group-hover:scale-110 group-hover:shadow-md">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-3">
                    {service.name}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-slate-500">
                    {service.shortDesc}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                    Learn More
                    <ArrowRight className="size-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link href="/services" prefetch={true}>
            <Button variant="outline" size="lg" className="rounded-full border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-teal-700 px-8 transition-all hover:-translate-y-0.5">
              Explore All Services
              <ChevronRight className="size-4 ml-1.5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
