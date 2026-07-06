import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const SALT_ROUNDS = 12;

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

const DOCTOR_DATA = [
  {
    slug: 'dr-ganga-sireesha',
    email: 'dr.sireesha@snh.com',
    phone: '+91 9133577773',
    firstName: 'Ganga',
    lastName: 'Sireesha',
    qualification: 'MBBS, DGO (OSM)',
    specialization: 'Gynecologist & Obstetrician',
    experience: '20+ years',
    bio: 'Dr. Ganga Sireesha is the founder and lead gynecologist at Sireesha Nursing Home. With over 20 years of experience in obstetrics and gynecology, she is dedicated to providing comprehensive women\'s healthcare services including pregnancy management, infertility treatment, laparoscopic surgery, and PCOD/PCOS management. She is registered with the Andhra Pradesh Medical Council (#48590) since 2002.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-ganga-sireesha.jpg',
    displayOrder: 1,
    services: ['gynecology', 'obstetrics', 'infertility-treatment', 'laparoscopic-surgery'],
  },
  {
    slug: 'dr-ganga-kiran',
    email: 'dr.kiran@snh.com',
    phone: '+91 9111111111',
    firstName: 'Ganga',
    lastName: 'Kiran',
    qualification: 'M.D (Physician)',
    specialization: 'General Physician',
    experience: '15+ years',
    bio: 'Dr. Ganga Kiran is an experienced general physician specializing in internal medicine and preventive care. With over 15 years of clinical experience, he provides comprehensive medical consultations, health checkups, and management of chronic conditions including diabetes, hypertension, and respiratory disorders.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-ganga-kiran.jpg',
    displayOrder: 2,
    services: ['diabetology'],
  },
  {
    slug: 'dr-mr-surabhi',
    email: 'dr.surabhi@snh.com',
    phone: '+91 9222222222',
    firstName: 'M.R',
    lastName: 'Surabhi',
    qualification: 'MBBS, D.I.H',
    specialization: 'Industrial Health & Occupational Medicine',
    experience: '12+ years',
    bio: 'Dr. M.R Surabhi specializes in industrial health and occupational medicine with a Diploma in Industrial Health. He brings over 12 years of experience in preventive medicine, workplace health assessments, and occupational health management.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-mr-surabhi.jpg',
    displayOrder: 3,
    services: [],
  },
  {
    slug: 'dr-pradeep-kumar',
    email: 'dr.pradeep@snh.com',
    phone: '+91 9333333333',
    firstName: 'Pradeep',
    lastName: 'Kumar',
    qualification: 'MBBS, MD (OSM)',
    specialization: 'Occupational & Social Medicine',
    experience: '10+ years',
    bio: 'Dr. Pradeep Kumar holds an MD in Occupational and Social Medicine. With over 10 years of experience, he specializes in community health, preventive medicine, and the management of lifestyle diseases.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-pradeep-kumar.jpg',
    displayOrder: 4,
    services: [],
  },
  {
    slug: 'dr-mrudula-krishna',
    email: 'dr.mrudula@snh.com',
    phone: '+91 9444444444',
    firstName: 'Mrudula',
    lastName: 'Krishna',
    qualification: 'MBBS, DNS, PGPN (USA)',
    specialization: 'Neonatologist & Pediatric Nutritionist',
    experience: '12+ years',
    bio: 'Dr. Mrudula Krishna is a highly qualified neonatologist with a Postgraduate Program in Neonatal Nutrition from the USA. With over 12 years of experience, she specializes in newborn care, pediatric nutrition, and neonatal intensive care management.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-mrudula-krishna.jpg',
    displayOrder: 5,
    services: ['obstetrics'],
  },
  {
    slug: 'dr-nagendra-prasad',
    email: 'dr.prasad@snh.com',
    phone: '+91 9555555555',
    firstName: 'A. Nagendra',
    lastName: 'Prasad',
    qualification: 'MBBS, DNB',
    specialization: 'General Surgeon',
    experience: '15+ years',
    bio: 'Dr. A Nagendra Prasad is a skilled general surgeon with DNB certification. With over 15 years of surgical experience, he performs a wide range of general and laparoscopic surgeries, including hernia repair, appendectomy, and gallbladder surgery.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-nagendra-prasad.jpg',
    displayOrder: 6,
    services: ['laparoscopic-surgery', 'general-surgery'],
  },
  {
    slug: 'dr-pr-swetha',
    email: 'dr.swetha@snh.com',
    phone: '+91 9666666666',
    firstName: 'P.R',
    lastName: 'Swetha',
    qualification: 'MD Radiology',
    specialization: 'Radiologist',
    experience: '10+ years',
    bio: 'Dr. PR Swetha is an experienced radiologist with an MD in Radiology. She provides comprehensive diagnostic imaging services including ultrasound, X-ray interpretation, and advanced imaging consultations with over 10 years of experience.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-pr-swetha.jpg',
    displayOrder: 7,
    services: ['radiology-diagnostics'],
  },
  {
    slug: 'dr-asma-tabassum',
    email: 'dr.asma@snh.com',
    phone: '+91 9777777777',
    firstName: 'Asma',
    lastName: 'Tabassum',
    qualification: 'MSc, Nutrition, PGDC',
    specialization: 'Clinical Nutritionist & Dietitian',
    experience: '8+ years',
    bio: 'Dr. Asma Tabassum is a certified clinical nutritionist and dietitian with an MSc in Nutrition and PGDC. With over 8 years of experience, she provides personalized diet plans for weight management, diabetes nutrition, pregnancy nutrition, and therapeutic diets for various health conditions.',
    languages: ['English', 'Hindi', 'Telugu', 'Urdu'],
    photoUrl: '/images/doctors/dr-asma-tabassum.jpg',
    displayOrder: 8,
    services: ['nutrition-dietetics'],
  },
];

