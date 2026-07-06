'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Stethoscope, Mail, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { CLINIC_INFO } from '@/lib/utils';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Password reset request failed');
      }

      setSuccess(true);
      toast.success('Password reset link sent to your email.');
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong. Please check your email and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-0 shadow-xl rounded-2xl overflow-hidden bg-white">
        <CardHeader className="bg-slate-900 text-white text-center pb-8 pt-8 space-y-2">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
            <Stethoscope className="size-6" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold">Reset Password</CardTitle>
            <CardDescription className="text-slate-400 text-xs">
              Request a secure password recovery link
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          {success ? (
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="size-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Request Received</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                If the email address <strong>{email}</strong> is registered on our platform, you will receive a secure password reset link shortly.
              </p>
              <div className="pt-4">
                <Link href="/login">
                  <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg py-5 text-sm font-semibold">
                    Return to Login
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 font-medium">Registered Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 size-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    required
                    className="rounded-lg pl-10 border-slate-200 focus:border-teal-500 py-6"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-6 text-sm font-semibold shadow-md mt-6 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending Request...
                  </>
                ) : (
                  'Send Reset Link'
                )}
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex items-center justify-center text-sm text-slate-600">
          <Link href="/login" className="font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1.5">
            <ArrowLeft className="size-4" />
            Back to login
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
