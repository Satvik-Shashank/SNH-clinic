import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Stethoscope } from 'lucide-react';

export function PromoBanner() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-teal-600 px-6 py-12 md:px-12 md:py-16 shadow-2xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 transform hover:scale-[1.01] transition-transform duration-500">
          
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 size-64 rounded-full bg-teal-500 blur-3xl opacity-50 pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 size-64 rounded-full bg-blue-500 blur-3xl opacity-50 pointer-events-none" />
          
          <div className="relative z-10 flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Comprehensive Preventive Health Checkups
            </h2>
            <p className="text-teal-100 text-lg max-w-2xl">
              Prevention is better than cure. Discover our range of tailored health checkup packages designed for every age group and lifestyle.
            </p>
          </div>
          
          <div className="relative z-10 shrink-0">
            <Link href="/appointments/book">
              <Button size="lg" className="bg-white text-teal-700 hover:bg-slate-100 rounded-full px-8 py-6 text-lg font-bold shadow-xl shadow-teal-900/20 group">
                <Stethoscope className="mr-2 size-5 group-hover:scale-110 transition-transform" />
                View Packages
              </Button>
            </Link>
          </div>
          
        </div>
      </div>
    </section>
  );
}