const SERVICE_DATA = [
  {
    slug: 'gynecology',
    name: 'Gynecology',
    shortDesc: 'Comprehensive women\'s reproductive health services',
    description: 'At Sireesha Nursing Home, our gynecology department provides comprehensive women\'s reproductive health services led by Dr. Ganga Sireesha, who brings over 20 years of clinical expertise. We offer thorough evaluation and management of menstrual disorders including irregular periods, heavy menstrual bleeding (menorrhagia), painful periods (dysmenorrhea), and premenstrual syndrome. Our approach combines advanced diagnostic methods with personalised treatment plans to address each patient\'s unique needs.',
    iconName: 'Heart',
    displayOrder: 1,
  },
  {
    slug: 'obstetrics',
    name: 'Obstetrics',
    shortDesc: 'Expert pregnancy care, delivery, and postnatal support',
    description: 'Our obstetrics department provides complete pregnancy care from conception through delivery and beyond. Led by Dr. Ganga Sireesha with support from neonatologist Dr. Mrudula Krishna, our team ensures the highest standard of maternal and newborn care. We offer comprehensive antenatal care including regular check-ups, growth monitoring, nutritional guidance, and screening for gestational diabetes and preeclampsia.',
    iconName: 'Baby',
    displayOrder: 2,
  },
  {
    slug: 'infertility-treatment',
    name: 'Infertility Treatment',
    shortDesc: 'Advanced fertility consultations and treatment plans',
    description: 'Sireesha Nursing Home offers compassionate and evidence-based infertility treatment services for couples struggling to conceive. Dr. Ganga Sireesha, with over 20 years of experience in reproductive medicine, provides thorough fertility assessments including hormonal profiling (FSH, LH, AMH, thyroid function), semen analysis, tubal patency testing, and ovulation tracking through serial ultrasound monitoring.',
    iconName: 'Sparkles',
    displayOrder: 3,
  },
  {
    slug: 'diabetology',
    name: 'Diabetology',
    shortDesc: 'Complete diabetes screening, management, and care',
    description: 'Our diabetology services provide comprehensive diabetes care under the expertise of Dr. Ganga Kiran, an experienced general physician with over 15 years in internal medicine. We manage all forms of diabetes including Type 1, Type 2, gestational diabetes, and pre-diabetic conditions. Our approach focuses on early detection through regular screening, accurate diagnosis, and individualised management plans that address each patient\'s lifestyle, diet, and medical needs.',
    iconName: 'Activity',
    displayOrder: 4,
  },
  {
    slug: 'laparoscopic-surgery',
    name: 'Laparoscopic Surgery',
    shortDesc: 'Minimally invasive surgical procedures with faster recovery',
    description: 'Sireesha Nursing Home offers advanced laparoscopic (keyhole) surgery services for both gynecological and general surgical conditions. Our surgical team, comprising Dr. Ganga Sireesha (gynecological laparoscopy) and Dr. A Nagendra Prasad (general laparoscopic surgery), brings combined surgical expertise of over 35 years. Laparoscopic surgery uses small incisions and a camera to perform procedures with greater precision and significantly less tissue trauma than traditional open surgery.',
    iconName: 'Scissors',
    displayOrder: 5,
  },
  {
    slug: 'radiology-diagnostics',
    name: 'Radiology & Diagnostics',
    shortDesc: 'Advanced diagnostic imaging and laboratory services',
    description: 'Our radiology and diagnostic imaging department, led by Dr. PR Swetha (MD Radiology), provides accurate and timely diagnostic services that support clinical decision-making across all departments. With over 10 years of experience in diagnostic radiology, Dr. Swetha ensures that every scan is interpreted with precision and clinical relevance, helping our doctors provide the most appropriate treatment for each patient.',
    iconName: 'ScanLine',
    displayOrder: 6,
  },
  {
    slug: 'nutrition-dietetics',
    name: 'Nutrition & Dietetics',
    shortDesc: 'Personalized diet counseling and nutritional therapy',
    description: 'Our nutrition and dietetics department is led by Dr. Asma Tabassum, a qualified clinical nutritionist and dietitian with an MSc in Nutrition and PGDC certification. With over 8 years of clinical experience, she provides evidence-based nutritional counselling and personalised diet plans for a wide range of health conditions. Every diet plan is tailored to the individual\'s medical needs, cultural food preferences, lifestyle, and health goals.',
    iconName: 'Apple',
    displayOrder: 7,
  },
  {
    slug: 'general-surgery',
    name: 'General Surgery',
    shortDesc: 'Expert surgical procedures with advanced care',
    description: 'The general surgery department at Sireesha Nursing Home is led by Dr. A Nagendra Prasad, a DNB-certified surgeon with over 15 years of experience in performing a wide range of surgical procedures. Our department handles both elective and emergency surgical cases with a focus on patient safety, surgical precision, and optimal recovery outcomes. We offer both conventional open surgery and minimally invasive laparoscopic techniques depending on the clinical indication.',
    iconName: 'Stethoscope',
    displayOrder: 8,
  },
];

