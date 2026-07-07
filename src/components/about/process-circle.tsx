import { Shield, Smartphone, Pill, HeartPulse, Building2, CalendarCheck, Stethoscope } from 'lucide-react';

const FEATURES = [
  {
    title: 'Care Coordination',
    desc: 'We manage referrals, scheduling, reminders, and paperwork so treatment stays organized effortlessly.',
    icon: CalendarCheck,
    position: 'left'
  },
  {
    title: 'Patient Access',
    desc: 'Securely view records, results, messages, and tasks from any device, anytime.',
    icon: Smartphone,
    position: 'left'
  },
  {
    title: 'Pharmacy Counseling',
    desc: 'Dosing, timing, interactions reviewed; practical tips improve adherence and outcomes over time.',
    icon: Pill,
    position: 'left'
  },
  {
    title: 'Insurance & Billing Help',
    desc: 'Clear estimates, benefits explanations, and claim support to avoid financial surprises later.',
    icon: Shield,
    position: 'right'
  },
  {
    title: 'Telehealth Monitoring',
    desc: 'Virtual check-ins and connected devices catch issues early between visits for intervention.',
    icon: HeartPulse,
    position: 'right'
  },
  {
    title: 'Recovery Follow-Ups',
    desc: 'Scheduled check-ins track symptoms and function; plans refined from real-world feedback quickly.',
    icon: Building2,
    position: 'right'
  }
];

export function ProcessCircle() {
  const leftFeatures = FEATURES.filter(f => f.position === 'left');
  const rightFeatures = FEATURES.filter(f => f.position === 'right');

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <span className="text-sm font-bold tracking-wider text-blue-700">Trusted Source for Health Insights</span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mt-2">
            Why Choose Sireesha Nursing Home ?
          </h2>
        </div>

        <div className="relative flex flex-col lg:flex-row items-center justify-between min-h-[600px] gap-8">
          
          {/* Left Features */}
          <div className="w-full lg:w-1/3 flex flex-col gap-12 relative z-10">
            {leftFeatures.map((feature, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center md:items-start lg:items-center text-center md:text-right gap-4 lg:gap-6 group">
                <div className="flex-1 order-2 md:order-1">
                  <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                </div>
                <div className="size-12 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0 shadow-lg order-1 md:order-2 group-hover:scale-110 transition-transform">
                  <feature.icon className="size-5" />
                </div>
              </div>
            ))}
          </div>

          {/* Center Graphic */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] hidden lg:flex items-center justify-center pointer-events-none">
            {/* Outer dotted ring */}
            <div className="absolute inset-0 rounded-full border border-slate-300 border-dashed animate-[spin_60s_linear_infinite]"></div>
            
            {/* Dots on outer ring */}
            {[0, 60, 120, 180, 240, 300].map(deg => (
              <div key={deg} className="absolute w-full h-full" style={{ transform: `rotate(${deg}deg)` }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 size-3 bg-blue-900 rounded-full"></div>
              </div>
            ))}

            {/* Middle thick gradient ring */}
            <div className="absolute inset-8 rounded-full border-[20px] border-blue-500/20"></div>
            <div className="absolute inset-8 rounded-full border-[20px] border-blue-600 border-r-transparent border-b-transparent -rotate-45"></div>

            {/* Labels inside ring */}
            <div className="absolute inset-20">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 text-sm font-bold text-blue-800 tracking-widest bg-slate-50 px-2">Medical Support</span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-sm font-bold text-blue-800 tracking-widest bg-slate-50 px-2 rotate-180">Patient Care</span>
              <span className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-bold text-blue-800 tracking-widest bg-slate-50 px-2">Clinical Service</span>
            </div>

            {/* Core Center */}
            <div className="absolute inset-32 rounded-full bg-blue-100 flex items-center justify-center">
              <div className="absolute inset-4 rounded-full bg-blue-500 animate-pulse opacity-20"></div>
              <div className="size-20 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-2xl relative z-10">
                <Stethoscope className="size-10" />
              </div>
            </div>
          </div>

          {/* Right Features */}
          <div className="w-full lg:w-1/3 flex flex-col gap-12 relative z-10 mt-16 lg:mt-0">
            {rightFeatures.map((feature, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center md:items-start lg:items-center text-center md:text-left gap-4 lg:gap-6 group">
                <div className="size-12 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <feature.icon className="size-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
