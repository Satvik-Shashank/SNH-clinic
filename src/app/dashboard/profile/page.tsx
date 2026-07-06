'use client';

import { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Heart,
  ShieldAlert,
  Loader2,
  Save,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  patient: {
    dateOfBirth?: string;
    gender?: 'MALE' | 'FEMALE' | 'OTHER';
    bloodGroup?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
  };
};

export default function ProfilePage() {
  const [formData, setFormData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await fetch('/api/users/me');
        if (!res.ok) throw new Error('Failed to load profile');
        const data = await res.json();
        
        // Ensure nesting is safe
        const profile = data.user;
        if (!profile.patient) {
          profile.patient = {};
        }
        
        // Format DOB as YYYY-MM-DD
        if (profile.patient.dateOfBirth) {
          profile.patient.dateOfBirth = profile.patient.dateOfBirth.split('T')[0];
        }

        setFormData(profile);
      } catch {
        toast.error('Failed to load your profile details.');
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    setSaving(true);
    try {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        dateOfBirth: formData.patient.dateOfBirth || undefined,
        gender: formData.patient.gender || undefined,
        bloodGroup: formData.patient.bloodGroup || undefined,
        address: formData.patient.address || undefined,
        city: formData.patient.city || undefined,
        state: formData.patient.state || undefined,
        pincode: formData.patient.pincode || undefined,
        emergencyContactName: formData.patient.emergencyContactName || undefined,
        emergencyContactPhone: formData.patient.emergencyContactPhone || undefined,
      };

      const res = await fetch('/api/users/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save profile');

      // Update localStorage user name
      const localUser = localStorage.getItem('snh_user');
      if (localUser) {
        const parsed = JSON.parse(localUser);
        parsed.firstName = formData.firstName;
        parsed.lastName = formData.lastName;
        localStorage.setItem('snh_user', JSON.stringify(parsed));
      }

      toast.success('Profile saved successfully!');
    } catch (err: any) {
      toast.error(err.message || 'Could not save profile details.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !formData) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-2">
        <Loader2 className="size-8 animate-spin text-teal-600" />
        <p className="text-sm text-slate-500 font-medium">Loading profile details...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
        <CardHeader className="bg-slate-900 text-white p-6">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <User className="size-5 text-teal-400" />
            My Profile
          </CardTitle>
          <CardDescription className="text-slate-400 text-xs mt-1">
            Update your personal coordinates and clinical emergency files
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Primary Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <User className="size-4 text-teal-600" />
                Personal Details
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="first" className="text-xs font-semibold text-slate-700">First Name *</Label>
                  <Input
                    id="first"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last" className="text-xs font-semibold text-slate-700">Last Name *</Label>
                  <Input
                    id="last"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-xs font-semibold text-slate-700">Phone Number *</Label>
                  <Input
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-semibold text-slate-700">Email Address (Read-only)</Label>
                  <Input
                    id="email"
                    type="email"
                    disabled
                    value={formData.email}
                    className="rounded-lg border-slate-200 bg-slate-50 text-slate-400"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="dob" className="text-xs font-semibold text-slate-700">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={formData.patient.dateOfBirth || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        patient: { ...formData.patient, dateOfBirth: e.target.value },
                      })
                    }
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender" className="text-xs font-semibold text-slate-700">Gender</Label>
                  <Select
                    value={formData.patient.gender || ''}
                    onValueChange={(val) =>
                      setFormData({
                        ...formData,
                        patient: { ...formData.patient, gender: val as any },
                      })
                    }
                  >
                    <SelectTrigger className="rounded-lg border-slate-200 focus:border-teal-500">
                      <SelectValue placeholder="Select Gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MALE">Male</SelectItem>
                      <SelectItem value="FEMALE">Female</SelectItem>
                      <SelectItem value="OTHER">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            {/* Health Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Heart className="size-4 text-teal-600" />
                Clinical Information
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="blood" className="text-xs font-semibold text-slate-700">Blood Group</Label>
                  <Input
                    id="blood"
                    placeholder="e.g. O+, A-, B+"
                    value={formData.patient.bloodGroup || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        patient: { ...formData.patient, bloodGroup: e.target.value },
                      })
                    }
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Contact Coordinates */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="size-4 text-teal-600" />
                Contact Address
              </h3>
              <div className="space-y-2">
                <Label htmlFor="address" className="text-xs font-semibold text-slate-700">Street Address</Label>
                <Input
                  id="address"
                  placeholder="Door No, Building Name, Street"
                  value={formData.patient.address || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      patient: { ...formData.patient, address: e.target.value },
                    })
                  }
                  className="rounded-lg border-slate-200 focus:border-teal-500"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="city" className="text-xs font-semibold text-slate-700">City</Label>
                  <Input
                    id="city"
                    placeholder="Hyderabad"
                    value={formData.patient.city || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        patient: { ...formData.patient, city: e.target.value },
                      })
                    }
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state" className="text-xs font-semibold text-slate-700">State</Label>
                  <Input
                    id="state"
                    placeholder="Telangana"
                    value={formData.patient.state || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        patient: { ...formData.patient, state: e.target.value },
                      })
                    }
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode" className="text-xs font-semibold text-slate-700">Pincode</Label>
                  <Input
                    id="pincode"
                    placeholder="500050"
                    value={formData.patient.pincode || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        patient: { ...formData.patient, pincode: e.target.value },
                      })
                    }
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Emergency Contacts */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="size-4 text-red-600" />
                Emergency Contact File
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="em_name" className="text-xs font-semibold text-slate-700">Contact Name</Label>
                  <Input
                    id="em_name"
                    placeholder="Name of relative/friend"
                    value={formData.patient.emergencyContactName || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        patient: { ...formData.patient, emergencyContactName: e.target.value },
                      })
                    }
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="em_phone" className="text-xs font-semibold text-slate-700">Contact Phone</Label>
                  <Input
                    id="em_phone"
                    placeholder="Contact number"
                    value={formData.patient.emergencyContactPhone || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        patient: { ...formData.patient, emergencyContactPhone: e.target.value },
                      })
                    }
                    className="rounded-lg border-slate-200 focus:border-teal-500"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={saving}
              className="w-full gap-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-6 text-sm font-semibold shadow-md flex items-center justify-center mt-6"
            >
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  Save Profile Details
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