const PATIENT_NAMES = [
  { first: 'Aarav', last: 'Sharma', gender: 'MALE', blood: 'A+' },
  { first: 'Aditi', last: 'Rao', gender: 'FEMALE', blood: 'O+' },
  { first: 'Arjun', last: 'Reddy', gender: 'MALE', blood: 'B+' },
  { first: 'Ananya', last: 'Varma', gender: 'FEMALE', blood: 'AB+' },
  { first: 'Dev', last: 'Patel', gender: 'MALE', blood: 'O-' },
  { first: 'Ira', last: 'Gupta', gender: 'FEMALE', blood: 'A-' },
  { first: 'Kabir', last: 'Mehta', gender: 'MALE', blood: 'B-' },
  { first: 'Kavya', last: 'Nair', gender: 'FEMALE', blood: 'O+' },
  { first: 'Krishna', last: 'Kumar', gender: 'MALE', blood: 'A+' },
  { first: 'Mira', last: 'Sen', gender: 'FEMALE', blood: 'B+' },
  { first: 'Pranav', last: 'Joshi', gender: 'MALE', blood: 'O+' },
  { first: 'Priya', last: 'Bose', gender: 'FEMALE', blood: 'A+' },
  { first: 'Rohan', last: 'Choudhury', gender: 'MALE', blood: 'AB-' },
  { first: 'Riya', last: 'Kapoor', gender: 'FEMALE', blood: 'O+' },
  { first: 'Sai', last: 'Kiran', gender: 'MALE', blood: 'B+' },
  { first: 'Sanjana', last: 'Rajan', gender: 'FEMALE', blood: 'A-' },
  { first: 'Siddharth', last: 'Singh', gender: 'MALE', blood: 'O+' },
  { first: 'Sneha', last: 'Pillai', gender: 'FEMALE', blood: 'O-' },
  { first: 'Vihaan', last: 'Mishra', gender: 'MALE', blood: 'A+' },
  { first: 'Zara', last: 'Khan', gender: 'FEMALE', blood: 'B+' },
] as const;

