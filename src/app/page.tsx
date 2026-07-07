import { Hero } from '@/components/home/hero';
import { MeetDoctors } from '@/components/home/meet-doctors';
import { TrustIndicators } from '@/components/home/trust-indicators';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { Specialities } from '@/components/home/specialities';
import { PromoBanner } from '@/components/home/promo-banner';
import { Facilities } from '@/components/home/facilities';
import { Testimonials } from '@/components/home/testimonials';
import { FAQ } from '@/components/home/faq';
import { EmergencyCTA } from '@/components/home/emergency-cta';
import { AboutOverview } from '@/components/home/about-overview';
import { PatientChoice } from '@/components/home/patient-choice';
import { BlogPreview } from '@/components/home/blog-preview';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Premium Hero Section */}
      <Hero />

      {/* 1.5 Meet Our Doctors (Moved up) */}
      <MeetDoctors />

      {/* 2. Quick Trust Indicators */}
      <TrustIndicators />

      {/* 2.5 About Overview (Investing in your health) */}
      <AboutOverview />

      {/* 2.75 Patient Choice Collage */}
      <PatientChoice />

      {/* 3. Why Choose Us */}
      <WhyChooseUs />

      {/* 4. Our Specialities */}
      <Specialities />

      {/* 4.5. Promotional Banner */}
      <PromoBanner />

      {/* 7. Facilities */}
      <Facilities />

      {/* 8. Patient Testimonials */}
      <Testimonials />

      {/* 8.5 Health Updates / Blog */}
      <BlogPreview />

      {/* 9. FAQ Accordion */}
      <FAQ />

      {/* 10. Emergency CTA Banner */}
      <EmergencyCTA />
    </div>
  );
}
