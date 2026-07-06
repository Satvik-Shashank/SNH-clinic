'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  User,
  Activity,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate, formatTime, getStatusColor, getStatusLabel } from '@/lib/utils';
import { toast } from 'sonner';

type Appointment = {
  id: string;
  patientName: string;
  patientPhone: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  type: string;
  notes?: string;
};

export default function DoctorOverviewPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadAppointments() {
    try {
      const res = await fetch('/api/appointments');
      if (!res.ok) throw new Error('Failed to load appointments');
      const data = await res.json();
      setAppointments(data.appointments || []);
    } catch {
      toast.error('Failed to load appointments.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];
  
  const todayAppts = appointments.filter((a) => a.date === todayStr);
  const pendingAppts = appointments.filter((a) => a.status === 'PENDING');
  const confirmedToday = todayAppts.filter((a) => a.status === 'CONFIRMED');
  const completedToday = todayAppts.filter((a) => a.status === 'COMPLETED');

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-[200px]" />
          <Skeleton className="h-4 w-[300px]" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Skeleton className="h-28 rounded-xl" />
          <Skeleton className="h-28 rounded-xl" />
          <Skeleton className="h-28 rounded-xl" />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-[350px] lg:col-span-2 rounded-xl" />
          <Skeleton className="h-[350px] rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Portal Overview</h2>
        <p className="text-slate-500 text-sm mt-1">Here is a quick overview of your schedules and requests today.</p>
      </div>

      {/* Analytics widgets */}
      <div className="grid gap-4 sm:grid-cols-3">
        {/* Today's Queue */}
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Scheduled Today</span>
              <p className="text-3xl font-extrabold text-slate-900">{todayAppts.length}</p>
              <p className="text-[10px] text-slate-400 font-medium">Booked slots for today</p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <Clock className="size-6" />
            </div>
          </CardContent>
        </Card>

        {/* Pending Requests */}
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending Approvals</span>
              <p className="text-3xl font-extrabold text-amber-600">{pendingAppts.length}</p>
              <p className="text-[10px] text-slate-400 font-medium">Awaiting your confirmation</p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <AlertCircle className="size-6" />
            </div>
          </CardContent>
        </Card>

        {/* Completed Consultations */}
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Completed Today</span>
              <p className="text-3xl font-extrabold text-emerald-600">{completedToday.length}</p>
              <p className="text-[10px] text-slate-400 font-medium">Consultations finished today</p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="size-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lists Layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's appointments list */}
        <Card className="border-0 shadow-sm bg-white lg:col-span-2">
          <CardHeader className="border-b border-slate-100 p-5">
            <CardTitle className="text-base font-bold text-slate-900">Today&apos;s Appointments</CardTitle>
            <CardDescription className="text-xs text-slate-400">Queue checklist for today ({formatDate(todayStr)})</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {todayAppts.length === 0 ? (
              <div className="p-12 text-center text-slate-400 space-y-3">
                <Calendar className="size-10 mx-auto text-slate-200" />
                <p className="text-sm font-medium">No consultations scheduled for today.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {todayAppts.map((appt) => (
                  <div key={appt.id} className="p-5 flex items-center justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-slate-900 truncate">{appt.patientName}</p>
                        <Badge variant="outline" className="text-[10px] uppercase font-semibold text-slate-500 py-0.5">
                          {appt.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5">
                        <Clock className="size-3 text-slate-400" />
                        {formatTime(appt.startTime)} - {formatTime(appt.endTime)} · {appt.patientPhone}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={`${getStatusColor(appt.status)} border`}>
                        {getStatusLabel(appt.status)}
                      </Badge>
                      <Link href="/doctor/appointments">
                        <Button size="icon" variant="ghost" className="size-8 rounded-lg text-slate-400 hover:text-teal-600">
                          <ArrowRight className="size-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending approvals side check */}
        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="border-b border-slate-100 p-5">
            <CardTitle className="text-base font-bold text-slate-900">Pending Requests</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {pendingAppts.length === 0 ? (
              <div className="p-8 text-center text-slate-400 space-y-2">
                <CheckCircle2 className="size-8 mx-auto text-slate-200" />
                <p className="text-xs font-semibold">All caught up! No pending requests.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {pendingAppts.slice(0, 4).map((appt) => (
                  <div key={appt.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-3 text-xs">
                      <div>
                        <p className="font-bold text-slate-950">{appt.patientName}</p>
                        <p className="text-slate-400 mt-0.5">{formatDate(appt.date)} at {formatTime(appt.startTime)}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="p-3 text-center border-t border-slate-100">
                  <Link href="/doctor/appointments" className="text-xs text-teal-600 font-semibold hover:underline">
                    Manage All Requests →
                  </Link>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
