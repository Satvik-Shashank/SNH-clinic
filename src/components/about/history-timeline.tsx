import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const TIMELINE = [
  {
    year: '2002',
    title: 'Core Medical Roots',
    description: 'Dr. Ganga Sireesha completes her medical graduation (MBBS) from Dr. NTR University of Health Sciences, establishing the foundation of her medical expertise.',
  },
  {
    year: '2005',
    title: 'The Genesis',
    description: "After completing her specialization (DGO) from Osmania Medical College, Sireesha Poly Clinic opens its doors in Chanda Nagar to serve local communities, filling a vital gap in maternal and fetal health.",
  },
  {
    year: '2012',
    title: 'Infrastructure Upgrade',
    description: 'The clinic transitions into a comprehensive care facility. Advanced infertility evaluation and targeted laparoscopy services are officially launched to serve complex medical needs.',
  },
  {
    year: '2020',
    title: 'Strategic Network Integration',
    description: 'To expand care and emergency responsiveness, partnerships with corporate multi-specialty setups and on-call specialist consultants are established for holistic backup care.',
  },
  {
    year: '2026',
    title: 'Present Legacy',
    description: 'Standing tall with over 21+ years of clinical excellence, the facility is recognized as a trusted, accessible medical pillar in Chanda Nagar with over 690+ highly-rated patient testimonials and thousands of safe deliveries.',
  }
];

export function HistoryTimeline() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100/50 -skew-x-12 transform origin-top-right"></div>
      
      {/* DNA Helix Decorative SVG */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] opacity-10 pointer-events-none -rotate-12">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-900 w-full h-full">
          <path d="M 30,10 C 70,30 30,70 70,90" />
          <path d="M 70,10 C 30,30 70,70 30,90" />
          <line x1="43" y1="21" x2="57" y2="21" />
          <line x1="33" y1="35" x2="67" y2="35" />
          <line x1="43" y1="79" x2="57" y2="79" />
          <line x1="33" y1="65" x2="67" y2="65" />
          <line x1="50" y1="50" x2="50" y2="50" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center md:text-left mb-16 max-w-3xl">
          <Badge className="bg-teal-50 text-teal-700 border-none mb-4 hover:bg-teal-100 px-4 py-1.5 text-sm">Our Journey</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl mb-6">
            The Founding & History Story
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            From a localized consultation room to a Multi-Specialty Women's Healthcare Institute, discover the evolution of Sireesha Nursing Home driven by the vision of Dr. Ganga Sireesha.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12">
          
          {/* Left Column: Timeline */}
          <div className="lg:col-span-7 relative">
            {/* Vertical Line */}
            <div className="absolute left-[15px] top-4 bottom-4 w-px bg-slate-200"></div>

            <div className="space-y-12">
              {TIMELINE.map((item, index) => (
                <div key={index} className="relative flex items-start group">
                  {/* Timeline Dot */}
                  <div className="absolute left-0 size-8 bg-white border-4 border-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-colors z-10 mt-1">
                    <CheckCircle2 className="size-4 text-transparent group-hover:text-white transition-colors" />
                  </div>

                  {/* Content */}
                  <div className="pl-12">
                    <span className="text-3xl md:text-4xl font-black text-blue-600 block mb-2">{item.year}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Images */}
          <div className="lg:col-span-5 relative lg:pl-10 h-full flex flex-col justify-center">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl mb-8 transform hover:scale-105 transition-transform duration-500">
              <img 
                src="/images/hospital_reception.png" 
                alt="Sireesha Nursing Home Reception" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-sm font-semibold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">Welcoming Environment</span>
              </div>
            </div>

            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl md:ml-12 transform hover:scale-105 transition-transform duration-500">
              <img 
                src="/images/nicu_care.png" 
                alt="Dr. Sireesha examining a newborn in NICU" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-sm font-semibold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">Advanced Neonatal Care</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
