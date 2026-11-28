import React, { useState } from 'react';
import {
  User,
  Mail,
  MapPin,
  Shield,
  RefreshCw,
  CheckCircle2,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { FormInput } from '../components/common/FormInput';
import { Badge } from '../components/common/Badge';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';

export const ProfilePage = () => {
  const { user, isCreator, isBacker, switchDemoRole, updateProfile } = useAuth();
  const { notifySuccess } = useNotification();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || 'Bengaluru, India',
    title: user?.title || 'Fintech Founder & Systems Architect',
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      updateProfile(formData);
      setSaving(false);
    }, 400);
  };

  const handleRoleToggle = () => {
    const target = isCreator ? 'backer' : 'creator';
    switchDemoRole(target);
    // Refresh form data
    setTimeout(() => {
      const refreshed = target === 'creator' ? 'Arjun Verma' : 'Priya Sharma';
      setFormData((prev) => ({ ...prev, name: refreshed }));
    }, 100);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Profile & Account Preferences
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage your identity, role permissions, and investor credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Card: Avatar & Role Switcher */}
        <div className="md:col-span-4 space-y-6">
          <Card className="p-6 text-center border border-slate-200">
            <div className="relative inline-block mx-auto mb-4">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'}
                alt={user?.name}
                className="w-24 h-24 rounded-3xl object-cover border-4 border-white shadow-card mx-auto"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white" />
            </div>

            <h3 className="text-base font-bold text-slate-900">{user?.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">@{user?.username || 'user'}</p>

            <div className="mt-3 flex justify-center">
              <Badge variant={user?.role} size="md">
                {user?.role} ACCOUNT
              </Badge>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500 space-y-2 text-left">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span className="truncate">{user?.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{formData.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Member since {user?.joinedDate || '2026'}</span>
              </div>
            </div>
          </Card>

          {/* Quick Demo Switcher Card */}
          <Card className="p-5 bg-teal-50/60 border border-teal-200/80">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800 mb-2">
              <Sparkles className="w-4 h-4 text-teal-600" /> Interactive Role Switcher
            </div>
            <p className="text-xs text-teal-950/80 leading-relaxed mb-4">
              Current active role is <strong>{user?.role}</strong>. You can switch between Creator and Backer modes at any time to test both dashboards.
            </p>
            <Button
              variant="teal"
              size="sm"
              icon={RefreshCw}
              onClick={handleRoleToggle}
              className="w-full"
            >
              Switch to {isCreator ? 'Backer (Priya)' : 'Creator (Arjun)'}
            </Button>
          </Card>
        </div>

        {/* Right Card: Edit Details Form */}
        <div className="md:col-span-8">
          <Card className="p-6 sm:p-8 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-5 pb-3 border-b border-slate-100">
              Personal Information
            </h3>

            <form onSubmit={handleSave} className="space-y-5">
              <FormInput
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <FormInput
                label="Professional Headline / Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Serial Founder, Agritech Enthusiast"
              />

              <FormInput
                label="City / Location"
                name="location"
                icon={MapPin}
                value={formData.location}
                onChange={handleChange}
              />

              <FormInput
                label="Bio & Angel Thesis"
                name="bio"
                type="textarea"
                rows={4}
                value={formData.bio}
                onChange={handleChange}
                helperText="Share your background, achievements, and vision."
              />

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <Button variant="teal" type="submit" loading={saving} icon={CheckCircle2}>
                  Save Profile Changes
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
