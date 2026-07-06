'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Activity,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatTime } from '@/lib/utils';
import { toast } from 'sonner';

type Doctor = {
  id: string;
  slug: string;
  fullName: string;
  specialization: string;
  qualification: string;
};

type Slot = {
  time: string;
  available: boolean;
};

export default function BookAppointmentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialDoctorSlug = searchParams.get('doctor') || '';

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);

  const [step, setStep] = useState(1);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [type, setType] = useState('consultation');
  const [submitting, setSubmitting] = useState(false);

  // Load doctors
  useEffect(() => {
    async function loadDoctors() {
      try {
        const res = await fetch('/api/doctors');
        if (!res.ok) throw new Error('Failed to load doctors');
        const data = await res.json();
        setDoctors(data.doctors);

        // Pre-select doctor if slug matches
        if (initialDoctorSlug) {
          const doc = data.doctors.find((d: any) => d.slug === initialDoctorSlug);
          if (doc) {
            setSelectedDoctorId(doc.id);
          }
        }
      } catch {
        toast.error('Failed to load doctors list.');
      } finally {
        setLoadingDoctors(false);
      }
    }
    loadDoctors();
  }, [initialDoctorSlug]);

  // Load available slots when doctor or date changes
  useEffect(() => {
    if (!selectedDoctorId || !selectedDate) {
      setSlots([]);
      return;
    }

    async function loadSlots() {
      setLoadingSlots(true);
      setSelectedTime('');
      try {
        const res = await fetch(`/api/doctors/${selectedDoctorId}/slots?date=${selectedDate}`);
        if (!res.ok) throw new Error('Failed to load slots');
        const data = await res.json();
        if (data.reason) {
          toast.info(data.reason);
          setSlots([]);
        } else {
          setSlots(data.slots || []);
        }
      } catch {
        toast.error('Failed to load doctor consultation slots.');
        setSlots([]);
      } finally {
        setLoadingSlots(false);
      }
    }

    loadSlots();
  }, [selectedDoctorId, selectedDate]);

  const handleNext = () => {
    if (step === 1 && !selectedDoctorId) {
      toast.error('Please select a doctor.');
      return;
    }
    if (step === 2 && !selectedDate) {
      toast.error('Please select a date.');
      return;
    }
    if (step === 3 && !selectedTime) {
      toast.error('Please select a time slot.');
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctorId || !selectedDate || !selectedTime) {
      toast.error('Missing required booking details.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: selectedDoctorId,
          date: selectedDate,
          startTime: selectedTime,
          type,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Booking failed');

      toast.success('Appointment booked successfully!');
      setStep(5); // Success step
    } catch (err: any) {
      toast.error(err.message || 'An error occurred during booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);

  // Min date is today
  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="mx-auto max-w-xl">
      {/* Wizard Steps indicator */}
      {step < 5 && (
        <div className="flex items-center justify-between mb-8 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <span className={step >= 1 ? 'text-teal-600' : ''}>1. Doctor</span>
          <ChevronRight className="size-4" />
          <span className={step >= 2 ? 'text-teal-600' : ''}>2. Date</span>
          <ChevronRight className="size-4" />
          <span className={step >= 3 ? 'text-teal-600' : ''}>3. Time</span>
          <ChevronRight className="size-4" />
          <span className={step >= 4 ? 'text-teal-600' : ''}>4. Confirm</span>
        </div>
      )}

      <Card className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
        <CardHeader className="bg-slate-900 text-white p-6">
          <CardTitle className="text-lg font-bold">
            {step === 5 ? 'Booking Confirmed' : 'Book a Consultation'}
          </CardTitle>
          {step < 5 && (
            <CardDescription className="text-slate-400 text-xs mt-1">
              Follow the steps to submit your booking request
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          {loadingDoctors ? (
            <div className="flex flex-col items-center justify-center py-12 gap-2">
              <Loader2 className="size-8 animate-spin text-teal-600" />
              <p className="text-xs text-slate-500 font-medium">Loading doctors list...</p>
            </div>
          ) : (
            <>
              {/* Step 1: Select Doctor */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="doctor" className="text-slate-700 font-medium">Choose Doctor *</Label>
                    <Select value={selectedDoctorId} onValueChange={(val) => setSelectedDoctorId(val || '')}>
                      <SelectTrigger className="rounded-lg border-slate-200 focus:border-teal-500 py-6">
                        <SelectValue placeholder="Select a specialist" />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors.map((doc) => (
                          <SelectItem key={doc.id} value={doc.id}>
                            {doc.fullName} ({doc.specialization})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 2: Select Date */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-slate-700 font-medium">Consultation Date *</Label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-3.5 size-4 text-slate-400" />
                      <Input
                        id="date"
                        type="date"
                        min={todayStr}
                        required
                        className="rounded-lg pl-10 border-slate-200 focus:border-teal-500 py-6"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Select Time Slot */}
              {step === 3 && (
                <div className="space-y-4">
                  <Label className="text-slate-700 font-medium block">Available Slots for {formatDate(selectedDate)} *</Label>
                  {loadingSlots ? (
                    <div className="flex flex-col items-center justify-center py-6 gap-2">
                      <Loader2 className="size-6 animate-spin text-teal-600" />
                      <p className="text-xs text-slate-400">Computing available slots...</p>
                    </div>
                  ) : slots.length === 0 ? (
                    <div className="text-center py-8 border-2 border-dashed border-slate-100 rounded-xl bg-slate-50 space-y-2">
                      <AlertCircle className="size-8 mx-auto text-slate-300" />
                      <p className="text-sm font-medium text-slate-500">No time slots available on this date.</p>
                      <p className="text-xs text-slate-400">Please choose another consultation date.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      {slots.map((slot) => (
                        <Button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          variant={selectedTime === slot.time ? 'default' : 'outline'}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`rounded-lg py-5 text-xs font-semibold ${
                            selectedTime === slot.time
                              ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-sm'
                              : slot.available
                              ? 'border-slate-200 text-slate-700 hover:bg-slate-50'
                              : 'bg-slate-50 text-slate-300 border-slate-100 line-through'
                          }`}
                        >
                          <Clock className="size-3.5 mr-1" />
                          {formatTime(slot.time)}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Step 4: Final Confirmation & Details */}
              {step === 4 && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Summary Card */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Doctor:</span>
                      <span className="font-bold text-slate-900">{selectedDoctor?.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Specialization:</span>
                      <span className="font-medium text-teal-600">{selectedDoctor?.specialization}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Date:</span>
                      <span className="font-bold text-slate-900">{formatDate(selectedDate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Time Slot:</span>
                      <span className="font-bold text-slate-900">{formatTime(selectedTime)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-slate-700 font-medium">Consultation Type</Label>
                    <Select value={type} onValueChange={(val) => setType(val || 'consultation')}>
                      <SelectTrigger className="rounded-lg border-slate-200 focus:border-teal-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="consultation">First Consultation</SelectItem>
                        <SelectItem value="follow-up">Follow-up Visit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-slate-700 font-medium">Reason for Visit / Symptoms</Label>
                    <Textarea
                      id="notes"
                      placeholder="Optional. Describe briefly any symptoms or history..."
                      rows={3}
                      className="rounded-lg border-slate-200 focus:border-teal-500"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-6 text-sm font-semibold shadow-md flex items-center justify-center gap-2 mt-4"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Requesting Appointment...
                      </>
                    ) : (
                      'Request Appointment'
                    )}
                  </Button>
                </form>
              )}

              {/* Step 5: Success Screen */}
              {step === 5 && (
                <div className="text-center py-6 space-y-4">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Request Submitted!</h3>
                  <p className="text-sm text-slate-500 leading-relaxed max-w-sm mx-auto">
                    Your appointment request with <strong>{selectedDoctor?.fullName}</strong> on <strong>{formatDate(selectedDate)}</strong> at <strong>{formatTime(selectedTime)}</strong> has been registered.
                  </p>
                  <p className="text-xs text-amber-600 bg-amber-50 rounded-lg p-3 inline-block max-w-sm border border-amber-100 font-medium">
                    ⚠️ Our front desk Lakshmi Prasad will confirm your appointment status. Please check your notifications.
                  </p>
                  <div className="pt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/dashboard">
                      <Button className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-6 py-5 text-sm font-semibold">
                        Go to Dashboard
                      </Button>
                    </Link>
                    <Link href="/dashboard/appointments">
                      <Button variant="outline" className="w-full sm:w-auto rounded-lg px-6 py-5 text-sm font-medium border-slate-200">
                        View Appointments
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
        {step < 5 && (
          <CardFooter className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex items-center justify-between">
            {step > 1 ? (
              <Button variant="ghost" className="gap-1 text-slate-600" onClick={handleBack}>
                <ChevronLeft className="size-4" />
                Back
              </Button>
            ) : (
              <div />
            )}
            {step < 4 ? (
              <Button className="gap-1 bg-teal-600 hover:bg-teal-700 text-white" onClick={handleNext}>
                Next
                <ChevronRight className="size-4" />
              </Button>
            ) : (
              <div />
            )}
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
