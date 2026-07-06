'use client';

import { useState, useEffect } from 'react';
import {
  Bell,
  CheckCircle2,
  Calendar,
  MessageSquare,
  Clock,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate } from '@/lib/utils';
import { toast } from 'sonner';

type Notification = {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);

  async function loadNotifications() {
    try {
      const res = await fetch('/api/notifications');
      if (!res.ok) throw new Error('Failed to load notifications');
      const data = await res.json();
      setNotifications(data.notifications || []);
    } catch {
      toast.error('Failed to load notifications.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkAllRead = async () => {
    setMarking(true);
    try {
      const res = await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}), // Empty payload marks all as read
      });

      if (!res.ok) throw new Error('Failed to mark read');

      toast.success('All notifications marked as read.');
      loadNotifications(); // Refresh list
    } catch {
      toast.error('Could not update notifications status.');
    } finally {
      setMarking(false);
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'APPOINTMENT_CREATED':
      case 'APPOINTMENT_CONFIRMED':
      case 'APPOINTMENT_CANCELLED':
      case 'APPOINTMENT_COMPLETED':
        return <Calendar className="size-5 text-teal-600" />;
      case 'MESSAGE_RECEIVED':
        return <MessageSquare className="size-5 text-blue-600" />;
      default:
        return <Bell className="size-5 text-slate-500" />;
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Notifications</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage your digital account alert flags</p>
        </div>
        {unreadCount > 0 && (
          <Button
            variant="outline"
            disabled={marking}
            onClick={handleMarkAllRead}
            className="text-xs border-slate-200 text-teal-700 hover:bg-teal-50"
          >
            Mark all as read
          </Button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-20 rounded-xl" />
          <Skeleton className="h-20 rounded-xl" />
          <Skeleton className="h-20 rounded-xl" />
        </div>
      ) : notifications.length === 0 ? (
        <Card className="border-0 shadow-sm rounded-xl bg-white text-center py-16">
          <CardContent className="space-y-3">
            <Bell className="size-12 mx-auto text-slate-200" />
            <h3 className="text-sm font-bold text-slate-900">No Notifications</h3>
            <p className="text-xs text-slate-400">
              You are completely caught up! We will alert you here on scheduling updates.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <Card
              key={n.id}
              className={`border border-slate-100 shadow-sm rounded-xl overflow-hidden bg-white transition-all ${
                !n.isRead ? 'border-l-4 border-l-teal-500' : ''
              }`}
            >
              <CardContent className="p-5 flex items-start gap-4">
                <div className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                  !n.isRead ? 'bg-teal-50 text-teal-600' : 'bg-slate-50 text-slate-400'
                }`}>
                  {getIcon(n.type)}
                </div>
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className={`text-sm font-bold text-slate-900 truncate ${!n.isRead ? 'font-bold' : 'font-semibold'}`}>
                      {n.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
                      {formatDate(n.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {n.message}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
