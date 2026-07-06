'use client';

import { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  User,
  CheckCircle2,
  XCircle,
  Loader2,
  AlertCircle,
  Stethoscope,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDate, formatTime, getStatusColor, getStatusLabel } from '@/lib/utils';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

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
  cancelReason?: string;
};

export default function DoctorAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal actions
  const [cancelOpen, setCancelOpen] = useState(false);
  const [selectedApptId, setSelectedApptId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [submittingAction, setSubmittingAction] = useState(false);

  async function loadAppointments() {
    setLoading(true);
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

  const handleUpdateStatus = async (id: string, status: 'CONFIRMED' | 'COMPLETED' | 'NO_SHOW') => {
    setSubmittingAction(true);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) throw new Error('Failed to update status');

      toast.success(`Appointment marked as ${status.toLowerCase()} successfully!`);
      loadAppointments();
    } catch {
      toast.error('Could not update appointment status.');
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleCancelClick = (id: string) => {
    setSelectedApptId(id);
    setCancelReason('');
    setCancelOpen(true);
  };

  const handleCancelConfirm = async () => {
    if (!selectedApptId) return;
    setSubmittingAction(true);
    try {
      const res = await fetch(`/api/appointments/${selectedApptId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'CANCELLED',
          cancelReason: cancelReason || 'Cancelled by doctor due to scheduling conflicts',
        }),
      });

      if (!res.ok) throw new Error('Failed to cancel appointment');

      toast.success('Appointment cancelled.');
      setCancelOpen(false);
      loadAppointments();
    } catch {
      toast.error('Could not cancel appointment.');
    } finally {
      setSubmittingAction(false);
    }
  };

  const pendingRequests = appointments.filter((a) => a.status === 'PENDING');
  const activeSchedules = appointments.filter((a) => a.status === 'CONFIRMED');
  const pastHistory = appointments.filter(
    (a) => a.status === 'COMPLETED' || a.status === 'CANCELLED' || a.status === 'NO_SHOW'
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Manage Appointments</h2>
        <p className="text-slate-500 text-sm mt-1">Review requests, check-in schedules, and update consultation status.</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-2">
          <Loader2 className="size-8 animate-spin text-teal-600" />
          <p className="text-sm text-slate-500 font-medium">Retrieving appointments...</p>
        </div>
      ) : (
        <Tabs defaultValue="pending" className="w-full">
          <TabsList className="bg-slate-100 rounded-xl p-1 mb-6">
            <TabsTrigger value="pending" className="rounded-lg px-6 py-2 text-sm font-semibold">
              Pending Requests ({pendingRequests.length})
            </TabsTrigger>
            <TabsTrigger value="active" className="rounded-lg px-6 py-2 text-sm font-semibold">
              Active Schedules ({activeSchedules.length})
            </TabsTrigger>
            <TabsTrigger value="history" className="rounded-lg px-6 py-2 text-sm font-semibold">
              Past History ({pastHistory.length})
            </TabsTrigger>
          </TabsList>

          {/* Pending Requests Content */}
          <TabsContent value="pending">
            {pendingRequests.length === 0 ? (
              <Card className="border-0 shadow-sm bg-white text-center py-16">
                <CardContent className="space-y-3">
                  <CheckCircle2 className="size-12 mx-auto text-slate-200" />
                  <h3 className="text-base font-bold text-slate-900">No Pending Requests</h3>
                  <p className="text-xs text-slate-500">All appointment requests have been processed.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {pendingRequests.map((appt) => (
                  <Card key={appt.id} className="border-0 shadow-sm bg-white overflow-hidden flex flex-col justify-between">
                    <CardHeader className="pb-3 border-b border-slate-50">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <CardTitle className="text-base font-bold text-slate-900">{appt.patientName}</CardTitle>
                          <CardDescription className="text-xs text-slate-400 mt-1 capitalize">
                            Phone: {appt.patientPhone} · {appt.type}
                          </CardDescription>
                        </div>
                        <Badge className={`${getStatusColor(appt.status)} border`}>
                          {getStatusLabel(appt.status)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 space-y-4 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2 text-xs text-slate-600">
                        <p className="flex items-center gap-2">
                          <Calendar className="size-4 text-slate-400 shrink-0" />
                          <span className="font-semibold">{formatDate(appt.date)}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="size-4 text-slate-400 shrink-0" />
                          <span className="font-semibold">{formatTime(appt.startTime)} - {formatTime(appt.endTime)}</span>
                        </p>
                        {appt.notes && (
                          <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-100 italic text-slate-500">
                            &ldquo;{appt.notes}&rdquo;
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-slate-50 flex items-center justify-between gap-2 mt-4">
                        <Button
                          disabled={submittingAction}
                          onClick={() => handleUpdateStatus(appt.id, 'CONFIRMED')}
                          className="flex-1 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs py-4 shadow-sm"
                        >
                          Confirm Slot
                        </Button>
                        <Button
                          disabled={submittingAction}
                          variant="ghost"
                          onClick={() => handleCancelClick(appt.id)}
                          className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg text-xs py-4 border border-transparent hover:border-red-100"
                        >
                          Decline Request
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Active Schedules Content */}
          <TabsContent value="active">
            {activeSchedules.length === 0 ? (
              <Card className="border-0 shadow-sm bg-white text-center py-16">
                <CardContent className="space-y-3">
                  <Calendar className="size-12 mx-auto text-slate-200" />
                  <h3 className="text-base font-bold text-slate-900">No Active Schedules</h3>
                  <p className="text-xs text-slate-500">You do not have any confirmed sessions scheduled.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {activeSchedules.map((appt) => (
                  <Card key={appt.id} className="border-0 shadow-sm bg-white overflow-hidden flex flex-col justify-between">
                    <CardHeader className="pb-3 border-b border-slate-50">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <CardTitle className="text-base font-bold text-slate-900">{appt.patientName}</CardTitle>
                          <CardDescription className="text-xs text-slate-400 mt-1">
                            Phone: {appt.patientPhone} · {appt.type}
                          </CardDescription>
                        </div>
                        <Badge className={`${getStatusColor(appt.status)} border`}>
                          {getStatusLabel(appt.status)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 space-y-4 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2 text-xs text-slate-600">
                        <p className="flex items-center gap-2">
                          <Calendar className="size-4 text-slate-400 shrink-0" />
                          <span className="font-semibold">{formatDate(appt.date)}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="size-4 text-slate-400 shrink-0" />
                          <span className="font-semibold">{formatTime(appt.startTime)} - {formatTime(appt.endTime)}</span>
                        </p>
                        {appt.notes && (
                          <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-100 italic text-slate-500">
                            &ldquo;{appt.notes}&rdquo;
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-slate-50 flex items-center justify-between gap-2 mt-4">
                        <Button
                          disabled={submittingAction}
                          onClick={() => handleUpdateStatus(appt.id, 'COMPLETED')}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs py-4 shadow-sm"
                        >
                          Mark Completed
                        </Button>
                        <Button
                          disabled={submittingAction}
                          variant="ghost"
                          onClick={() => handleUpdateStatus(appt.id, 'NO_SHOW')}
                          className="flex-1 text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-lg text-xs py-4 border border-slate-200"
                        >
                          Mark No Show
                        </Button>
                        <Button
                          disabled={submittingAction}
                          variant="ghost"
                          onClick={() => handleCancelClick(appt.id)}
                          className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg text-xs py-4 border border-transparent hover:border-red-100"
                        >
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Past History Content */}
          <TabsContent value="history">
            {pastHistory.length === 0 ? (
              <Card className="border-0 shadow-sm bg-white text-center py-16">
                <CardContent className="space-y-3">
                  <Calendar className="size-12 mx-auto text-slate-200" />
                  <h3 className="text-base font-bold text-slate-900">No Past History</h3>
                  <p className="text-xs text-slate-500">No past consultation histories recorded.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {pastHistory.map((appt) => (
                  <Card key={appt.id} className="border-0 shadow-sm bg-white overflow-hidden opacity-90">
                    <CardHeader className="pb-3 border-b border-slate-50">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <CardTitle className="text-base font-bold text-slate-800">{appt.patientName}</CardTitle>
                          <CardDescription className="text-xs text-slate-400 mt-0.5 capitalize">
                            Phone: {appt.patientPhone} · {appt.type}
                          </CardDescription>
                        </div>
                        <Badge className={`${getStatusColor(appt.status)} border`}>
                          {getStatusLabel(appt.status)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 space-y-3 text-xs text-slate-600">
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

      {/* Decline/Cancel Request Dialogue */}
      <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
        <DialogContent className="rounded-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <AlertCircle className="size-5 text-red-600" />
              Cancel Appointment Request?
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500 mt-2">
              Please enter the reason for declining or cancelling this appointment slot.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 mt-4">
            <label htmlFor="reason" className="text-xs font-semibold text-slate-700">Cancellation Reason</label>
            <Input
              id="reason"
              placeholder="e.g. Doctor is unavailable"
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
              Back
            </Button>
            <Button
              disabled={submittingAction}
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs"
              onClick={handleCancelConfirm}
            >
              {submittingAction ? 'Processing...' : 'Confirm Cancel'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
