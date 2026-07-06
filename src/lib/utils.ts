import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'PENDING':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'CONFIRMED':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'COMPLETED':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'CANCELLED':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'NO_SHOW':
      return 'bg-gray-50 text-gray-700 border-gray-200';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-200';
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'PENDING': return 'Pending';
    case 'CONFIRMED': return 'Confirmed';
    case 'COMPLETED': return 'Completed';
    case 'CANCELLED': return 'Cancelled';
    case 'NO_SHOW': return 'No Show';
    default: return status;
  }
}

export function generateTimeSlots(
  startTime: string,
  endTime: string,
  durationMinutes: number
): string[] {
  const slots: string[] = [];
  const [startHour, startMin] = startTime.split(':').map(Number);
  const [endHour, endMin] = endTime.split(':').map(Number);

  let currentMinutes = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;

  while (currentMinutes + durationMinutes <= endMinutes) {
    const hours = Math.floor(currentMinutes / 60);
    const mins = currentMinutes % 60;
    slots.push(
      `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`
    );
    currentMinutes += durationMinutes;
  }

  return slots;
}

export function getDayOfWeek(date: Date): string {
  const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  return days[date.getDay()];
}

export const CLINIC_INFO = {
  name: 'Sireesha Nursing Home',
  tagline: 'Compassionate Care, Trusted Expertise',
  phone: '+91 9133577773',
  phoneDisplay: '91335 77773',
  email: 'support@sireeshanursinghome.com',
  address: '2-108/P-271, PJR Enclave Road, PJR Colony, ICRISAT Colony',
  area: 'Chanda Nagar',
  city: 'Hyderabad',
  state: 'Telangana',
  pincode: '500050',
  fullAddress:
    '2-108/P-271, PJR Enclave Road, PJR Colony, ICRISAT Colony, Chanda Nagar, Hyderabad, Telangana 500050',
  mapUrl:
    'https://www.google.com/maps/search/Sireesha+Nursing+Home+Chanda+Nagar+Hyderabad',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.2974246835263!2d78.3377773!3d17.493202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb933ccaaa5555%3A0xe54ef92bb66a8775!2sSireesha+Nursing+Home!5e0!3m2!1sen!2sin!4v1713000000000!5m2!1sen!2sin',
  emergencyAvailable: true,
  foundedYear: 2002,
  yearsOfExperience: '20+',
} as const;

