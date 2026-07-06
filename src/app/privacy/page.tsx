import type { Metadata } from 'next';
import { ShieldCheck, Mail, MapPin, Phone, Lock } from 'lucide-react';
import { CLINIC_INFO } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: `Privacy Policy | ${CLINIC_INFO.name}`,
  description: `Privacy Policy for Sireesha Nursing Home. Read about how we collect, protect, and process patient healthcare data in compliance with the Digital Personal Data Protection (DPDP) Act 2023.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-slate-100 space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <Lock className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Privacy Policy</h1>
              <p className="text-xs text-slate-500 mt-1">Last Updated: July 6, 2026</p>
            </div>
          </div>

          <Separator />

          {/* Intro */}
          <p className="text-sm text-slate-600 leading-relaxed">
            At <strong>{CLINIC_INFO.name}</strong>, we are committed to protecting the privacy, confidentiality, and security of your personal and health-related data. This Privacy Policy describes how we collect, store, process, and disclose your personal information when you use our website, patient experience platform, and physical clinic facilities, in compliance with the <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> of India, and other applicable medical regulatory guidelines.
          </p>

          {/* Section 1 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We collect information that you directly provide to us, including:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1.5">
              <li><strong>Personal Identifiers:</strong> Name, phone number, email address, date of birth, gender, and physical address.</li>
              <li><strong>Clinical Information:</strong> Medical records, symptoms, diagnoses, pregnancy details, laboratory reports, scan files, prescription histories, and relevant family medical backgrounds.</li>
              <li><strong>Authentication Data:</strong> Usernames, passwords, and security logs for accessing our digital patient portal.</li>
              <li><strong>Billing Data:</strong> Transaction records, insurance details, and payment histories (we do not store raw credit card numbers).</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">2. How We Use Your Information</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We process your data strictly for legitimate medical and operational purposes:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1.5">
              <li>To provide medical consultations, treatments, deliveries, and surgical services.</li>
              <li>To manage appointment bookings, confirmations, queue status, and schedule changes.</li>
              <li>To coordinate lab diagnostics, digital scans, and prescription fulfillment.</li>
              <li>To maintain secure communication channels between patients, doctors, and receptionist users.</li>
              <li>To issue transaction bills and process cashless or reimbursement health insurance claims.</li>
              <li>To maintain audit logs for system security and regulatory compliance.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">3. Data Security and Confidentiality</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sireesha Nursing Home implements production-grade security safeguards to prevent unauthorized access, alteration, disclosure, or destruction of your personal health information:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1.5">
              <li><strong>Encryption:</strong> Data transmitted via our platform is secured using SSL/TLS encryption. All clinical databases and backups are encrypted at rest.</li>
              <li><strong>Access Control:</strong> We enforce strict Role-Based Access Control (RBAC). Your medical files are accessible only to authorized consulting doctors and clinical staff directly involved in your care.</li>
              <li><strong>Audit Logging:</strong> All state changes, user logins, and database alterations are logged in an immutable audit trail for accountability.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">4. DPDP Act 2023 Rights of Patients</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Under the Indian Digital Personal Data Protection Act, 2023, you hold the following rights:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1.5">
              <li><strong>Right to Access:</strong> You can request a summary of the personal data we hold about you and the processing activities performed.</li>
              <li><strong>Right to Correction & Erasure:</strong> You can request the correction of inaccurate data, or erasure of personal records when they are no longer necessary for the purpose they were collected.</li>
              <li><strong>Right to Withdraw Consent:</strong> You may withdraw your consent for future data processing. Note that withdrawing consent might impact our ability to deliver certain healthcare portal services.</li>
              <li><strong>Grievance Redressal:</strong> You have the right to register a grievance regarding data processing with our Data Protection Officer.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">5. Third-Party Services</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We do not sell, rent, or trade your personal health data to third-party companies. We may share specific data only with trusted service providers critical to your care, such as cloud storage services (e.g., S3), email services, and diagnostic laboratory partners, under strict confidentiality agreements.
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">6. Privacy Contacts</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For any questions, concerns, or requests regarding this Privacy Policy or your data protection rights, please contact our administrative desk:
            </p>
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
