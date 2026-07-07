'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Stethoscope } from 'lucide-react';
import { CLINIC_INFO } from '@/lib/utils';

const SLIDER_IMAGES = [
  '/images/slider_1.png',
  '/images/slider_2.png',
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 5000);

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
      clearInterval(timer);
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div className="w-full flex flex-col relative bg-white pb-16 overflow-hidden">
      
      {/* Ambient background for the Quality Health Care section */}
      <div className="absolute inset-0 top-[60vh] z-0 opacity-[0.05] pointer-events-none">
        <Image src="/images/slider_1.png" alt="" fill className="object-cover blur-sm" />
      </div>
      
      {/* 1. Top Sliding Banner */}
      <section className="relative w-full h-[60vh] min-h-[500px] overflow-hidden rounded-b-[3rem] shadow-2xl">
        {SLIDER_IMAGES.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <Image
              src={img}
              alt="Hospital Facility"
              fill
              className="object-cover object-center"
              priority={idx === 0}
            />
            {/* Dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-slate-900/40" />
          </div>
        ))}
        
        {/* Banner Text Overlay */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight max-w-5xl drop-shadow-xl">
            {CLINIC_INFO.name} <br/>
            <span className="text-teal-300">Trusted Multi-Specialty Hospital & Patient Care</span>
          </h1>
          <p className="mt-6 text-white/90 text-lg md:text-xl font-medium max-w-2xl drop-shadow-md">
            "At {CLINIC_INFO.name}, we provide patient-focused care through expert services, advanced technology, and genuine compassion."
          </p>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {SLIDER_IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${idx === currentSlide ? 'w-8 bg-teal-400' : 'w-2 bg-white/50 hover:bg-white/80'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Quality Health Care Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Content */}
          <div 
            ref={textRef}
            className={`lg:col-span-6 flex flex-col relative overflow-hidden bg-[#1e2343] rounded-3xl p-8 lg:p-12 shadow-2xl transform transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            {/* Abstract Background Waves */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-auto text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,160 C320,300 420,0 720,120 C1020,240 1120,60 1440,160 L1440,320 L0,320 Z" stroke="currentColor" strokeWidth="2" />
                <path d="M0,200 C320,100 420,250 720,150 C1020,50 1120,200 1440,100 L1440,320 L0,320 Z" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div className="relative z-10">
              <span className="text-sm font-semibold tracking-wider text-teal-300 mb-4 block">
                Quality Health Care
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-[4rem] font-bold text-white leading-[1.1] tracking-tight mb-6">
                Quality Health Care That Inspires Confidence
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed max-w-lg mb-10">
                Experience healthcare you can trust. Our dedicated medical team provides compassionate, high-quality care for every patient.
              </p>
              
              {/* Split Buttons */}
              <div className="flex flex-wrap items-center gap-6">
                
                {/* Appointment Button */}
                <Link href="/appointments/book" className="group flex items-stretch rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                  <div className="bg-blue-600 text-white font-semibold text-sm px-8 py-4 flex items-center justify-center">
                    Appointment
                  </div>
                  <div className="bg-teal-400 text-white px-4 py-4 flex items-center justify-center group-hover:bg-teal-500 transition-colors">
                    <ArrowRight className="size-4" />
                  </div>
                </Link>

                {/* View Service Button */}
                <Link href="/services" className="group flex items-stretch rounded-full overflow-hidden shadow-md border border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:shadow-lg transition-all hover:-translate-y-0.5">
                  <div className="text-white font-semibold text-sm px-8 py-4 flex items-center justify-center">
                    View service
                  </div>
                  <div className="bg-teal-400 text-white px-4 py-4 flex items-center justify-center group-hover:bg-teal-500 transition-colors">
                    <ArrowRight className="size-4" />
                  </div>
                </Link>
                
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6 relative">
            {/* Decorative colored blobs behind image */}
            <div className="absolute top-1/2 -right-4 lg:-right-12 -translate-y-1/2 size-64 lg:size-96 rounded-full bg-teal-400/30 blur-3xl -z-10" />
            <div className="absolute -bottom-8 -left-4 lg:-left-12 size-48 lg:size-72 rounded-full bg-blue-500/20 blur-3xl -z-10" />
            
            <div className="relative w-full aspect-[4/5] lg:aspect-[3/4] max-w-[500px] mx-auto lg:ml-auto overflow-hidden rounded-[2rem] shadow-2xl z-10">
              <Image 
                src="/images/xray_doctor.png"
                alt="Doctor examining x-ray"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
