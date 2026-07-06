'use client';

import { useState, useEffect } from 'react';
import {
  Clock,
  Calendar,
  Save,
  Loader2,
  Trash2,
  AlertTriangle,
  Plus,
  Power,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { formatDate } from '@/lib/utils';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

type ScheduleSlot = {
  id: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
};

type Override = {
  id: string;
  date: string;
  isBlocked: boolean;
  reason?: string;
};

export default function DoctorSchedulePage() {
  const [schedules, setSchedules] = useState<ScheduleSlot[]>([]);
  const [overrides, setOverrides] = useState<Override[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states - weekly slot edit
  const [editDay, setEditDay] = useState('MONDAY');
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('17:00');
  const [slotDuration, setSlotDuration] = useState('30');
  const [isActive, setIsActive] = useState(true);
  const [savingSlot, setSavingSlot] = useState(false);

  // Form states - date block-off override
  const [blockDate, setBlockDate] = useState('');
  const [blockReason, setBlockReason] = useState('');
  const [savingOverride, setSavingOverride] = useState(false);

  async function loadScheduleData() {
    try {
      const res = await fetch('/api/doctors/me/schedule');
      if (!res.ok) throw new Error('Failed to load schedule');
      const data = await res.json();
      setSchedules(data.schedules || []);
      setOverrides(data.overrides || []);
    } catch {
      toast.error('Failed to load schedule parameters.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadScheduleData();
  }, []);

  const handleSaveWeeklySlot = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSlot(true);
    try {
      const res = await fetch('/api/doctors/me/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dayOfWeek: editDay,
          startTime,
          endTime,
          slotDuration: parseInt(slotDuration),
          isActive,
        }),
      });

      if (!res.ok) throw new Error('Failed to save schedule');

      toast.success('Weekly working hours updated successfully!');
      loadScheduleData();
    } catch {
      toast.error('Could not save weekly hours.');
    } finally {
      setSavingSlot(false);
    }
  };

  const handleSaveOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockDate) {
      toast.error('Please select a date.');
      return;
    }

    setSavingOverride(true);
    try {
      const res = await fetch('/api/doctors/me/schedule', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: blockDate,
          isBlocked: true,
          reason: blockReason || 'Vacation/Leave',
          startTime: '00:00',
          endTime: '00:00',
        }),
      });

      if (!res.ok) throw new Error('Failed to save override');

      toast.success('Date blocked off successfully.');
      setBlockDate('');
      setBlockReason('');
      loadScheduleData();
    } catch {
      toast.error('Could not save block-off override.');
    } finally {
      setSavingOverride(false);
    }
  };

  const handleSelectDayToEdit = (day: string) => {
    setEditDay(day);
    const existing = schedules.find((s) => s.dayOfWeek === day);
    if (existing) {
      setStartTime(existing.startTime);
      setEndTime(existing.endTime);
      setSlotDuration(existing.slotDuration.toString());
      setIsActive(existing.isActive);
    } else {
      setStartTime('10:00');
      setEndTime('17:00');
      setSlotDuration('30');
      setIsActive(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-2">
        <Loader2 className="size-8 animate-spin text-teal-600" />
        <p className="text-sm text-slate-500 font-medium">Loading schedule manager...</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-12 items-start max-w-5xl mx-auto">
      {/* Weekly Schedule list + Edit (Left) */}
      <div className="md:col-span-7 space-y-6">
        <Card className="border-0 shadow-lg bg-white rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="size-5 text-teal-600" />
              Weekly Consultation Hours
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Configure your standard working hours for each day of the week
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Standard list of slots */}
            <div className="space-y-3">
              {['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'].map((day) => {
                const slot = schedules.find((s) => s.dayOfWeek === day);
                const isSelected = editDay === day;
                return (
                  <div
                    key={day}
                    onClick={() => handleSelectDayToEdit(day)}
                    className={`flex items-center justify-between p-3.5 border rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/30'
                        : 'border-slate-100 bg-white hover:border-slate-200'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800 capitalize">
                        {day.toLowerCase()}
                      </span>
                      {slot && slot.isActive ? (
                        <p className="text-xs text-slate-500 mt-1">
                          {slot.startTime} - {slot.endTime} ({slot.slotDuration} min slots)
                        </p>
                      ) : (
                        <p className="text-xs text-red-500 mt-1">Unavailable / Closed</p>
                      )}
                    </div>
                    {slot && slot.isActive ? (
                      <span className="size-2.5 rounded-full bg-emerald-500" />
                    ) : (
                      <span className="size-2.5 rounded-full bg-slate-300" />
                    )}
                  </div>
                );
              })}
            </div>

            <Separator />

            {/* Edit hours form */}
            <form onSubmit={handleSaveWeeklySlot} className="space-y-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Edit working hours for <span className="text-teal-600 capitalize">{editDay.toLowerCase()}</span>
              </h4>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="start" className="text-xs font-semibold text-slate-700">Start Time</Label>
                  <Input
                    id="start"
                    type="time"
                    className="rounded-lg border-slate-200"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end" className="text-xs font-semibold text-slate-700">End Time</Label>
                  <Input
                    id="end"
                    type="time"
                    className="rounded-lg border-slate-200"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 items-center">
                <div className="space-y-2">
                  <Label htmlFor="duration" className="text-xs font-semibold text-slate-700">Slot Duration</Label>
                  <Select value={slotDuration} onValueChange={(val) => setSlotDuration(val || '30')}>
                    <SelectTrigger className="rounded-lg border-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="20">20 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-3 mt-6">
                  <Switch
                    checked={isActive}
                    onCheckedChange={setIsActive}
                  />
                  <Label className="text-xs font-semibold text-slate-700">Accept consultations on this day</Label>
                </div>
              </div>

              <Button
                type="submit"
                disabled={savingSlot}
                className="w-full gap-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-5 text-xs font-semibold mt-4 shadow-sm"
              >
                {savingSlot ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                Save Weekly Template
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Date overrides / Block-offs (Right) */}
      <div className="md:col-span-5 space-y-6">
        {/* Block off date form */}
        <Card className="border-0 shadow-lg bg-white rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="size-5 text-teal-600" />
              Block Off Calendar
            </CardTitle>
            <CardDescription className="text-xs text-slate-400">
              Set specific dates as unavailable (vacation, leave, emergency)
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSaveOverride} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="block_date" className="text-xs font-semibold text-slate-700">Date to Block *</Label>
                <Input
                  id="block_date"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="rounded-lg border-slate-200"
                  value={blockDate}
                  onChange={(e) => setBlockDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="block_reason" className="text-xs font-semibold text-slate-700">Reason / Notes</Label>
                <Input
                  id="block_reason"
                  placeholder="e.g. Leave, attending conference"
                  className="rounded-lg border-slate-200"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                />
              </div>

              <Button
                type="submit"
                disabled={savingOverride}
                className="w-full gap-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg py-5 text-xs font-semibold shadow-sm"
              >
                {savingOverride ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
                Add Block-off Override
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Existing overrides list */}
        <Card className="border-0 shadow-lg bg-white rounded-2xl">
          <CardHeader>
            <CardTitle className="text-sm font-bold text-slate-900">Upcoming blocked dates</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {overrides.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400">No upcoming blocked dates recorded.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {overrides.map((o) => (
                  <div key={o.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-bold text-slate-800">{formatDate(o.date)}</p>
                      <p className="text-slate-400 mt-0.5">{o.reason || 'Blocked'}</p>
                    </div>
                    <Badge variant="destructive" className="text-[10px] shrink-0">
                      Closed
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
