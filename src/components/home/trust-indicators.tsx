import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { CLINIC_INFO } from '@/lib/utils';

export function TrustIndicators() {
  return (
    <section className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-20 lg:-mt-24 mb-16">
      <div className="grid grid-cols-1 md:grid-cols-3 shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Block 1: Location */}
        <div className="bg-[#8bb4f6] text-white p-8 flex flex-col justify-between h-full min-h-[300px]">
          <div>
            <h3 className="text-2xl font-bold mb-4">Our Location</h3>
            <div className="h-px w-12 bg-white/40 mb-6" />
            <p className="text-blue-50 text-sm leading-relaxed mb-8">
              Conveniently located in Chanda Nagar, {CLINIC_INFO.name} is always ready to provide you with the best specialized care, right in your neighborhood.
            </p>
          </div>
          <Link href="/contact" className="bg-white text-slate-800 text-xs font-bold uppercase tracking-wider py-4 px-6 rounded flex items-center justify-between hover:bg-slate-50 transition-colors">
            View our Location <ArrowRight className="size-4 text-slate-400" />
          </Link>
        </div>

        {/* Block 3: Appointments */}
        <div className="bg-[#0ebfae] text-white p-8 flex flex-col justify-between h-full min-h-[300px]">
          <div>
            <h3 className="text-2xl font-bold mb-4">Appointments</h3>
            <div className="h-px w-12 bg-white/40 mb-6" />
            <p className="text-teal-50 text-sm leading-relaxed mb-8">
              Call us 24/7 with any emergency or to schedule an appointment and check your health with our leading specialists.
            </p>
          </div>
          <Link href="/appointments/book" className="bg-white text-slate-800 text-xs font-bold uppercase tracking-wider py-4 px-6 rounded flex items-center justify-between hover:bg-slate-50 transition-colors">
            Request An Appointment <ArrowRight className="size-4 text-slate-400" />
          </Link>
        </div>

        {/* Block 4: Stats */}
        <div className="bg-white text-slate-900 p-8 flex flex-col justify-between h-full min-h-[300px]">
          <div className="flex justify-between items-start gap-4 mb-8">
            <div className="text-center">
              <span className="block text-4xl font-bold text-[#465db3] mb-2">99%</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Available<br/>Doctors</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl font-bold text-[#465db3] mb-2">100%</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Smiling<br/>Clients</span>
            </div>
          </div>
          <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="bg-[#0ebfae] text-white text-sm font-bold tracking-wide py-4 px-6 rounded flex items-center justify-center gap-2 hover:bg-teal-500 transition-colors">
            <PhoneCall className="size-4" />
            Call us Today: {CLINIC_INFO.phone}
          </a>
        </div>

      </div>
    </section>
  );
}
