'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  MessageSquare,
  User,
  Clock,
  Plus,
  ArrowRight,
  ShieldAlert,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate, formatTime, getStatusColor, getStatusLabel, CLINIC_INFO } from '@/lib/utils';
import { toast } from 'sonner';

type Appointment = {
  id: string;
  doctorName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  type: string;
};

type UserProfile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  patient?: {
    bloodGroup?: string;
  };
};

export default function PatientDashboard() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        // Fetch profile
        const profileRes = await fetch('/api/users/me');
        if (!profileRes.ok) throw new Error('Failed to load profile');
        const profileData = await profileRes.json();
        setProfile(profileData.user);

        // Fetch appointments
        const apptsRes = await fetch('/api/appointments');
        if (!apptsRes.ok) throw new Error('Failed to load appointments');
        const apptsData = await apptsRes.json();
        setAppointments(apptsData.appointments);
      } catch (error) {
        console.error('Dashboard data load error:', error);
        toast.error('Failed to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const upcomingAppts = appointments.filter(
    (a) => a.status === 'PENDING' || a.status === 'CONFIRMED'
  );
  
  const pastAppts = appointments.filter(
    (a) => a.status === 'COMPLETED' || a.status === 'CANCELLED' || a.status === 'NO_SHOW'
  );

  const nextAppointment = upcomingAppts[0] || null;

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Welcome Skeleton */}
        <div className="space-y-2">
          <Skeleton className="h-8 w-[250px]" />
          <Skeleton className="h-4 w-[350px]" />
        </div>

        {/* Stats Grid Skeleton */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
        </div>

        {/* Layout Grid Skeleton */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-[400px] lg:col-span-2 rounded-xl" />
          <Skeleton className="h-[400px] rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Welcome back, {profile?.firstName}!
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Manage your appointments, check medical logs, and message your care team.
          </p>
        </div>
        <Link href="/dashboard/appointments/book">
          <Button className="gap-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-md">
            <Plus className="size-4" />
            Book Appointment
          </Button>
        </Link>
      </div>

      {/* Stats Quick Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {/* Next Appointment Card */}
        <Card className="border-0 shadow-sm rounded-xl overflow-hidden bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Next Appointment</span>
              <Calendar className="size-5 text-teal-600" />
            </div>
            {nextAppointment ? (
              <div className="mt-4">
                <p className="font-bold text-slate-900 truncate">{nextAppointment.doctorName}</p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                  <Clock className="size-3 text-slate-400" />
                  {formatDate(nextAppointment.date)} at {formatTime(nextAppointment.startTime)}
                </p>
                <Badge className={`mt-3 ${getStatusColor(nextAppointment.status)} border`}>
                  {getStatusLabel(nextAppointment.status)}
                </Badge>
              </div>
            ) : (
              <div className="mt-4 py-1">
                <p className="text-sm font-medium text-slate-500">No upcoming visits</p>
                <Link href="/dashboard/appointments/book" className="inline-flex items-center gap-1 text-xs text-teal-600 font-semibold hover:underline mt-2">
                  Book a slot now <ArrowRight className="size-3" />
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Messaging Box Info */}
        <Card className="border-0 shadow-sm rounded-xl overflow-hidden bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Secure Messaging</span>
              <MessageSquare className="size-5 text-teal-600" />
            </div>
            <div className="mt-4">
              <p className="font-bold text-slate-900">Direct Chat Desk</p>
              <p className="text-xs text-slate-500 mt-1">Send a message to reception or doctors directly regarding health questions.</p>
              <Link href="/dashboard/messages" className="inline-flex items-center gap-1 text-xs text-teal-600 font-semibold hover:underline mt-3">
                Open inbox <ArrowRight className="size-3" />
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Health Profile Info */}
        <Card className="border-0 shadow-sm rounded-xl overflow-hidden bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">My Patient Profile</span>
              <Activity className="size-5 text-teal-600" />
            </div>
            <div className="mt-4">
              <p className="font-bold text-slate-900">{profile?.firstName} {profile?.lastName}</p>
              <p className="text-xs text-slate-500 mt-1">Blood Group: {profile?.patient?.bloodGroup || 'Not specified'}</p>
              <Link href="/dashboard/profile" className="inline-flex items-center gap-1 text-xs text-teal-600 font-semibold hover:underline mt-3">
                Update health details <ArrowRight className="size-3" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Appointments List */}
        <Card className="border-0 shadow-sm rounded-xl overflow-hidden bg-white lg:col-span-2">
          <CardHeader className="border-b border-slate-100 p-5">
            <CardTitle className="text-base font-bold text-slate-900">Upcoming Appointments</CardTitle>
            <CardDescription className="text-xs text-slate-400">Your scheduled visits and requests</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {upcomingAppts.length === 0 ? (
              <div className="p-8 text-center text-slate-500 space-y-3">
                <Calendar className="size-8 mx-auto text-slate-300" />
                <p className="text-sm font-medium">No upcoming appointments booked.</p>
                <Link href="/dashboard/appointments/book">
                  <Button variant="outline" className="rounded-lg text-teal-700 border-teal-200 hover:bg-teal-50 mt-1">
                    Book Appointment
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {upcomingAppts.map((appt) => (
                  <div key={appt.id} className="p-5 flex items-center justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <p className="font-bold text-slate-900 truncate">{appt.doctorName}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5">
                        <Clock className="size-3 text-slate-400" />
                        {formatDate(appt.date)} at {formatTime(appt.startTime)} · <span className="capitalize">{appt.type}</span>
                      </p>
                    </div>
                    <Badge className={`${getStatusColor(appt.status)} border capitalize shrink-0`}>
                      {getStatusLabel(appt.status)}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sidebar Info/Quick Links */}
        <div className="space-y-6">
          {/* Quick Help Card */}
          <Card className="border-0 shadow-sm rounded-xl bg-slate-900 text-white overflow-hidden">
            <CardContent className="p-6 space-y-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
                <ShieldAlert className="size-5" />
              </div>
              <h3 className="font-bold text-base">Emergency Enquiry?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                If you have an urgent medical query, please call our registration desk directly.
              </p>
              <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="block">
                <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-5 text-xs font-semibold">
                  Call {CLINIC_INFO.phoneDisplay}
                </Button>
              </a>
            </CardContent>
          </Card>

          {/* Past Appointments Brief */}
          <Card className="border-0 shadow-sm rounded-xl overflow-hidden bg-white">
            <CardHeader className="border-b border-slate-100 p-5">
              <CardTitle className="text-base font-bold text-slate-900">Recent Visits</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {pastAppts.length === 0 ? (
                <p className="p-6 text-center text-xs text-slate-400">No past medical consultations found.</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {pastAppts.slice(0, 3).map((appt) => (
                    <div key={appt.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800 truncate">{appt.doctorName}</p>
                        <p className="text-slate-400 mt-0.5">{formatDate(appt.date)}</p>
                      </div>
                      <Badge variant="ghost" className="capitalize text-[10px] shrink-0 border border-slate-150">
                        {appt.status.toLowerCase()}
                      </Badge>
                    </div>
                  ))}
                  <div className="p-3 text-center border-t border-slate-100">
                    <Link href="/dashboard/appointments" className="text-xs text-teal-600 font-semibold hover:underline">
                      View All History →
                    </Link>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