async function main() {
  console.log('Clearing database tables...');
  await prisma.auditLog.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.doctorSchedule.deleteMany();
  await prisma.scheduleOverride.deleteMany();
  await prisma.doctorService.deleteMany();
  await prisma.serviceFaq.deleteMany();
  await prisma.service.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.staff.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.user.deleteMany();
  await prisma.contactSubmission.deleteMany();
  await prisma.faq.deleteMany();
  await prisma.blogPost.deleteMany();

  console.log('Seeding administrative users...');
  
  // Admin User
  const adminPasswordHash = await hashPassword('Admin@1234');
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@snh.com',
      phone: '+91 9999999999',
      passwordHash: adminPasswordHash,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
      staff: {
        create: {
          department: 'Administration',
          position: 'Lead System Administrator',
        },
      },
    },
  });
  console.log(`Created admin user: ${adminUser.email}`);

  // Receptionist User
  const receptionPasswordHash = await hashPassword('Reception@1234');
  const receptionUser = await prisma.user.create({
    data: {
      email: 'reception@snh.com',
      phone: '+91 9888888888',
      passwordHash: receptionPasswordHash,
      firstName: 'Lakshmi',
      lastName: 'Prasad',
      role: 'RECEPTION',
      staff: {
        create: {
          department: 'Reception Desk',
          position: 'Front Desk Lead',
        },
      },
    },
  });
  console.log(`Created reception user: ${receptionUser.email}`);

  console.log('Seeding clinic services...');
  const servicesMap: Record<string, string> = {};
  for (const s of SERVICE_DATA) {
    const service = await prisma.service.create({
      data: {
        slug: s.slug,
        name: s.name,
        shortDesc: s.shortDesc,
        description: s.description,
        iconName: s.iconName,
        displayOrder: s.displayOrder,
      },
    });
    servicesMap[s.slug] = service.id;
  }
  console.log('Seeding doctors and schedules...');
  const doctorsMap: Record<string, string> = {};
  const doctorPasswordHash = await hashPassword('Doctor@1234');
  const daysOfWeek = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'] as const;

  for (const d of DOCTOR_DATA) {
    const user = await prisma.user.create({
      data: {
        email: d.email,
        phone: d.phone,
        passwordHash: doctorPasswordHash,
        firstName: d.firstName,
        lastName: d.lastName,
        role: 'DOCTOR',
        doctor: {
          create: {
            slug: d.slug,
            qualification: d.qualification,
            specialization: d.specialization,
            experience: d.experience,
            bio: d.bio,
            languages: d.languages,
            photoUrl: d.photoUrl,
            displayOrder: d.displayOrder,
            consultationFee: 500,
          },
        },
      },
      include: { doctor: true },
    });

    if (user.doctor) {
      doctorsMap[d.slug] = user.doctor.id;

      // Link doctor to services
      for (const sSlug of d.services) {
        const sId = servicesMap[sSlug];
        if (sId) {
          await prisma.doctorService.create({
            data: {
              doctorId: user.doctor.id,
              serviceId: sId,
            },
          });
        }
      }

      // Add schedules (Monday to Saturday, 10:00 to 17:00, 30 min duration)
      for (const day of daysOfWeek) {
        await prisma.doctorSchedule.create({
          data: {
            doctorId: user.doctor.id,
            dayOfWeek: day,
            startTime: '10:00',
            endTime: '17:00',
            slotDuration: 30,
          },
        });
      }
    }
    console.log(`Created doctor user: ${user.email} (${d.slug})`);
  }

  console.log('Seeding patients...');
  const patientsList: { id: string; userId: string; firstName: string; lastName: string }[] = [];
  const patientPasswordHash = await hashPassword('Demo@1234');

  // Primary testing patient
  const testUser = await prisma.user.create({
    data: {
      email: 'patient@demo.com',
      phone: '+91 9133500000',
      passwordHash: patientPasswordHash,
      firstName: 'Satvik',
      lastName: 'Shashank',
      role: 'PATIENT',
      patient: {
        create: {
          dateOfBirth: new Date('1998-05-15'),
          gender: 'MALE',
          bloodGroup: 'O+',
          address: 'Flat 402, PJR Enclave, Chanda Nagar',
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500050',
        },
      },
    },
    include: { patient: true },
  });
  if (testUser.patient) {
    patientsList.push({
      id: testUser.patient.id,
      userId: testUser.id,
      firstName: testUser.firstName,
      lastName: testUser.lastName,
    });
  }

  // 20 dummy patients
  for (let i = 0; i < PATIENT_NAMES.length; i++) {
    const pName = PATIENT_NAMES[i];
    const emailNum = i + 1;
    const phoneNum = 9000000000 + emailNum;

    const user = await prisma.user.create({
      data: {
        email: `patient${emailNum}@demo.com`,
        phone: `+91 ${phoneNum}`,
        passwordHash: patientPasswordHash,
        firstName: pName.first,
        lastName: pName.last,
        role: 'PATIENT',
        patient: {
          create: {
            dateOfBirth: new Date(`198${i % 10}-0${(i % 9) + 1}-15`),
            gender: pName.gender as 'MALE' | 'FEMALE' | 'OTHER',
            bloodGroup: pName.blood,
            address: `H.No 12-${i + 1}/A, ICRISAT Colony, Chanda Nagar`,
            city: 'Hyderabad',
            state: 'Telangana',
            pincode: '500050',
          },
        },
      },
      include: { patient: true },
    });

    if (user.patient) {
      patientsList.push({
        id: user.patient.id,
        userId: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
      });
    }
  }
  console.log(`Created ${patientsList.length} patient profiles.`);

  console.log('Seeding appointments...');
  const statuses = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'] as const;
  const docIds = Object.values(doctorsMap);
  const timeSlots = ['10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];

  let apptCount = 0;
  // Seed past appointments (completed, cancelled, no-show)
  for (let dOffset = -30; dOffset < 0; dOffset++) {
    const apptDate = new Date();
    apptDate.setDate(apptDate.getDate() + dOffset);

    // Skip Sundays
    if (apptDate.getDay() === 0) continue;

    // Create 1-2 appointments per day
    const numAppts = Math.floor(Math.random() * 2) + 1;
    for (let a = 0; a < numAppts; a++) {
      const patient = patientsList[Math.floor(Math.random() * patientsList.length)];
      const doctorId = docIds[Math.floor(Math.random() * docIds.length)];
      const slotIndex = Math.floor(Math.random() * timeSlots.length);
      const startTime = timeSlots[slotIndex];
      const [startH, startM] = startTime.split(':').map(Number);
      
      const endTimeH = startM === 30 ? startH + 1 : startH;
      const endTimeM = startM === 30 ? 0 : 30;
      const endTime = `${endTimeH.toString().padStart(2, '0')}:${endTimeM.toString().padStart(2, '0')}`;

      // Pick status (predominantly completed for past appointments)
      const rand = Math.random();
      const status = rand < 0.8 ? 'COMPLETED' : rand < 0.9 ? 'CANCELLED' : 'NO_SHOW';

      try {
        await prisma.appointment.create({
          data: {
            patientId: patient.id,
            doctorId: doctorId,
            date: apptDate,
            startTime,
            endTime,
            status,
            type: Math.random() > 0.3 ? 'consultation' : 'follow-up',
            notes: 'Follow-up regarding diagnostic results and clinical observations.',
            cancelReason: status === 'CANCELLED' ? 'Patient cancelled due to scheduling conflict' : undefined,
          },
        });
        apptCount++;
      } catch {
        // Skip duplicates safely
      }
    }
  }

  // Seed future/today appointments (pending, confirmed)
  for (let dOffset = 0; dOffset <= 14; dOffset++) {
    const apptDate = new Date();
    apptDate.setDate(apptDate.getDate() + dOffset);

    if (apptDate.getDay() === 0) continue;

    const numAppts = Math.floor(Math.random() * 2) + 1;
    for (let a = 0; a < numAppts; a++) {
      const patient = patientsList[Math.floor(Math.random() * patientsList.length)];
      const doctorId = docIds[Math.floor(Math.random() * docIds.length)];
      const slotIndex = Math.floor(Math.random() * timeSlots.length);
      const startTime = timeSlots[slotIndex];
      const [startH, startM] = startTime.split(':').map(Number);
      
      const endTimeH = startM === 30 ? startH + 1 : startH;
      const endTimeM = startM === 30 ? 0 : 30;
      const endTime = `${endTimeH.toString().padStart(2, '0')}:${endTimeM.toString().padStart(2, '0')}`;

      // Pick status (pending or confirmed)
      const status = Math.random() > 0.5 ? 'CONFIRMED' : 'PENDING';

      try {
        await prisma.appointment.create({
          data: {
            patientId: patient.id,
            doctorId: doctorId,
            date: apptDate,
            startTime,
            endTime,
            status,
            type: 'consultation',
            notes: 'Regular general wellness checkup and specialty advice.',
          },
        });
        apptCount++;
      } catch {
        // Skip duplicates safely
      }
    }
  }
  console.log(`Seeded ${apptCount} appointments.`);

  console.log('Seeding conversation and messaging logs...');
  // Chat between Lakshmi (Reception) and Satvik (Patient)
  const satvik = patientsList[0];
  const conversation = await prisma.conversation.create({
    data: {
      participantIds: [satvik.userId, receptionUser.id],
      title: 'Lakshmi Prasad & Satvik Shashank',
      lastMessageAt: new Date(),
    },
  });

  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      senderId: satvik.userId,
      content: 'I would like to reschedule my upcoming appointment with Dr. Ganga Sireesha.',
      createdAt: new Date(Date.now() - 3600000),
    },
  });

  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      senderId: receptionUser.id,
      content: 'Hello Satvik, tomorrow at 6 PM is available. Would you like me to book that for you?',
      isRead: true,
      readAt: new Date(),
      createdAt: new Date(Date.now() - 1800000),
    },
  });

  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      senderId: satvik.userId,
      content: 'Yes, please confirm that slot. Thank you!',
      createdAt: new Date(Date.now() - 900000),
    },
  });

  console.log('Seeding health blog articles...');
  const blogPosts = [
    {
      slug: 'understanding-pcod-pcos',
      title: 'Understanding PCOD/PCOS: Symptoms, Causes & Treatment',
      excerpt: 'Polycystic Ovarian Syndrome affects millions of women worldwide. Learn about the early warning signs, clinical causes, and how structured lifestyle and medical management can help.',
      content: 'Polycystic Ovarian Disease (PCOD) and Polycystic Ovarian Syndrome (PCOS) are highly prevalent hormonal disorders affecting reproductive-aged women, particularly in urban India. While PCOD is a condition where ovaries produce immature or partially mature eggs due to hormonal imbalance (often leading to cyst-like formations), PCOS is a metabolic disorder that involves broader endocrine dysfunction. Understanding the distinction is the first step toward effective clinical management.\n\nCommon clinical signs include irregular menstrual cycles, heavy bleeding, delayed periods, or even complete absence of periods (amenorrhea). The hormonal imbalance typically features elevated levels of male hormones (androgens), which manifests physically as excess facial and body hair growth (hirsutism), severe adult acne, and male-pattern hair thinning. Metabolic indicators include rapid weight gain (especially abdominal obesity) and difficulty losing weight, driven largely by underlying insulin resistance.\n\nMedical management at Sireesha Nursing Home involves a dual approach focusing on metabolic stabilization and ovulation restoration. For women experiencing menstrual irregularities, cyclic hormone therapy or oral contraceptive pills are often prescribed to regulate cycles and protect the uterine lining. When infertility is a concern, ovulation induction medications such as Clomiphene or Letrozole are carefully administered under ultrasound guidance to encourage mature follicle development.\n\nLifestyle modification remains the absolute cornerstone of long-term PCOD/PCOS therapy. A structured diet emphasizing low-glycemic-index whole foods, healthy fats, and lean proteins helps stabilize blood sugar and mitigate insulin resistance. Coupled with at least 150 minutes of moderate-intensity physical activity weekly, even a modest 5-10% reduction in body weight has been clinically proven to restore natural ovulation cycles, improve fertility potential, and lower cardiovascular risk factors.',
      authorName: 'Dr. Ganga Sireesha',
      authorRole: 'Founder & Lead Specialist',
      category: 'Women\'s Health',
      tags: ['PCOD', 'PCOS', 'Womens Health', 'Fertility', 'Gynecology'],
    },
    {
      slug: 'essential-nutrition-pregnancy',
      title: 'Essential Nutrition During Pregnancy: A Complete Guide',
      excerpt: 'Healthy maternal nutrition is vital for fetal growth. Discover the key micro-nutrients, daily food planning advice, and what foods to avoid during pregnancy.',
      content: 'Antenatal nutrition is one of the most critical factors determining maternal well-being and neonatal developmental outcomes. During pregnancy, a woman\'s body undergoes massive physiological changes that significantly raise micro-nutrient and macro-nutrient demands. A structured, trimester-wise nutrition plan is essential to support maternal health, placental function, and fetal organ development.\n\nKey micro-nutrients required include Folic Acid (essential in the first trimester to prevent neural tube defects like spina bifida), Iron (critical in the second and third trimesters to support red blood cell expansion and prevent gestational anemia), and Calcium (vital for fetal bone mineralization and preventing maternal bone density loss). Regular supplementation of these, combined with Vitamin D3 and Docosahexaenoic Acid (DHA) for fetal brain development, forms the baseline of clinical obstetric care.\n\nMacro-nutrient distribution should focus on high-quality proteins (lean poultry, dairy, pulses, paneer) to support maternal tissue growth and placental expansion. Complex carbohydrates such as oats, brown rice, and whole grains provide sustained energy release and essential dietary fiber, which mitigates gestational constipation. Healthy fats, particularly Omega-3 fatty acids from walnuts, flaxseeds, or fish oil, are crucial for fetal neural and visual development.\n\nPregnant women must maintain strict food safety hygiene. Avoid raw or undercooked meats, unpasteurized dairy (which carry risk of Listeriosis), and excessive caffeine intake, which is linked to low birth weight. Staying hydrated with clean, filtered water, tender coconut water, and home-cooked soups helps maintain amniotic fluid volume and supports circulatory changes. Dr. Asma Tabassum designs individual meal charts tailored to clinical blood profiles.',
      authorName: 'Dr. Asma Tabassum',
      authorRole: 'Clinical Nutritionist & Dietitian',
      category: 'Nutrition',
      tags: ['Pregnancy', 'Nutrition', 'Maternity Care', 'Dietetics', 'Obstetrics'],
    },
  ];

  for (const post of blogPosts) {
    await prisma.blogPost.create({
      data: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        authorName: post.authorName,
        authorRole: post.authorRole,
        category: post.category,
        tags: post.tags,
        isPublished: true,
        publishedAt: new Date(),
      },
    });
  }
  console.log('Seeded blog posts.');

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during database seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
