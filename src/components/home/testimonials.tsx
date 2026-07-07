import { Star, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

const TESTIMONIALS = [
  {
    name: 'Satheesh',
    role: 'Husband of Patient',
    content: "My wife, Kankanala Vanitha, and I were blessed with a baby boy, and I chose Sireesha Nursing Home for her delivery. It completely exceeded our expectations! The staff and the doctors provided exceptional care throughout the entire process, making us feel completely safe and at home.",
    rating: 5,
  },
  {
    name: 'Praveena Madidi',
    role: 'Maternity Patient',
    content: "Dr. Ganga Sireesha provides personal attention. Moved from Mumbai for my delivery and it was a great experience. Her dedication and the modern facilities they have made all the difference during a crucial time.",
    rating: 5,
  },
  {
    name: 'S. Sindhuja',
    role: 'Maternity Patient',
    content: "Strongly recommend for pregnancy and safe delivery. Dr. Sireesha provided constant guidance for a happy journey. She explains every scan in detail and ensures you are comfortable every step of the way.",
    rating: 5,
  },
  {
    name: 'Rahul',
    role: 'Patient Relative',
    content: "One of the finest doctors for gynecology. Dr. Sireesha is precise and practical. The clinic staff is very well-organized, and the wait times are minimal, which is a big relief.",
    rating: 5,
  },
  {
    name: 'Laxmipriya',
    role: 'Regular Patient',
    content: "Best client-friendly gynecologist who listens with patience. Highly recommend. She never rushes her consultations and genuinely cares about her patients' long-term well-being.",
    rating: 5,
  },
  {
    name: 'Sirisha',
    role: 'Patient',
    content: "Incredibly caring and compassionate doctor. Provided excellent medical care and moral support. The entire nursing home team operates like a family, providing unmatched warmth.",
    rating: 5,
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#1a237e] relative overflow-hidden">
      {/* Decorative background lines */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,50 Q25,25 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white" />
          <path d="M0,70 Q25,45 50,70 T100,70" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white" />
          <path d="M0,30 Q25,55 50,30 T100,30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            What Our Customers Say?
          </h2>
        </div>

        {/* We'll display 3 featured reviews for the staggered layout, but could add a carousel later */}
        <div className="grid gap-6 md:grid-cols-3 items-center">
          {[TESTIMONIALS[2], TESTIMONIALS[0], TESTIMONIALS[1]].map((testimonial, index) => {
            const isCenter = index === 1;
            return (
              <div 
                key={index} 
                className={cn(
                  "relative rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl",
                  isCenter 
                    ? "bg-white shadow-xl scale-105 z-10" 
                    : "bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 shadow-lg hover:bg-white/20"
                )}
              >
                <Quote className={cn(
                  "absolute top-6 right-6 size-10 opacity-20",
                  isCenter ? "text-teal-500 opacity-20" : "text-white"
                )} />
                
                <div className="flex items-center gap-4 mb-6">
                  <div className={cn(
                    "flex size-12 items-center justify-center rounded-full font-bold text-lg",
                    isCenter ? "bg-teal-100 text-teal-700" : "bg-white/20 text-white"
                  )}>
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className={cn("font-bold", isCenter ? "text-slate-900" : "text-white")}>
                      {testimonial.name}
                    </h4>
                    <p className={cn("text-sm", isCenter ? "text-slate-500" : "text-white/70")}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                <p className={cn("leading-relaxed mb-8 text-sm md:text-base", isCenter ? "text-slate-600" : "text-white/90")}>
                  "{testimonial.content}"
                </p>

                <div className="flex gap-1 mt-auto">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className={cn(
                      "size-5 fill-current",
                      isCenter ? "text-amber-400" : "text-amber-400"
                    )} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Simple pagination dots to imply more */}
        <div className="flex justify-center items-center gap-3 mt-12">
          <div className="size-2 rounded-full bg-white/40 cursor-pointer hover:bg-white/70 transition-colors"></div>
          <div className="size-2 rounded-full bg-white/40 cursor-pointer hover:bg-white/70 transition-colors"></div>
          <div className="size-3 rounded-full bg-pink-500 cursor-pointer"></div>
          <div className="size-2 rounded-full bg-white/40 cursor-pointer hover:bg-white/70 transition-colors"></div>
          <div className="size-2 rounded-full bg-white/40 cursor-pointer hover:bg-white/70 transition-colors"></div>
        </div>
      </div>
    </section>
  );
}
