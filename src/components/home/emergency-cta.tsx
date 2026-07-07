import Link from 'next/link';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CLINIC_INFO } from '@/lib/utils';

export function EmergencyCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-16 text-center shadow-2xl sm:px-12 md:py-20">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="absolute -top-40 -left-40 size-96 rounded-full bg-teal-500 blur-3xl opacity-20 pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 size-96 rounded-full bg-red-500 blur-3xl opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-white">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-500/20 border border-red-500/30 px-4 py-1.5 text-sm font-semibold text-red-300 mb-6">
            <span className="size-2 animate-pulse rounded-full bg-red-500" />
            24/7 Emergency Care Available
          </div>
          
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl tracking-tight">
            Need Immediate Medical Attention?
          </h2>
          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Our emergency department is fully equipped and staffed round-the-clock to handle all medical emergencies. Don't wait—contact us immediately.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-6 text-base font-bold shadow-lg shadow-red-900/20 transition-all hover:scale-105 active:scale-95 border-none">
                <Phone className="size-5 mr-2" />
                Call Emergency
              </Button>
            </a>
            <a href="https://wa.me/919133577773" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border-white/20 text-white rounded-full px-8 py-6 text-base font-semibold backdrop-blur-sm transition-all">
                <MessageCircle className="size-5 mr-2" />
                WhatsApp
              </Button>
            </a>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto bg-white hover:bg-slate-100 border-white text-slate-900 rounded-full px-8 py-6 text-base font-semibold transition-all">
                <MapPin className="size-5 mr-2 text-teal-600" />
                Get Directions
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
