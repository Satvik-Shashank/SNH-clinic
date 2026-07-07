'use client';

import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { CLINIC_INFO } from '@/lib/utils';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to submit form');

      setSuccess(true);
      toast.success('Your message has been sent successfully!');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-teal-700 via-teal-600 to-teal-800 py-16 md:py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm mb-5">
            <Mail className="size-7" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-teal-100">
            Have questions or need assistance? Reach out to our team.
          </p>
        </div>
      </section>

      {/* ── Main Layout ── */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Emergency Alert Banner */}
          <div className="mb-10 rounded-2xl border border-red-200 bg-red-50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-red-100 text-red-600 shrink-0">
                <AlertCircle className="size-5" />
              </div>
              <div>
                <h3 className="font-bold text-red-900 text-base">24/7 Medical Emergency</h3>
                <p className="text-sm text-red-700 mt-0.5">Please call our helpline directly for immediate assistance.</p>
              </div>
            </div>
            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-red-700 transition-colors w-full sm:w-auto justify-center"
            >
              <Phone className="size-4" />
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <Card className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
                <CardHeader className="bg-slate-900 text-white p-6">
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <MessageSquare className="size-5 text-teal-400" />
                    Send a Message
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {success ? (
                    <div className="text-center py-8">
                      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4">
                        <CheckCircle2 className="size-8" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">Message Sent!</h3>
                      <p className="text-sm text-slate-500 mt-2">
                        Thank you for reaching out. We will get back to you shortly.
                      </p>
                      <Button
                        className="mt-6 bg-teal-600 hover:bg-teal-700 text-white"
                        onClick={() => setSuccess(false)}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-slate-700 font-medium">Name <span className="text-red-500">*</span></Label>
                          <Input
                            id="name"
                            required
                            placeholder="Enter your name"
                            className="rounded-lg border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-slate-700 font-medium">Email <span className="text-red-500">*</span></Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            placeholder="Enter your email address"
                            className="rounded-lg border-slate-200 focus:border-teal-500"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-slate-700 font-medium">Phone Number</Label>
                          <Input
                            id="phone"
                            placeholder="Enter your phone number"
                            className="rounded-lg border-slate-200 focus:border-teal-500"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject" className="text-slate-700 font-medium">Subject</Label>
                          <Input
                            id="subject"
                            placeholder="Enter the subject"
                            className="rounded-lg border-slate-200 focus:border-teal-500"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-slate-700 font-medium">Message <span className="text-red-500">*</span></Label>
                        <Textarea
                          id="message"
                          required
                          placeholder="How can we help you?"
                          rows={5}
                          className="rounded-lg border-slate-200 focus:border-teal-500 min-h-[120px]"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full gap-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-5 text-sm font-semibold mt-4 shadow-sm"
                      >
                        {loading ? 'Sending...' : 'Send Message'}
                        <Send className="size-4" />
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="border-0 shadow-lg rounded-2xl bg-white">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-slate-900">Clinic Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Address</h4>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{CLINIC_INFO.fullAddress}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                      <Phone className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Phone</h4>
                      <p className="text-sm text-slate-500 mt-1">{CLINIC_INFO.phoneDisplay}</p>
                      <p className="text-xs text-slate-400 mt-0.5">Emergency lines available 24/7</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                      <Mail className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Email</h4>
                      <p className="text-sm text-slate-500 mt-1">{CLINIC_INFO.email}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                      <Clock className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Hours of Operation</h4>
                      <p className="text-sm text-slate-500 mt-1">Please refer to the doctor details for specific consultation timings.</p>
                      <Badge className="mt-2 bg-teal-50 text-teal-700 border border-teal-200">Confirmation-Based Slots</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Embed Card */}
              <Card className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
                <div className="h-[250px] w-full">
                  <iframe
                    title="Sireesha Nursing Home Location Map"
                    src={CLINIC_INFO.googleMapsEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                  />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
