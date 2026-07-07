'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PlayCircle, ShieldCheck, Stethoscope, Award, HeartPulse } from 'lucide-react';

export function AboutOverview() {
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
    <section className="py-24 bg-[#f8f9fa] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Images and Badges */}
          <div className="relative flex justify-center lg:justify-start">
            
            {/* Main Image */}
            <div className="relative h-[500px] w-[70%] rounded-2xl overflow-hidden shadow-2xl z-10">
              <Image 
                src="/images/hands_xray.png" 
                alt="Medical professionals examining x-ray" 
                fill 
                className="object-cover"
              />
            </div>

            {/* Top Left Teal Badge */}
            <div className="absolute top-20 -left-4 md:left-4 w-64 bg-[#0ebfae] rounded-xl p-8 shadow-xl text-white z-20">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="size-6 text-pink-500" />
              </div>
              <h3 className="text-xl font-bold leading-tight mb-4">
                Trusted Medical Care For Every Loved One.
              </h3>
              <div className="flex gap-1">
                <div className="w-4 h-1 bg-white" />
                <div className="w-2 h-1 bg-pink-500" />
              </div>
            </div>

          </div>

          {/* Right Side: Content */}
          <div 
            ref={textRef}
            className={`lg:pl-8 transform transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="mb-4">
              <span className="text-sm font-bold tracking-wider text-[#465db3]">
                Caring for You Starts with Who We Are
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight mb-6">
              Investing In Your Health,<br/>Investing In Your Future
            </h2>
            
            <p className="text-sm text-slate-500 leading-relaxed mb-10 max-w-lg">
              Our team of skilled professionals is committed to providing personalized, compassionate care. With a focus. Our team of skilled professionals is committed to providing personalized, compassionate care. With a focus.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="flex items-center gap-4 p-4 rounded bg-white border border-pink-200">
                <div className="size-10 rounded-full bg-[#0ebfae] text-white flex items-center justify-center shrink-0">
                  <HeartPulse className="size-5" />
                </div>
                <span className="font-bold text-xs text-slate-900">Emergency Help</span>
              </div>
              
              <div className="flex items-center gap-4 p-4 rounded bg-white border border-pink-200">
                <div className="size-10 rounded-full bg-[#0ebfae] text-white flex items-center justify-center shrink-0">
                  <Stethoscope className="size-5" />
                </div>
                <span className="font-bold text-xs text-slate-900">Qualified Doctor</span>
              </div>

              <div className="flex items-center gap-4 p-4 rounded bg-white border border-pink-200">
                <div className="size-10 rounded-full bg-[#0ebfae] text-white flex items-center justify-center shrink-0">
                  <Award className="size-5" />
                </div>
                <span className="font-bold text-xs text-slate-900">Best Professional</span>
              </div>

              <div className="flex items-center gap-4 p-4 rounded bg-white border border-pink-200">
                <div className="size-10 rounded-full bg-[#0ebfae] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="size-5" />
                </div>
                <span className="font-bold text-xs text-slate-900">Medical Treatment</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
