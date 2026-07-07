import { ArrowUpRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

const FAQS = [
  {
    question: 'How Do I Schedule An Appointment?',
    answer: 'Bring your ID, insurance card, and any current medications or medical records for your first visit. You can easily schedule an appointment by calling us or booking online.',
  },
  {
    question: 'What If I Have Difficulty Paying For My Expenses?',
    answer: 'We offer flexible payment options and work with most major insurance providers. Our financial counselors are available to help you understand your coverage and payment plans.',
  },
  {
    question: 'How Are Treatment Plans Customized For Individual Needs?',
    answer: 'Our specialists conduct thorough initial consultations to understand your medical history and specific health goals, ensuring every treatment plan is tailored uniquely for you.',
  },
  {
    question: 'Do You Accept Health Insurance?',
    answer: 'Yes, we accept a wide range of health insurance plans. Our billing department will gladly assist you in verifying your coverage and processing claims during admission.',
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column */}
          <div>
            <div className="mb-4">
              <span className="text-sm font-semibold tracking-wider text-blue-700 uppercase">
                FAQS
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight mb-6">
              Helping You Understand Healthcare
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Our commitment to excellence, compassion, and personalized treatment has earned the trust of countless patients. Discover what sets our care apart.
            </p>
            <Button className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 h-auto text-base font-semibold transition-transform hover:scale-105 shadow-md">
              Read more <span className="ml-2 w-8 h-8 rounded-full bg-teal-400 flex items-center justify-center"><ArrowUpRight className="size-4" /></span>
            </Button>
          </div>

          {/* Right Column */}
          <div className="relative">
            {/* Subtle background element as seen in the template */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
              <svg width="200" height="400" viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 0C44.7715 0 0 44.7715 0 100C0 155.228 44.7715 200 100 200C155.228 200 200 244.772 200 300C200 355.228 155.228 400 100 400" stroke="#1E40AF" strokeWidth="40"/>
              </svg>
            </div>

            <Accordion className="w-full relative z-10">
              {FAQS.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-blue-200 py-2">
                  <AccordionTrigger className="text-left font-bold text-lg text-slate-900 hover:text-blue-700 hover:no-underline py-4 [&[data-state=open]>div>svg]:rotate-45 [&[data-state=open]>div]:border-blue-700 [&[data-state=open]>div]:text-blue-700 [&>svg]:hidden">
                    <div className="flex items-center justify-between w-full">
                      {faq.question}
                      <div className="flex-shrink-0 ml-4 size-8 rounded-full border border-teal-300 text-teal-500 flex items-center justify-center transition-all duration-300">
                        <ArrowUpRight className="size-4 transition-transform duration-300" />
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 leading-relaxed pr-12 pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

        </div>
      </div>
    </section>
  );
}
