import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface DoctorCardProps {
  slug: string;
  fullName: string;
  qualification: string;
  specialization: string;
  experience: string;
  photoUrl: string;
  languages: readonly string[];
  isAvailable?: boolean;
}

export function DoctorCard({
  slug,
  fullName,
  qualification,
  specialization,
  experience,
  photoUrl,
  languages,
  isAvailable = true,
}: DoctorCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
      {/* Doctor Photo */}
      <div className="relative h-[350px] w-full overflow-hidden bg-gray-100">
        <Image
          src={photoUrl}
          alt={`${fullName} — ${specialization}`}
          width={280}
          height={350}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isAvailable && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Available
            </span>
          </div>
        )}
      </div>

      {/* Doctor Info */}
      <div className="flex flex-col gap-3 p-5">
        {/* Name & Qualification */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{fullName}</h3>
          <p className="mt-0.5 text-sm text-gray-500">{qualification}</p>
        </div>

        {/* Specialization Badge */}
        <div>
          <Badge className="bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100">
            {specialization}
          </Badge>
        </div>

        {/* Experience */}
        <p className="text-sm text-gray-600">
          <span className="font-medium text-gray-700">{experience}</span> of experience
        </p>

        {/* Languages */}
        <div className="flex flex-wrap gap-1.5">
          {languages.map((lang) => (
            <span
              key={lang}
              className="inline-flex items-center rounded-md bg-gray-50 px-2 py-0.5 text-xs font-medium text-gray-600 border border-gray-200"
            >
              {lang}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-1 flex flex-col gap-2 sm:flex-row">
          <Link href={`/appointments/book?doctor=${slug}`} className="flex-1">
            <Button className="w-full gap-1.5 bg-teal-600 text-white hover:bg-teal-700" size="lg">
              <Calendar className="size-4" />
              Book Appointment
            </Button>
          </Link>
          <Link href={`/doctors/${slug}`}>
            <Button variant="outline" size="lg" className="w-full gap-1 sm:w-auto">
              View Profile
              <ChevronRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
