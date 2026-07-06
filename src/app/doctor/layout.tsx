'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Calendar,
  MessageSquare,
  Clock,
  LogOut,
  Menu,
  Stethoscope,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const SIDEBAR_ITEMS = [
  { href: '/doctor', label: 'Overview', icon: LayoutDashboard },
  { href: '/doctor/appointments', label: 'Appointments', icon: Calendar },
  { href: '/doctor/schedule', label: 'Schedule Manager', icon: Clock },
  { href: '/doctor/messages', label: 'Messages', icon: MessageSquare },
] as const;

export default function DoctorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<{ firstName: string; lastName: string; role: string } | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('snh_user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      if (parsed.role !== 'DOCTOR') {
        toast.error('Access Denied. Only doctors are authorized to access this portal.');
        router.push('/login');
      } else {
        setUser(parsed);
      }
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (!res.ok) throw new Error('Logout failed');
      
      localStorage.removeItem('snh_user');
      toast.success('Logged out successfully');
      router.push('/login');
      router.refresh();
    } catch {
      toast.error('Logout failed. Please try again.');
    }
  };

  if (!user) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-2">
          <Stethoscope className="size-8 animate-pulse text-teal-600" />
          <p className="text-sm font-medium text-slate-500">Loading Doctor Portal...</p>
        </div>
      </div>
    );
  }

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-slate-900 text-white">
      {/* Header */}
      <div className="flex h-16 items-center gap-2 border-b border-slate-800 px-6">
        <Stethoscope className="size-6 text-teal-400" />
        <span className="font-bold text-lg tracking-tight">Doctor Portal</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-4 py-6">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              )}
            >
              <Icon className="size-5 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="border-t border-slate-800 p-4">
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-teal-500/10 text-teal-400 font-bold">
            DR
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              Dr. {user.firstName} {user.lastName}
            </p>
            <p className="truncate text-xs text-slate-500 capitalize">Specialist</p>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start gap-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white px-2 py-6 text-sm font-medium mt-2"
        >
          <LogOut className="size-5" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block border-r border-slate-800">
        <SidebarContent />
      </aside>

      {/* Workspace */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center border-b border-slate-200 bg-white px-4 lg:px-8 shrink-0">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0 border-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>
          <h1 className="text-lg font-bold text-slate-900 ml-2 lg:ml-0 capitalize">
            {pathname.split('/').pop() || 'Overview'}
          </h1>
        </header>

        {/* Scroll Workspace */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
