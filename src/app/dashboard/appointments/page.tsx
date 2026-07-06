'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  User,
  Plus,
  AlertCircle,
  Loader2,
  XCircle,
  MessageSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatTime, getStatusColor, getStatusLabel } from '@/lib/utils';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

type Appointment = {
  id: string;
  doctorName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  type: string;
  notes?: string;
  cancelReason?: string;
};

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal states for cancelling
  const [selectedApptId, setSelectedApptId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelling, setCancelling] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  async function loadAppointments() {
    setLoading(true);
    try {
      const res = await fetch('/api/appointments');
      if (!res.ok) throw new Error('Failed to load appointments');
      const data = await res.json();
      setAppointments(data.appointments);
    } catch {
      toast.error('Failed to load your appointments list.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleCancelClick = (id: string) => {
    setSelectedApptId(id);
    setCancelReason('');
    setCancelOpen(true);
  };

  const handleCancelConfirm = async () => {
    if (!selectedApptId) return;

    setCancelling(true);
    try {
      const res = await fetch(`/api/appointments/${selectedApptId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'CANCELLED',
          cancelReason: cancelReason || 'Cancelled by patient online',
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to cancel appointment');
      }

      toast.success('Appointment cancelled successfully.');
      setCancelOpen(false);
      loadAppointments(); // Refresh list
    } catch (err: any) {
      toast.error(err.message || 'Could not cancel appointment.');
    } finally {
      setCancelling(false);
    }
  };

  const upcomingAppts = appointments.filter(
    (a) => a.status === 'PENDING' || a.status === 'CONFIRMED'
  );

  const historyAppts = appointments.filter(
    (a) => a.status === 'COMPLETED' || a.status === 'CANCELLED' || a.status === 'NO_SHOW'
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Appointments</h2>
          <p className="text-slate-500 text-sm mt-1">View upcoming appointments and consult history.</p>
        </div>
        <Link href="/dashboard/appointments/book">
          <Button className="gap-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-md">
            <Plus className="size-4" />
            Book New Slot
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-2">
          <Loader2 className="size-8 animate-spin text-teal-600" />
          <p className="text-sm text-slate-500 font-medium">Retrieving appointments...</p>
        </div>
      ) : (
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="bg-slate-100 rounded-xl p-1 mb-6">
            <TabsTrigger value="upcoming" className="rounded-lg px-6 py-2 text-sm font-semibold">
              Upcoming ({upcomingAppts.length})
            </TabsTrigger>
            <TabsTrigger value="history" className="rounded-lg px-6 py-2 text-sm font-semibold">
              Visit History ({historyAppts.length})
            </TabsTrigger>
          </TabsList>

          {/* Upcoming Appointments Content */}
          <TabsContent value="upcoming">
            {upcomingAppts.length === 0 ? (
              <Card className="border-0 shadow-sm rounded-xl bg-white text-center py-16">
                <CardContent className="space-y-4">
                  <Calendar className="size-12 mx-auto text-slate-300" />
                  <h3 className="text-lg font-bold text-slate-900">No Upcoming Visits</h3>
                  <p className="text-sm text-slate-500 max-w-sm mx-auto">
                    You don&apos;t have any scheduled appointments. Book one with our specialist doctors today.
                  </p>
                  <Link href="/dashboard/appointments/book" className="inline-block mt-2">
                    <Button className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg">
                      Schedule Consultation
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {upcomingAppts.map((appt) => (
                  <Card key={appt.id} className="border-0 shadow-sm rounded-xl bg-white overflow-hidden flex flex-col justify-between">
                    <CardHeader className="pb-3 border-b border-slate-50">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <CardTitle className="text-base font-bold text-slate-900">{appt.doctorName}</CardTitle>
                          <CardDescription className="text-xs text-slate-400 mt-1 capitalize">
                            {appt.type} Visit
                          </CardDescription>
                        </div>
                        <Badge className={`${getStatusColor(appt.status)} border`}>
                          {getStatusLabel(appt.status)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2 text-sm text-slate-600">
                        <p className="flex items-center gap-2">
                          <Calendar className="size-4 text-slate-400 shrink-0" />
                          <span className="font-medium">{formatDate(appt.date)}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="size-4 text-slate-400 shrink-0" />
                          <span className="font-medium">{formatTime(appt.startTime)} - {formatTime(appt.endTime)}</span>
                        </p>
                        {appt.notes && (
                          <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs italic text-slate-500">
                            &ldquo;{appt.notes}&rdquo;
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-slate-50 flex items-center justify-between gap-2 mt-4">
                        <Link href="/dashboard/messages" className="flex-1">
                          <Button variant="outline" className="w-full gap-1.5 text-xs rounded-lg border-slate-200 text-slate-600">
                            <MessageSquare className="size-3.5" />
                            Message Desk
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          onClick={() => handleCancelClick(appt.id)}
                          className="flex-1 gap-1.5 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg border border-transparent hover:border-red-100"
                        >
                          <XCircle className="size-3.5" />
                          Cancel Request
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* History Content */}
          <TabsContent value="history">
            {historyAppts.length === 0 ? (
              <Card className="border-0 shadow-sm rounded-xl bg-white text-center py-16">
                <CardContent className="space-y-3">
                  <Calendar className="size-12 mx-auto text-slate-300" />
                  <h3 className="text-lg font-bold text-slate-900">No Visit History</h3>
                  <p className="text-sm text-slate-500">
                    You do not have any past medical consultations on this platform.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {historyAppts.map((appt) => (
                  <Card key={appt.id} className="border-0 shadow-sm rounded-xl bg-white overflow-hidden opacity-90">
                    <CardHeader className="pb-3 border-b border-slate-50">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <CardTitle className="text-base font-bold text-slate-800">{appt.doctorName}</CardTitle>
                          <CardDescription className="text-xs text-slate-400 mt-0.5 capitalize">
                            {appt.type}
                          </CardDescription>
                        </div>
                        <Badge className={`${getStatusColor(appt.status)} border`}>
                          {getStatusLabel(appt.status)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 space-y-3 text-sm text-slate-600">
                      <p className="flex items-center gap-2">
                        <Calendar className="size-4 text-slate-400 shrink-0" />
                        <span>{formatDate(appt.date)}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="size-4 text-slate-400 shrink-0" />
                        <span>{formatTime(appt.startTime)}</span>
                      </p>
                      {appt.cancelReason && appt.status === 'CANCELLED' && (
                        <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-100 mt-2">
                          <strong>Cancellation Reason:</strong> {appt.cancelReason}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}

      {/* Cancel Appointment Confirmation Modal Dialog */}
      <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
        <DialogContent className="rounded-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <AlertCircle className="size-5 text-red-600" />
              Cancel Appointment?
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500 mt-2">
              Are you sure you want to cancel this appointment request? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 mt-4">
            <label htmlFor="reason" className="text-xs font-semibold text-slate-700">Reason for cancellation (optional)</label>
            <Input
              id="reason"
              placeholder="e.g. Schedule clash"
              className="rounded-lg border-slate-200"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            />
          </div>
          <DialogFooter className="mt-6 flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              className="w-full sm:w-auto rounded-lg text-xs"
              onClick={() => setCancelOpen(false)}
            >
              No, Keep
            </Button>
            <Button
              disabled={cancelling}
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs"
              onClick={handleCancelConfirm}
            >
              {cancelling ? 'Cancelling...' : 'Yes, Cancel'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
