'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowRight, HeartPulse } from 'lucide-react';
import { CLINIC_INFO } from '@/lib/utils';

export function PatientChoice() {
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
    <section className="py-24 bg-[#1e2343] relative overflow-hidden">
      {/* Abstract Background Waves */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-auto text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,160 C320,300 420,0 720,120 C1020,240 1120,60 1440,160 L1440,320 L0,320 Z" stroke="currentColor" strokeWidth="2" />
          <path d="M0,200 C320,100 420,250 720,150 C1020,50 1120,200 1440,100 L1440,320 L0,320 Z" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content */}
          <div 
            ref={textRef}
            className={`flex flex-col transform transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <span className="text-sm font-semibold tracking-wider text-teal-300 mb-4">
              Why Patients Choose Us Every Day
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Commitment to Excellence,<br/>Embracing Compassion
            </h2>
            <p className="text-slate-300 leading-relaxed mb-8 max-w-lg">
              Our team of skilled professionals is committed to providing personalized, compassionate care. We prioritize your well-being through every step of your health journey.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                'Highly experienced specialists you can trust.',
                'We accept major insurance plans and offer clear pricing.',
                'State-of-the-art facilities with advanced technology.',
                'We ensure you receive prompt and effective care.'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 flex size-5 items-center justify-center rounded-full bg-teal-500/20 text-teal-400 shrink-0">
                    <Check className="size-3.5" />
                  </div>
                  <span className="text-slate-200">{item}</span>
                </li>
              ))}
            </ul>

            <Link href="/about" className="group inline-flex items-center self-start">
              <div className="border border-white/20 text-white hover:border-white hover:bg-white hover:text-[#1e2343] transition-colors rounded-l-full px-6 py-3 text-sm font-semibold">
                Read more
              </div>
              <div className="bg-[#0ebfae] text-white p-3 rounded-r-full group-hover:bg-[#0da697] transition-colors">
                <ArrowRight className="size-4" />
              </div>
            </Link>
          </div>

          {/* Right Side: Collage */}
          <div className="relative h-[600px] w-full hidden md:block">
            {/* Top Right Image */}
            <div className="absolute top-0 right-0 w-[55%] h-[40%] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#1e2343] z-10">
              <Image src="/images/slider_1.png" alt="Surgical Team" fill className="object-cover" />
            </div>

            {/* Middle Left Image */}
            <div className="absolute top-1/4 left-0 w-[45%] h-[35%] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#1e2343] z-20">
              <Image src="/images/slider_2.png" alt="Medical Equipment" fill className="object-cover" />
            </div>

            {/* Bottom Image */}
            <div className="absolute bottom-10 left-10 w-[60%] h-[40%] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#1e2343] z-30">
              <Image src="/images/hands_xray.png" alt="Doctor consulting" fill className="object-cover" />
            </div>

            {/* Teal Stats Box */}
            <div className="absolute bottom-0 right-10 w-[35%] aspect-square bg-[#0ebfae] rounded-2xl shadow-xl flex flex-col items-center justify-center text-white z-40 p-4 text-center">
              <HeartPulse className="size-8 opacity-50 mb-3" />
              <div className="text-3xl lg:text-4xl font-bold mb-1">15,000+</div>
              <div className="text-sm font-medium opacity-90">Happy Patients</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
