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
    <div className="group flex flex-col h-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:border-teal-200">
      {/* Doctor Photo */}
      <div className="relative h-72 w-full overflow-hidden bg-slate-100/50 p-4 pb-0 flex justify-center">
        <div className="relative h-full w-[90%] rounded-t-2xl overflow-hidden shadow-inner">
          <Image
            src={photoUrl}
            alt={fullName}
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          {/* Subtle gradient overlay at the bottom of the photo */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
        {isAvailable && (
          <div className="absolute top-6 right-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-teal-700 shadow-sm border border-teal-100/50">
              <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
              Available
            </span>
          </div>
        )}
      </div>

      {/* Doctor Info */}
      <div className="flex flex-col flex-1 gap-4 p-6 pt-5">
        <div>
          <Badge className="bg-teal-50/80 text-teal-700 border-none hover:bg-teal-100/80 mb-3 px-2.5 py-0.5">
            {specialization}
          </Badge>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">{fullName}</h3>
          <p className="mt-1 text-sm font-medium text-slate-500">{qualification}</p>
        </div>

        <div className="flex-1 space-y-3 mt-1">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Experience:</span>
            <span className="text-sm font-semibold text-slate-700">{experience}</span>
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {languages.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center rounded-md bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600 border border-slate-100"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row pt-4 border-t border-slate-100">
          <Link href={`/appointments/book?doctor=${slug}`} className="flex-1" prefetch={true}>
            <Button className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700 rounded-xl transition-all shadow-md shadow-teal-600/10 active:scale-95" size="lg">
              <Calendar className="size-4" />
              Book
            </Button>
          </Link>
          <Link href={`/doctors/${slug}`} className="sm:w-auto" prefetch={true}>
            <Button variant="outline" size="lg" className="w-full gap-1 border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-all active:scale-95">
              Profile
              <ChevronRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
