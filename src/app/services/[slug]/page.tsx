import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Heart,
  Baby,
  Sparkles,
  Activity,
  Scissors,
  ScanLine,
  Apple,
  Stethoscope,
  ArrowRight,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import { SERVICES, DOCTORS, CLINIC_INFO } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Baby,
  Sparkles,
  Activity,
  Scissors,
  ScanLine,
  Apple,
  Stethoscope,
};

type ServiceDetail = {
  description: string[];
  highlights: string[];
  faqs: { question: string; answer: string }[];
};

const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  gynecology: {
    description: [
      'At Sireesha Nursing Home, our gynecology department provides comprehensive women\'s reproductive health services led by Dr. Ganga Sireesha, who brings over 20 years of clinical expertise. We offer thorough evaluation and management of menstrual disorders including irregular periods, heavy menstrual bleeding (menorrhagia), painful periods (dysmenorrhea), and premenstrual syndrome. Our approach combines advanced diagnostic methods with personalised treatment plans to address each patient\'s unique needs.',
      'Our cervical screening and preventive care programme includes regular Pap smears, HPV screening, and early detection of cervical abnormalities. We provide expert management of conditions such as uterine fibroids, ovarian cysts, endometriosis, and pelvic inflammatory disease. Our minimally invasive diagnostic procedures include colposcopy and hysteroscopy for accurate diagnosis and targeted treatment.',
      'We also specialise in menopause management, offering hormone replacement therapy counselling, bone density assessment, and lifestyle modification guidance to help women navigate perimenopause and postmenopause with comfort and confidence. Our clinic provides a supportive, private environment where women can discuss sensitive health concerns openly.',
    ],
    highlights: [
      'Menstrual disorder evaluation and treatment',
      'Cervical screening and Pap smears',
      'Fibroid and ovarian cyst management',
      'Endometriosis diagnosis and treatment',
      'Menopause and HRT counselling',
      'Pelvic floor health assessment',
    ],
    faqs: [
      {
        question: 'How often should I get a gynecological check-up?',
        answer:
          'We recommend an annual gynecological examination for all women above 21 years of age. Women with specific conditions such as PCOD, fibroids, or a family history of cervical or breast cancer may need more frequent visits as advised by the doctor.',
      },
      {
        question: 'What should I expect during my first gynecology visit?',
        answer:
          'Your first visit will include a detailed medical history discussion, a general physical examination, and any necessary tests such as a Pap smear or ultrasound. Dr. Ganga Sireesha ensures a comfortable and private consultation experience.',
      },
      {
        question: 'Do you treat PCOD/PCOS?',
        answer:
          'Yes, we provide comprehensive PCOD/PCOS management including hormonal evaluation, ultrasound assessment, lifestyle counselling, medication management, and long-term follow-up to manage symptoms and improve reproductive health.',
      },
    ],
  },
  obstetrics: {
    description: [
      'Our obstetrics department provides complete pregnancy care from conception through delivery and beyond. Led by Dr. Ganga Sireesha with support from neonatologist Dr. Mrudula Krishna, our team ensures the highest standard of maternal and newborn care. We offer comprehensive antenatal care including regular check-ups, growth monitoring, nutritional guidance, and screening for gestational diabetes and preeclampsia.',
      'We are equipped to manage both normal and high-risk pregnancies, including cases of gestational diabetes, pregnancy-induced hypertension, placenta previa, and multiple pregnancies. Our delivery services include natural deliveries, assisted deliveries, and caesarean sections performed with modern surgical techniques to ensure the safety of both mother and baby. Our neonatal team is available round the clock for immediate newborn care.',
      'Postnatal care at Sireesha Nursing Home includes lactation counselling, newborn screening, immunisation guidance, and postpartum health monitoring. Dr. Mrudula Krishna, our neonatologist with specialised training from the USA in neonatal nutrition, provides expert care for newborns including premature and low-birth-weight babies.',
    ],
    highlights: [
      'Complete antenatal care and monitoring',
      'High-risk pregnancy management',
      'Normal and caesarean deliveries',
      'Gestational diabetes screening',
      '24/7 neonatal care support',
      'Postnatal and lactation counselling',
    ],
    faqs: [
      {
        question: 'When should I schedule my first prenatal visit?',
        answer:
          'We recommend scheduling your first prenatal visit as soon as you confirm your pregnancy, ideally within the first 6–8 weeks. Early antenatal registration allows us to perform baseline tests, start folic acid supplementation, and plan your care throughout the pregnancy.',
      },
      {
        question: 'Do you handle high-risk pregnancies?',
        answer:
          'Yes, our team is experienced in managing high-risk pregnancies including those complicated by gestational diabetes, hypertension, previous caesarean deliveries, advanced maternal age, and multiple pregnancies. We have round-the-clock monitoring facilities and an experienced neonatologist on our team.',
      },
      {
        question: 'What newborn care services do you provide?',
        answer:
          'Dr. Mrudula Krishna, our neonatologist, provides comprehensive newborn care including immediate postnatal assessment, newborn screening, vaccination guidance, breastfeeding support, and management of neonatal conditions. She also offers paediatric nutrition counselling for infants and children.',
      },
    ],
  },
  'infertility-treatment': {
    description: [
      'Sireesha Nursing Home offers compassionate and evidence-based infertility treatment services for couples struggling to conceive. Dr. Ganga Sireesha, with over 20 years of experience in reproductive medicine, provides thorough fertility assessments including hormonal profiling (FSH, LH, AMH, thyroid function), semen analysis, tubal patency testing, and ovulation tracking through serial ultrasound monitoring.',
      'Our treatment protocols include ovulation induction with medications such as clomiphene citrate and letrozole, timed intercourse guidance, and intrauterine insemination (IUI) counselling. We specialise in the management of Polycystic Ovarian Disease (PCOD), one of the leading causes of infertility in Indian women, with a comprehensive approach that combines hormonal therapy, insulin sensitisers, lifestyle modifications, and weight management.',
      'We understand the emotional journey of infertility and provide a supportive environment for all our patients. Each couple receives a personalised treatment plan based on their specific diagnosis, age factors, and reproductive goals. For cases requiring advanced reproductive technologies such as IVF, we provide appropriate referrals and pre-treatment preparation to partner centres.',
    ],
    highlights: [
      'Comprehensive fertility assessment',
      'Hormonal profiling and evaluation',
      'Ovulation induction and monitoring',
      'IUI counselling and preparation',
      'PCOD/PCOS management',
      'Couples counselling and support',
    ],
    faqs: [
      {
        question: 'When should a couple seek fertility evaluation?',
        answer:
          'We recommend a fertility evaluation if a couple has been trying to conceive for over 12 months (or 6 months if the woman is over 35 years). Earlier evaluation may be needed if there are known conditions such as irregular periods, PCOD, endometriosis, or a history of pelvic surgery.',
      },
      {
        question: 'What tests are involved in infertility assessment?',
        answer:
          'The initial assessment includes hormonal blood tests (Day 2/3 FSH, LH, AMH, thyroid, prolactin), ultrasound for ovarian reserve and uterine assessment, semen analysis for the male partner, and possibly a hysterosalpingogram (HSG) to check tubal patency. Additional tests are ordered based on individual cases.',
      },
      {
        question: 'Do you offer IVF treatment?',
        answer:
          'While we do not perform IVF procedures on-site, we provide complete pre-IVF evaluation, ovulation induction, IUI, and PCOD management. For patients who require IVF, we facilitate referrals to trusted IVF centres and continue to support patients through the process.',
      },
    ],
  },
  diabetology: {
    description: [
      'Our diabetology services provide comprehensive diabetes care under the expertise of Dr. Ganga Kiran, an experienced general physician with over 15 years in internal medicine. We manage all forms of diabetes including Type 1, Type 2, gestational diabetes, and pre-diabetic conditions. Our approach focuses on early detection through regular screening, accurate diagnosis, and individualised management plans that address each patient\'s lifestyle, diet, and medical needs.',
      'Treatment at our clinic includes oral medication management, insulin therapy initiation and dose adjustment, continuous glucose monitoring guidance, and screening for diabetic complications such as diabetic retinopathy, neuropathy, nephropathy, and cardiovascular risk factors. We work closely with our in-house nutritionist, Dr. Asma Tabassum, to provide integrated diabetes meal planning and dietary counselling.',
      'We emphasise patient education and lifestyle counselling as cornerstones of effective diabetes management. Our team helps patients understand their condition, manage their medications, monitor blood sugar levels, maintain an active lifestyle, and make dietary choices that support long-term glycaemic control. Regular follow-up visits ensure that treatment plans are adjusted based on HbA1c levels and clinical progress.',
    ],
    highlights: [
      'Type 1 and Type 2 diabetes management',
      'Insulin therapy and dose optimisation',
      'Gestational diabetes screening and care',
      'Diabetic complication screening',
      'Lifestyle and dietary counselling',
      'Regular HbA1c monitoring',
    ],
    faqs: [
      {
        question: 'How often should I get my blood sugar checked?',
        answer:
          'For diagnosed diabetics, we recommend fasting and postprandial blood sugar tests every 1–3 months and an HbA1c test every 3 months. For those at risk (family history, obesity, PCOD), annual screening is advised. Your doctor will recommend a monitoring schedule based on your condition.',
      },
      {
        question: 'Do you provide dietary guidance for diabetes?',
        answer:
          'Yes, we offer integrated diabetes care with in-house nutritionist Dr. Asma Tabassum who creates personalised meal plans. These plans are designed considering your medication schedule, activity levels, cultural food preferences, and glycaemic targets.',
      },
      {
        question: 'Can diabetes be managed without insulin?',
        answer:
          'Many patients with Type 2 diabetes can be managed effectively with oral medications, dietary modifications, regular exercise, and weight management — especially when detected early. Dr. Ganga Kiran will assess your condition and recommend the most appropriate treatment approach.',
      },
    ],
  },
  'laparoscopic-surgery': {
    description: [
      'Sireesha Nursing Home offers advanced laparoscopic (keyhole) surgery services for both gynecological and general surgical conditions. Our surgical team, comprising Dr. Ganga Sireesha (gynecological laparoscopy) and Dr. A Nagendra Prasad (general laparoscopic surgery), brings combined surgical expertise of over 35 years. Laparoscopic surgery uses small incisions and a camera to perform procedures with greater precision and significantly less tissue trauma than traditional open surgery.',
      'Our gynecological laparoscopic procedures include laparoscopic ovarian cystectomy, laparoscopic myomectomy (fibroid removal), diagnostic laparoscopy for infertility evaluation, laparoscopic hysterectomy, and treatment of ectopic pregnancies. For general surgery, we perform laparoscopic cholecystectomy (gallbladder removal), laparoscopic appendectomy, and laparoscopic hernia repair using the latest mesh repair techniques.',
      'The benefits of laparoscopic surgery include smaller incisions (typically 5–10mm), reduced post-operative pain, shorter hospital stays (often 24–48 hours), faster return to daily activities, minimal scarring, and lower risk of wound infections. Our operation theatre is equipped with high-definition laparoscopic systems and modern anaesthesia support to ensure patient safety and optimal surgical outcomes.',
    ],
    highlights: [
      'Laparoscopic ovarian cystectomy',
      'Laparoscopic myomectomy and hysterectomy',
      'Laparoscopic cholecystectomy',
      'Laparoscopic appendectomy',
      'Laparoscopic hernia repair',
      'Diagnostic laparoscopy',
    ],
    faqs: [
      {
        question: 'What is the recovery time for laparoscopic surgery?',
        answer:
          'Most patients can return home within 24–48 hours after laparoscopic surgery and resume normal daily activities within 1–2 weeks, compared to 4–6 weeks for open surgery. Recovery time varies depending on the specific procedure, and your surgeon will provide detailed post-operative instructions.',
      },
      {
        question: 'Is laparoscopic surgery safe?',
        answer:
          'Yes, laparoscopic surgery is a well-established, safe surgical approach with lower complication rates than open surgery for most conditions. Our surgeons have extensive experience performing these procedures. As with any surgery, risks are discussed thoroughly during your pre-operative consultation.',
      },
      {
        question: 'Which conditions can be treated laparoscopically?',
        answer:
          'Common conditions include gallstones, appendicitis, hernias, ovarian cysts, uterine fibroids, endometriosis, ectopic pregnancy, and infertility evaluation. During your consultation, the surgeon will determine if a laparoscopic approach is suitable for your specific condition.',
      },
    ],
  },
  'radiology-diagnostics': {
    description: [
      'Our radiology and diagnostic imaging department, led by Dr. PR Swetha (MD Radiology), provides accurate and timely diagnostic services that support clinical decision-making across all departments. With over 10 years of experience in diagnostic radiology, Dr. Swetha ensures that every scan is interpreted with precision and clinical relevance, helping our doctors provide the most appropriate treatment for each patient.',
      'We offer a range of ultrasound services including obstetric ultrasound (dating scan, NT scan, anomaly scan, growth scan), gynecological ultrasound for conditions like fibroids and ovarian cysts, abdominal ultrasound, thyroid and breast imaging, and musculoskeletal ultrasound. Our digital X-ray facility provides rapid imaging for chest, skeletal, and abdominal conditions with minimal radiation exposure.',
      'All diagnostic reports are prepared promptly and discussed with the referring physician to ensure seamless continuity of care. Our department follows strict quality protocols for equipment calibration and image standardisation. For specialised imaging such as CT or MRI that is not available on-site, we coordinate with partner diagnostic centres to ensure patients receive the complete diagnostic work-up they need.',
    ],
    highlights: [
      'Obstetric ultrasound (all trimesters)',
      'Gynecological and pelvic imaging',
      'Abdominal and thyroid ultrasound',
      'Digital X-ray services',
      'Same-day reporting',
      'Expert image interpretation',
    ],
    faqs: [
      {
        question: 'Do I need an appointment for ultrasound or X-ray?',
        answer:
          'While walk-in patients are accommodated when possible, we recommend scheduling an appointment for ultrasound examinations to minimise waiting time. X-rays are generally available on a walk-in basis during clinic hours. Please call us to check availability.',
      },
      {
        question: 'How soon will I get my diagnostic reports?',
        answer:
          'Most ultrasound and X-ray reports are available on the same day, often within a few hours. Urgent or emergency scans are prioritised and reported immediately. Digital copies of reports can be provided for your records.',
      },
      {
        question: 'Is ultrasound safe during pregnancy?',
        answer:
          'Yes, diagnostic ultrasound has been used safely in obstetrics for decades and does not use ionising radiation. It is the primary imaging method for monitoring pregnancy health and foetal development. Our team follows all standard guidelines for safe prenatal imaging.',
      },
    ],
  },
  'nutrition-dietetics': {
    description: [
      'Our nutrition and dietetics department is led by Dr. Asma Tabassum, a qualified clinical nutritionist and dietitian with an MSc in Nutrition and PGDC certification. With over 8 years of clinical experience, she provides evidence-based nutritional counselling and personalised diet plans for a wide range of health conditions. Every diet plan is tailored to the individual\'s medical needs, cultural food preferences, lifestyle, and health goals.',
      'Our therapeutic nutrition services cover pregnancy nutrition (trimester-wise meal planning and supplementation), diabetes meal planning (carbohydrate counting, glycaemic index-based diets), weight management programmes (both weight loss and healthy weight gain), paediatric and child nutrition, nutrition for PCOD/PCOS management, post-surgical dietary guidance, and nutrition support for chronic conditions like hypertension and thyroid disorders.',
      'We believe that nutrition is a fundamental pillar of health and healing. Our consultations include detailed dietary assessment, body composition analysis, customised meal plans with practical recipe suggestions, and regular follow-up sessions to track progress and make adjustments. Dr. Asma works collaboratively with other departments — particularly diabetology, obstetrics, and gynecology — to provide integrated care that addresses both medical treatment and nutritional optimisation.',
    ],
    highlights: [
      'Personalised therapeutic diet plans',
      'Pregnancy and lactation nutrition',
      'Diabetes meal planning',
      'Weight management programmes',
      'Child and paediatric nutrition',
      'PCOD/PCOS dietary counselling',
    ],
    faqs: [
      {
        question: 'Do I need a doctor\'s referral to see the nutritionist?',
        answer:
          'No, you can directly book a consultation with Dr. Asma Tabassum. However, if you have an existing medical condition, bringing recent blood reports and any current medications list will help us create a more effective nutrition plan for you.',
      },
      {
        question: 'How many sessions are typically needed?',
        answer:
          'The initial consultation involves a thorough assessment and creation of your personalised diet plan. Follow-up sessions are usually scheduled every 2–4 weeks to monitor progress and adjust the plan. Most patients see meaningful results within 8–12 weeks of consistent adherence.',
      },
      {
        question: 'Do you provide diet plans for specific medical conditions?',
        answer:
          'Yes, we specialise in therapeutic nutrition for conditions including diabetes, PCOD, thyroid disorders, hypertension, pregnancy-related nutritional needs, post-surgical recovery, and childhood nutritional deficiencies. Each plan is customised to your medical condition, medications, and dietary preferences.',
      },
    ],
  },
  'general-surgery': {
    description: [
      'The general surgery department at Sireesha Nursing Home is led by Dr. A Nagendra Prasad, a DNB-certified surgeon with over 15 years of experience in performing a wide range of surgical procedures. Our department handles both elective and emergency surgical cases with a focus on patient safety, surgical precision, and optimal recovery outcomes. We offer both conventional open surgery and minimally invasive laparoscopic techniques depending on the clinical indication.',
      'Our surgical services include hernia repair (inguinal, umbilical, and incisional hernias using open and laparoscopic mesh techniques), appendectomy, cholecystectomy (gallbladder removal), minor surgical procedures such as abscess drainage, lipoma excision, sebaceous cyst removal, and wound care management including chronic wound debridement and surgical wound repair.',
      'Pre-operative assessment at our facility includes thorough clinical evaluation, necessary blood investigations, anaesthetic fitness evaluation, and detailed informed consent. Our operation theatre is equipped with modern surgical instruments, anaesthesia systems, and patient monitoring equipment. Post-operative care includes pain management, wound care, early mobilisation guidance, and scheduled follow-up visits to ensure complete recovery.',
    ],
    highlights: [
      'Hernia repair (open and laparoscopic)',
      'Appendectomy',
      'Cholecystectomy (gallbladder surgery)',
      'Minor surgical procedures',
      'Wound care and management',
      'Pre and post-operative care',
    ],
    faqs: [
      {
        question: 'How do I prepare for surgery?',
        answer:
          'Your surgeon will provide specific pre-operative instructions which typically include fasting for 6–8 hours before surgery, stopping certain medications (like blood thinners) as directed, completing pre-operative blood tests, and arranging for someone to drive you home after the procedure.',
      },
      {
        question: 'How long is the hospital stay after surgery?',
        answer:
          'Hospital stay varies by procedure. Minor surgeries are often day-care procedures. Laparoscopic surgeries typically require 1–2 days, while open surgeries may require 3–5 days. Dr. Nagendra Prasad will discuss the expected hospital stay during your pre-operative consultation.',
      },
      {
        question: 'What post-operative care do you provide?',
        answer:
          'Our post-operative care includes pain management, wound dressing and care instructions, dietary guidance during recovery, activity and lifting restrictions, and scheduled follow-up appointments. We provide a detailed discharge summary with all care instructions and emergency contact numbers.',
      },
    ],
  },
};

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: `${service.name} | ${CLINIC_INFO.name}`,
    description: `${service.shortDesc}. Expert ${service.name.toLowerCase()} services at Sireesha Nursing Home, Hyderabad.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const details = SERVICE_DETAILS[service.slug];
  const Icon = iconMap[service.iconName] || Stethoscope;
  const serviceDoctors = service.doctors
    .map((docId) => DOCTORS.find((d) => d.id === docId))
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-700 to-teal-600 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="mb-6 inline-flex items-center gap-1 text-sm text-teal-200 transition-colors hover:text-white"
          >
            ← Back to Services
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {service.name}
              </h1>
              <p className="mt-1 text-lg text-teal-100">{service.shortDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Description */}
            <section className="mb-12">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                About This Service
              </h2>
              <div className="space-y-4">
                {details?.description.map((para, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-gray-600"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </section>

            {/* Key Highlights */}
            {details?.highlights && (
              <section className="mb-12">
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                  What We Offer
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {details.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-600" />
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQs */}
            {details?.faqs && (
              <section className="mb-12">
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {details.faqs.map((faq, i) => (
                    <details
                      key={i}
                      className="group rounded-xl border border-gray-100 bg-white shadow-sm"
                    >
                      <summary className="flex cursor-pointer items-center justify-between p-5 text-base font-medium text-gray-900 transition-colors hover:text-teal-700">
                        {faq.question}
                        <ArrowRight className="h-4 w-4 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-90" />
                      </summary>
                      <div className="border-t border-gray-50 px-5 pb-5 pt-3">
                        <p className="text-sm leading-relaxed text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Specialists */}
            <section className="mb-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Our Specialists
              </h3>
              <div className="space-y-4">
                {serviceDoctors.map((doctor) =>
                  doctor ? (
                    <Link
                      key={doctor.id}
                      href={`/doctors/${doctor.slug}`}
                      className="group block rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:border-teal-200 hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-full bg-teal-50">
                          <Image
                            src={doctor.photoUrl}
                            alt={doctor.fullName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 group-hover:text-teal-700">
                            {doctor.fullName}
                          </p>
                          <p className="text-sm text-gray-500">
                            {doctor.qualification}
                          </p>
                          <p className="text-sm text-teal-600">
                            {doctor.specialization}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ) : null
                )}
              </div>
            </section>

            {/* CTA Card */}
            <div className="rounded-xl bg-gradient-to-br from-teal-600 to-teal-700 p-6 text-white">
              <h3 className="text-lg font-semibold">Book a Consultation</h3>
              <p className="mt-2 text-sm text-teal-100">
                Have questions about {service.name.toLowerCase()}? Schedule a
                consultation with our specialists today.
              </p>
              <div className="mt-5 space-y-3">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-50"
                >
                  Book Appointment
                </Link>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Emergency Banner */}
            <div className="mt-6 rounded-xl border border-red-100 bg-red-50 p-4 text-center">
              <p className="text-sm font-medium text-red-800">
                24/7 Emergency Services
              </p>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="mt-1 block text-lg font-bold text-red-700"
              >
                {CLINIC_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
