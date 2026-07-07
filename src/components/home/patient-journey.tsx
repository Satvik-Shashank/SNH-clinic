import { Calendar, UserPlus, Stethoscope, HeartPulse, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const JOURNEY_STEPS = [
  {
    icon: Calendar,
    title: 'Book Appointment',
    desc: 'Easily schedule your visit online, via WhatsApp, or through a quick phone call.',
  },
  {
    icon: UserPlus,
    title: 'Hospital Visit',
    desc: 'Arrive at our welcoming facility where our support staff will quickly guide you.',
  },
  {
    icon: Stethoscope,
    title: 'Consultation',
    desc: 'Meet with our expert specialists for a thorough, unhurried diagnosis.',
  },
  {
    icon: HeartPulse,
    title: 'Treatment Plan',
    desc: 'Receive a personalized, evidence-based treatment plan tailored to your needs.',
  },
  {
    icon: CheckCircle2,
    title: 'Follow-up Care',
    desc: 'We stay connected to ensure your complete recovery and continued well-being.',
  },
];

export function PatientJourney() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Badge className="bg-indigo-50 text-indigo-700 border-none mb-4 hover:bg-indigo-100">Patient Journey</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A Seamless Path to Recovery
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            We've streamlined every step of your healthcare journey to ensure it is stress-free, efficient, and deeply comforting.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {JOURNEY_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col items-center text-center group">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-teal-100 rounded-full scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500 z-0" />
                    <div className="relative z-10 flex size-20 items-center justify-center rounded-full bg-white border-4 border-slate-50 text-teal-600 shadow-md transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
                      <Icon className="size-8" />
                    </div>
                    {/* Number Badge */}
                    <div className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-slate-900 text-white text-sm font-bold shadow-sm z-20">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed px-2">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
