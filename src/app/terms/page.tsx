import type { Metadata } from 'next';
import { ShieldCheck, Mail, MapPin, Phone, Scale } from 'lucide-react';
import { CLINIC_INFO } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: `Terms & Conditions | ${CLINIC_INFO.name}`,
  description: `Terms and Conditions for using the digital patient portal, appointment booking, and physical clinic services of Sireesha Nursing Home, Chanda Nagar, Hyderabad.`,
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-slate-100 space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <Scale className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Terms & Conditions</h1>
              <p className="text-xs text-slate-500 mt-1">Last Updated: July 6, 2026</p>
            </div>
          </div>

          <Separator />

          {/* Intro */}
          <p className="text-sm text-slate-600 leading-relaxed">
            Welcome to the digital patient experience platform of <strong>{CLINIC_INFO.name}</strong>. By accessing or using our website, patient portal, real-time messaging, and scheduling features, you agree to comply with and be bound by the following Terms & Conditions. These terms govern your relationship with us regarding your use of this platform and clinic bookings.
          </p>

          {/* Section 1 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              By registering an account, booking an appointment, or using our contact and chat features, you confirm that you are at least 18 years of age (or have parent/guardian consent) and possess the legal authority to enter into this agreement. If you do not agree to these terms, please do not use our digital portal services.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">2. Medical Disclaimer</h2>
            <p className="text-sm text-slate-600 leading-relaxed text-red-700 bg-red-50 p-4 rounded-xl border border-red-100">
              <strong>CRITICAL NOTICE:</strong> The digital patient experience platform, including portal messages and health blogs, is for general information, scheduling, and administrative communication only. <strong>It does not provide emergency medical diagnosis or emergency treatment.</strong> In the event of an acute medical emergency, please call our emergency helpline directly or visit the nearest physical hospital immediately.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">3. Appointment Booking and Scheduling</h2>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1.5">
              <li><strong>Confirmation Basis:</strong> All online appointments are booked on a confirmation-only basis. A requested time slot is pending until confirmed by our reception desk or consulting doctor.</li>
              <li><strong>Cancellation and Rescheduling:</strong> You can reschedule or cancel appointments up to 2 hours prior to the slot. Please be courteous to other patients and cancel early if you cannot make it.</li>
              <li><strong>Double-Booking Prevention:</strong> Our platform uses concurrency validation. You may not reserve multiple overlapping slots with different doctors at the same time.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">4. Patient Responsibilities and Account Security</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              When creating an account on our platform, you agree to:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1.5">
              <li>Provide accurate, truthful, and complete personal and medical information during registration.</li>
              <li>Maintain the confidentiality of your portal credentials (username, password).</li>
              <li>Use the secure messaging portal respectfully and purely for health-related consultations and enquiries. Abusive, spam, or irrelevant content is grounds for immediate account suspension.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">5. Limitation of Liability</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To the fullest extent permitted by applicable laws of India, Sireesha Nursing Home, its directors, doctors, and employees shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our digital portal, or any delay in scheduled appointments due to emergency medical procedures or circumstances beyond our control.
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">6. Governing Law</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              These Terms & Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising under or in connection with these terms shall be subject to the exclusive jurisdiction of the courts of Hyderabad, Telangana.
            </p>
          </div>

          {/* Section 7 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">7. Revisions to Terms</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We reserve the right to revise or modify these terms at any time. Changes will be posted on this page with an updated Last Updated timestamp. Continued use of our platform after changes are posted constitutes your acceptance of the updated terms.
            </p>
          </div>

          <Separator />

          {/* Contacts */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm">Grievances & Enquiries</h3>
            <div className="mt-4 rounded-xl bg-slate-50 p-5 border border-slate-100 space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-teal-600 shrink-0" />
                <span>{CLINIC_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-teal-600 shrink-0" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-teal-600 shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="text-teal-600 hover:underline">{CLINIC_INFO.email}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