export const DOCTORS = [
  {
    id: 'dr-ganga-sireesha',
    slug: 'dr-ganga-sireesha',
    firstName: 'Ganga',
    lastName: 'Sireesha',
    fullName: 'Dr. Ganga Sireesha',
    qualification: 'MBBS, DGO (OSM)',
    specialization: 'Gynecologist & Obstetrician',
    experience: '20+ years',
    bio: 'Dr. Ganga Sireesha is the founder and lead gynecologist at Sireesha Nursing Home. With over 20 years of experience in obstetrics and gynecology, she is dedicated to providing comprehensive women\'s healthcare services including pregnancy management, infertility treatment, laparoscopic surgery, and PCOD/PCOS management. She is registered with the Andhra Pradesh Medical Council (#48590) since 2002.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-ganga-sireesha.jpg',
    expertise: ['Obstetrics', 'Infertility Treatment', 'Pregnancy Management', 'Gynecological Surgeries', 'Laparoscopy', 'PCOD/PCOS Treatment'],
    displayOrder: 1,
  },
  {
    id: 'dr-ganga-kiran',
    slug: 'dr-ganga-kiran',
    firstName: 'Ganga',
    lastName: 'Kiran',
    fullName: 'Dr. Ganga Kiran',
    qualification: 'M.D (Physician)',
    specialization: 'General Physician',
    experience: '15+ years',
    bio: 'Dr. Ganga Kiran is an experienced general physician specializing in internal medicine and preventive care. With over 15 years of clinical experience, he provides comprehensive medical consultations, health checkups, and management of chronic conditions including diabetes, hypertension, and respiratory disorders.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-ganga-kiran.jpg',
    expertise: ['Internal Medicine', 'Preventive Health', 'Diabetes Management', 'Hypertension', 'Respiratory Care', 'Health Checkups'],
    displayOrder: 2,
  },
  {
    id: 'dr-mr-surabhi',
    slug: 'dr-mr-surabhi',
    firstName: 'M.R',
    lastName: 'Surabhi',
    fullName: 'Dr. M.R Surabhi',
    qualification: 'MBBS, D.I.H',
    specialization: 'Industrial Health & Occupational Medicine',
    experience: '12+ years',
    bio: 'Dr. M.R Surabhi specializes in industrial health and occupational medicine with a Diploma in Industrial Health. He brings over 12 years of experience in preventive medicine, workplace health assessments, and occupational health management.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-mr-surabhi.jpg',
    expertise: ['Occupational Medicine', 'Industrial Health', 'Preventive Medicine', 'Health Assessments', 'Workplace Safety'],
    displayOrder: 3,
  },
  {
    id: 'dr-pradeep-kumar',
    slug: 'dr-pradeep-kumar',
    firstName: 'Pradeep',
    lastName: 'Kumar',
    fullName: 'Dr. Pradeep Kumar',
    qualification: 'MBBS, MD (OSM)',
    specialization: 'Occupational & Social Medicine',
    experience: '10+ years',
    bio: 'Dr. Pradeep Kumar holds an MD in Occupational and Social Medicine. With over 10 years of experience, he specializes in community health, preventive medicine, and the management of lifestyle diseases.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-pradeep-kumar.jpg',
    expertise: ['Community Health', 'Preventive Medicine', 'Lifestyle Disease Management', 'Social Medicine', 'Health Education'],
    displayOrder: 4,
  },
  {
    id: 'dr-mrudula-krishna',
    slug: 'dr-mrudula-krishna',
    firstName: 'Mrudula',
    lastName: 'Krishna',
    fullName: 'Dr. Mrudula Krishna',
    qualification: 'MBBS, DNS, PGPN (USA)',
    specialization: 'Neonatologist & Pediatric Nutritionist',
    experience: '12+ years',
    bio: 'Dr. Mrudula Krishna is a highly qualified neonatologist with a Postgraduate Program in Neonatal Nutrition from the USA. With over 12 years of experience, she specializes in newborn care, pediatric nutrition, and neonatal intensive care management.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-mrudula-krishna.jpg',
    expertise: ['Neonatal Care', 'Pediatric Nutrition', 'NICU Management', 'Newborn Screening', 'Lactation Counseling', 'Child Development'],
    displayOrder: 5,
  },
  {
    id: 'dr-nagendra-prasad',
    slug: 'dr-nagendra-prasad',
    firstName: 'A. Nagendra',
    lastName: 'Prasad',
    fullName: 'Dr. A Nagendra Prasad',
    qualification: 'MBBS, DNB',
    specialization: 'General Surgeon',
    experience: '15+ years',
    bio: 'Dr. A Nagendra Prasad is a skilled general surgeon with DNB certification. With over 15 years of surgical experience, he performs a wide range of general and laparoscopic surgeries, including hernia repair, appendectomy, and gallbladder surgery.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-nagendra-prasad.jpg',
    expertise: ['General Surgery', 'Laparoscopic Surgery', 'Hernia Repair', 'Appendectomy', 'Gallbladder Surgery', 'Wound Care'],
    displayOrder: 6,
  },
  {
    id: 'dr-pr-swetha',
    slug: 'dr-pr-swetha',
    firstName: 'P.R',
    lastName: 'Swetha',
    fullName: 'Dr. PR Swetha',
    qualification: 'MD Radiology',
    specialization: 'Radiologist',
    experience: '10+ years',
    bio: 'Dr. PR Swetha is an experienced radiologist with an MD in Radiology. She provides comprehensive diagnostic imaging services including ultrasound, X-ray interpretation, and advanced imaging consultations with over 10 years of experience.',
    languages: ['English', 'Hindi', 'Telugu'],
    photoUrl: '/images/doctors/dr-pr-swetha.jpg',
    expertise: ['Diagnostic Imaging', 'Ultrasound', 'X-Ray', 'Obstetric Imaging', 'Abdominal Imaging', 'Musculoskeletal Imaging'],
    displayOrder: 7,
  },
  {
    id: 'dr-asma-tabassum',
    slug: 'dr-asma-tabassum',
    firstName: 'Asma',
    lastName: 'Tabassum',
    fullName: 'Dr. Asma Tabassum',
    qualification: 'MSc, Nutrition, PGDC',
    specialization: 'Clinical Nutritionist & Dietitian',
    experience: '8+ years',
    bio: 'Dr. Asma Tabassum is a certified clinical nutritionist and dietitian with an MSc in Nutrition and PGDC. With over 8 years of experience, she provides personalized diet plans for weight management, diabetes nutrition, pregnancy nutrition, and therapeutic diets for various health conditions.',
    languages: ['English', 'Hindi', 'Telugu', 'Urdu'],
    photoUrl: '/images/doctors/dr-asma-tabassum.jpg',
    expertise: ['Clinical Nutrition', 'Weight Management', 'Diabetes Nutrition', 'Pregnancy Nutrition', 'Therapeutic Diets', 'Child Nutrition'],
    displayOrder: 8,
  },
] as const;

export const SERVICES = [
  {
    slug: 'gynecology',
    name: 'Gynecology',
    shortDesc: 'Comprehensive women\'s reproductive health services',
    iconName: 'Heart',
    doctors: ['dr-ganga-sireesha'],
  },
  {
    slug: 'obstetrics',
    name: 'Obstetrics',
    shortDesc: 'Expert pregnancy care, delivery, and postnatal support',
    iconName: 'Baby',
    doctors: ['dr-ganga-sireesha', 'dr-mrudula-krishna'],
  },
  {
    slug: 'infertility-treatment',
    name: 'Infertility Treatment',
    shortDesc: 'Advanced fertility consultations and treatment plans',
    iconName: 'Sparkles',
    doctors: ['dr-ganga-sireesha'],
  },
  {
    slug: 'diabetology',
    name: 'Diabetology',
    shortDesc: 'Complete diabetes screening, management, and care',
    iconName: 'Activity',
    doctors: ['dr-ganga-kiran'],
  },
  {
    slug: 'laparoscopic-surgery',
    name: 'Laparoscopic Surgery',
    shortDesc: 'Minimally invasive surgical procedures with faster recovery',
    iconName: 'Scissors',
    doctors: ['dr-ganga-sireesha', 'dr-nagendra-prasad'],
  },
  {
    slug: 'radiology-diagnostics',
    name: 'Radiology & Diagnostics',
    shortDesc: 'Advanced diagnostic imaging and laboratory services',
    iconName: 'ScanLine',
    doctors: ['dr-pr-swetha'],
  },
  {
    slug: 'nutrition-dietetics',
    name: 'Nutrition & Dietetics',
    shortDesc: 'Personalized diet counseling and nutritional therapy',
    iconName: 'Apple',
    doctors: ['dr-asma-tabassum'],
  },
  {
    slug: 'general-surgery',
    name: 'General Surgery',
    shortDesc: 'Expert surgical procedures with advanced care',
    iconName: 'Stethoscope',
    doctors: ['dr-nagendra-prasad'],
  },
] as const;
