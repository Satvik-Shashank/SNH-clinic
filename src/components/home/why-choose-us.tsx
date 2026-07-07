'use client';

import { useState, useEffect, useRef } from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { CLINIC_INFO } from '@/lib/utils';

export function WhyChooseUs() {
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
    <section className="py-24 bg-gradient-to-br from-teal-800 via-teal-900 to-slate-900 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-700/20 skew-x-12 origin-top-right transform -translate-x-1/4 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div 
          ref={textRef}
          className={`text-center max-w-3xl mx-auto mb-16 transform transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <Badge className="bg-teal-900/50 text-teal-300 border border-teal-500/30 mb-4 hover:bg-teal-800/50">Why Choose Us</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Setting the Standard in Healthcare
          </h2>
          <p className="mt-4 text-lg text-teal-100 leading-relaxed">
            We combine the technical excellence of a corporate hospital with the personalized warmth of a family clinic.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="group flex flex-col items-center text-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:shadow-slate-300/50 hover:-translate-y-3 hover:border-teal-100">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 mb-6 ring-8 ring-teal-50/50 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500">
              <Award className="size-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Experienced Specialists</h3>
            <p className="text-sm leading-relaxed text-slate-500">
              Our team consists of highly qualified doctors with decades of clinical experience and proven success records.
            </p>
          </div>

          <div className="group flex flex-col items-center text-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:shadow-slate-300/50 hover:-translate-y-3 hover:border-blue-100">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 mb-6 ring-8 ring-blue-50/50 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
              <Users className="size-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Personalized Care</h3>
            <p className="text-sm leading-relaxed text-slate-500">
              We treat every patient like family. No corporate bureaucracy, just warm, accessible, and dedicated medical attention.
            </p>
          </div>

          <div className="group flex flex-col items-center text-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:shadow-slate-300/50 hover:-translate-y-3 hover:border-emerald-100">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 mb-6 ring-8 ring-emerald-50/50 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
              <Clock className="size-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Modern Facilities</h3>
            <p className="text-sm leading-relaxed text-slate-500">
              Equipped with in-house pharmacy, diagnostics, and modern imaging services for seamless, single-visit care.
            </p>
          </div>

          <div className="group flex flex-col items-center text-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:shadow-slate-300/50 hover:-translate-y-3 hover:border-indigo-100">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-6 ring-8 ring-indigo-50/50 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
              <Heart className="size-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Trusted by Families</h3>
            <p className="text-sm leading-relaxed text-slate-500">
              Serving the community for over {CLINIC_INFO.yearsOfExperience} years with a reputation built on ethics, trust, and exceptional outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
