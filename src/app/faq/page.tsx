import type { Metadata } from 'next';
import { HelpCircle, Calendar, ShieldCheck, Stethoscope, Mail } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CLINIC_INFO } from '@/lib/utils';

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${CLINIC_INFO.name}`,
  description: `Find answers to common questions about booking appointments, services, facilities, and general queries at Sireesha Nursing Home, Chanda Nagar, Hyderabad.`,
};

const faqs = {
  appointments: [
    {
      q: 'How do I book an appointment?',
      a: 'You can book an appointment online through our Patient Portal. Simply log in (or register if you are a new patient), select a doctor, choose your preferred date, and submit your request. Our reception desk will review and confirm your slot promptly.',
    },
    {
      q: 'Can I book appointments online?',
      a: 'Yes, our platform is fully digital. Patients can book, reschedule, or cancel consultations online through the dashboard, and view live status updates. No phone call is required, though you are welcome to call if you prefer.',
    },
    {
      q: 'What is the cancellation or rescheduling policy?',
      a: 'We understand that plans change. You can cancel or reschedule upcoming appointments through your patient portal up to 2 hours before the scheduled time. This allows us to offer the slot to other patients in need.',
    },
    {
      q: 'Do I need a referral to see a specialist?',
      a: 'No, you do not need a formal referral to consult with any of our specialists. You can directly book a consultation with our gynecologists, general physicians, pediatricians, or dietitians.',
    },
    {
      q: 'What should I bring to my first appointment?',
      a: 'Please bring a government-issued ID card for registration, any past medical records, laboratory report history, scan records, and a list of current medications you are taking. This helps our doctors get a complete picture of your health.',
    },
  ],
  services: [
    {
      q: 'What medical services does Sireesha Nursing Home offer?',
      a: 'We are a multi-specialty healthcare facility. Our primary focus is on Gynecology, Obstetrics, and Infertility Treatment. We also offer General Medicine, General & Laparoscopic Surgery, Pediatrics & Neonatology, Radiology (Ultrasound/X-ray), and Clinical Nutrition.',
    },
    {
      q: 'Do you provide emergency services?',
      a: 'We provide 24/7 phone support and emergency admissions for acute cases. Our main line is always active for emergency enquiries, especially for obstetric and maternity emergencies.',
    },
    {
      q: 'Is there an on-site pharmacy available?',
      a: 'Yes, we have an in-house pharmacy stocked with essential prescription medications, maternal care products, pediatric supplements, and general pharmaceutical items, open during clinic hours.',
    },
    {
      q: 'Do you offer diagnostic and lab services?',
      a: 'Yes, we have an on-site diagnostic facility. We offer digital X-rays and comprehensive ultrasound scanning (including prenatal/obstetric scans) under the supervision of our radiologist, Dr. PR Swetha.',
    },
    {
      q: 'What types of surgeries are performed at the clinic?',
      a: 'We perform both open and laparoscopic (minimally invasive keyhole) surgeries. Common procedures include laparoscopic gynecological surgeries, appendectomy, gallbladder removal (cholecystectomy), and hernia repairs.',
    },
  ],
  general: [
    {
      q: 'Where is Sireesha Nursing Home located?',
      a: `Our clinic is located at: ${CLINIC_INFO.fullAddress}. It is easily accessible via PJR Enclave Road in Chanda Nagar, Hyderabad.`,
    },
    {
      q: 'What are the clinic hours?',
      a: 'Our registration counter is open Monday to Saturday. However, individual doctor consultation timings vary. When you book an appointment, the system shows the exact slots when each doctor is available.',
    },
    {
      q: 'Is parking available at the facility?',
      a: 'Yes, we have dedicated parking slots for patients and families directly in front of the clinic premises.',
    },
    {
      q: 'Do you accept health insurance plans?',
      a: 'We support cashless insurance claims for specific corporate and government policies, as well as reimbursement documentation. Please check with our reception desk on arrival to verify your specific insurance coverage.',
    },
    {
      q: 'How can I contact the clinic?',
      a: `You can call our primary helpline at ${CLINIC_INFO.phoneDisplay} or email us at ${CLINIC_INFO.email}. For general enquiries, you can also fill out the form on our Contact page.`,
    },
  ],
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-teal-700 via-teal-600 to-teal-800 py-16 md:py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm mb-5">
            <HelpCircle className="size-7" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-teal-100">
            Find answers to common questions about appointments, services, and general clinic operations.
          </p>
        </div>
      </section>

      {/* ── Accordion FAQ ── */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Appointments FAQ */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="size-5 text-teal-600" />
              <h2 className="text-xl font-bold text-slate-900">Appointments & Booking</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-4 w-full">
              {faqs.appointments.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`appointment-${i}`}
                  className="border border-slate-100 bg-white rounded-xl shadow-sm overflow-hidden px-5 py-1"
                >
                  <AccordionTrigger className="text-left font-semibold text-slate-800 hover:text-teal-700 hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed text-sm pt-2 pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Services FAQ */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Stethoscope className="size-5 text-teal-600" />
              <h2 className="text-xl font-bold text-slate-900">Services & Treatments</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-4 w-full">
              {faqs.services.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`service-${i}`}
                  className="border border-slate-100 bg-white rounded-xl shadow-sm overflow-hidden px-5 py-1"
                >
                  <AccordionTrigger className="text-left font-semibold text-slate-800 hover:text-teal-700 hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed text-sm pt-2 pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* General FAQ */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck className="size-5 text-teal-600" />
              <h2 className="text-xl font-bold text-slate-900">General Questions</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-4 w-full">
              {faqs.general.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`general-${i}`}
                  className="border border-slate-100 bg-white rounded-xl shadow-sm overflow-hidden px-5 py-1"
                >
                  <AccordionTrigger className="text-left font-semibold text-slate-800 hover:text-teal-700 hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed text-sm pt-2 pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Still Have Questions Box */}
          <Card className="border-0 shadow-lg bg-slate-900 text-white rounded-2xl overflow-hidden mt-16">
            <CardContent className="p-8 text-center space-y-4 max-w-xl mx-auto">
              <HelpCircle className="size-10 mx-auto text-teal-400" />
              <h3 className="text-xl font-bold">Still Have Questions?</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                If you couldn&apos;t find what you were looking for, please don&apos;t hesitate to contact us. 
                Our customer desk is happy to assist you.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/contact">
                  <Button className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white rounded-lg">
                    Contact Us
                  </Button>
                </Link>
                <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}>
                  <Button variant="outline" className="w-full sm:w-auto border-white/20 hover:bg-white/10 text-white rounded-lg">
                    Call {CLINIC_INFO.phoneDisplay}
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
