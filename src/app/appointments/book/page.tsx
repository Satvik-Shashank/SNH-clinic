import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowRight, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BookAppointmentPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 md:py-24 relative overflow-hidden">
      {/* Decorative Stethoscope Background */}
      <div className="absolute top-1/4 -right-32 w-[800px] h-[800px] opacity-10 pointer-events-none -rotate-12">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-900 w-full h-full">
          <path d="M 50,80 A 30,30 0 0,0 50,20 A 30,30 0 0,0 50,80" />
          <path d="M 25,65 C -5,35 15,-5 50,20" />
          <circle cx="50" cy="80" r="10" />
          <circle cx="50" cy="80" r="4" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16">
          
          {/* Left Column - Benefits & Doctor Card */}
          <div className="space-y-8">
            
            {/* Benefits Card */}
            <div className="bg-[#1a237e] rounded-3xl p-8 md:p-10 text-white shadow-xl">
              <h3 className="text-2xl font-bold leading-snug mb-8">
                Benefits If You Schedule An Appointment
              </h3>
              
              <div className="w-16 h-0.5 bg-white/20 mb-8"></div>
              
              <ul className="space-y-5">
                {[
                  'Analyze the Problems You are Facing',
                  'Free Consultation Until Treatment',
                  'Flexible in Scheduling Time',
                  'Reservations Do Not Require Waiting',
                  '24/7 Support at Any Time',
                  'You can Choose Doctors you Trust'
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <Check className="size-5 text-teal-400 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-white/90">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Doctor Card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100">
              <div className="relative h-48 w-full">
                <Image 
                  src="/images/doctor_patient.png" 
                  alt="Doctor consulting with patient" 
                  fill 
                  className="object-cover opacity-80"
                />
                <div className="absolute top-4 right-4 size-12 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-lg">
                  <svg className="size-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                </div>
              </div>
              <div className="p-8 relative">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">
                  Find The Right Doctor For You Today
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  Experience healthcare you can trust, delivered by a dedicated team committed to compassionate and high-quality care.
                </p>
                <Link href="/doctors" className="inline-flex items-center text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                  View All Doctor <ArrowRight className="size-4 ml-2" />
                </Link>
              </div>
            </div>
            
          </div>

          {/* Right Column - Appointment Form */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Online Appointment
            </h1>
            <p className="text-slate-500 mb-10 pb-6 border-b border-slate-100">
              Take care of your health and that of your family today, 10% Discount for First Appointment!
            </p>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Name*</label>
                  <input type="text" placeholder="Name*" className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Address*</label>
                  <input type="text" placeholder="Address*" className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Phone*</label>
                  <input type="tel" placeholder="Phone*" className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email*</label>
                  <input type="email" placeholder="Email*" className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Select treatment*</label>
                  <select className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-600 appearance-none">
                    <option>Select treatment</option>
                    <option>Gynecology</option>
                    <option>Obstetrics</option>
                    <option>General Surgery</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Select doctor*</label>
                  <select className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-600 appearance-none">
                    <option>Select doctor</option>
                    <option>Dr. Ganga Sireesha</option>
                    <option>Any Available Doctor</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2 relative">
                  <label className="text-sm font-semibold text-slate-700">Appointment Date</label>
                  <div className="relative">
                    <input type="text" placeholder="dd / mm / yyyy" className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                    <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 size-5 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Time To Visit*</label>
                  <select className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-600 appearance-none">
                    <option>Time To Visit</option>
                    <option>Morning (9AM - 12PM)</option>
                    <option>Afternoon (1PM - 4PM)</option>
                    <option>Evening (5PM - 8PM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Note If Any</label>
                <textarea 
                  placeholder="Message..." 
                  className="w-full h-32 p-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                ></textarea>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="size-6 rounded bg-slate-200 flex items-center justify-center shrink-0 cursor-pointer hover:bg-slate-300 transition-colors">
                  {/* Empty checkbox visually */}
                </div>
                <span className="text-sm text-slate-600 font-medium">
                  Accept the Terms and Privacy Policy
                </span>
              </div>

              <div className="pt-6">
                <Button className="bg-pink-600 hover:bg-pink-700 text-white rounded-xl px-12 py-8 h-auto flex flex-col items-center justify-center gap-1 transition-transform hover:scale-105 shadow-lg shadow-pink-600/20">
                  <span className="font-bold text-lg">Submit</span>
                  <span className="text-sm flex items-center gap-2">Appointment <ArrowRight className="size-4" /></span>
                </Button>
              </div>

            </form>

          </div>

        </div>
      </div>
    </div>
  );
}
