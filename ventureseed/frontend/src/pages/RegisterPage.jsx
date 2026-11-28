import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Sparkles, Building, Heart, ArrowRight } from 'lucide-react';
import { FormInput } from '../components/common/FormInput';
import { Button } from '../components/common/Button';
import { ErrorAlert } from '../components/common/ErrorAlert';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validatePassword, validateUsername } from '../utils/validators';

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    role: 'BACKER', // 'CREATOR' or 'BACKER'
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setGeneralError('');
  };

  const handleRoleSelect = (role) => {
    setFormData((prev) => ({ ...prev, role }));
  };

  const fillQuickDemo = (role) => {
    if (role === 'CREATOR') {
      setFormData({
        fullName: 'Vikram Malhotra',
        username: 'vikram_m',
        email: 'vikram.m@ventureseed.io',
        password: 'password123',
        role: 'CREATOR',
      });
    } else {
      setFormData({
        fullName: 'Sunita Reddy',
        username: 'sunita_reddy',
        email: 'sunita.r@ventureseed.io',
        password: 'password123',
        role: 'BACKER',
      });
    }
    setErrors({});
    setGeneralError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    const usernameErr = validateUsername(formData.username);
    if (usernameErr) newErrors.username = usernameErr;

    const emailErr = validateEmail(formData.email);
    if (emailErr) newErrors.email = emailErr;

    const passwordErr = validatePassword(formData.password);
    if (passwordErr) newErrors.password = passwordErr;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setGeneralError('');

    try {
      const user = await register(formData);
      if (user.role === 'CREATOR') {
        navigate('/dashboard/creator');
      } else {
        navigate('/dashboard/backer');
      }
    } catch (err) {
      setGeneralError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Create your account</h2>
        <p className="text-xs text-slate-500 mt-1">
          Join VentureSeed to back ideas or raise milestone funding in INR (₹)
        </p>
      </div>

      {generalError && (
        <ErrorAlert message={generalError} onDismiss={() => setGeneralError('')} className="mb-5" />
      )}

      {/* Demo Auto-fill Helper */}
      <div className="mb-5 p-3 rounded-2xl bg-teal-50/70 border border-teal-200/60 flex items-center justify-between text-xs">
        <span className="text-teal-900 font-medium flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-teal-600" /> Auto-fill sample data:
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => fillQuickDemo('CREATOR')}
            className="text-[11px] font-semibold text-teal-700 bg-white hover:bg-teal-100 px-2.5 py-1 rounded-lg border border-teal-200 shadow-xs"
          >
            Creator
          </button>
          <button
            type="button"
            onClick={() => fillQuickDemo('BACKER')}
            className="text-[11px] font-semibold text-teal-700 bg-white hover:bg-teal-100 px-2.5 py-1 rounded-lg border border-teal-200 shadow-xs"
          >
            Backer
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role Selector */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            I am joining as a <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleRoleSelect('BACKER')}
              className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                formData.role === 'BACKER'
                  ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <Heart className={`w-4 h-4 ${formData.role === 'BACKER' ? 'text-teal-600' : 'text-slate-400'}`} />
                <span className="text-[10px] font-bold uppercase text-teal-700 bg-teal-100 px-1.5 py-0.5 rounded">
                  Investor
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Backer</p>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                  Fund curated startups & receive rewards
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleRoleSelect('CREATOR')}
              className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                formData.role === 'CREATOR'
                  ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <Building className={`w-4 h-4 ${formData.role === 'CREATOR' ? 'text-teal-600' : 'text-slate-400'}`} />
                <span className="text-[10px] font-bold uppercase text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded">
                  Founder
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Creator</p>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                  Raise capital & manage campaigns
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Full Name */}
        <FormInput
          label="Full Name"
          name="fullName"
          icon={User}
          placeholder="e.g. Vikram Malhotra"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
          required
        />

        {/* Username */}
        <FormInput
          label="Username"
          name="username"
          placeholder="e.g. vikram_m"
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
          required
        />

        {/* Email */}
        <FormInput
          label="Email Address"
          name="email"
          type="email"
          icon={Mail}
          placeholder="name@domain.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />

        {/* Password */}
        <FormInput
          label="Password"
          name="password"
          type="password"
          icon={Lock}
          placeholder="At least 6 characters"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          required
        />

        {/* Submit Button */}
        <Button
          type="submit"
          variant="teal"
          className="w-full mt-2"
          loading={loading}
          icon={ArrowRight}
        >
          Create Account
        </Button>
      </form>

      {/* Footer login prompt */}
      <div className="mt-6 text-center text-xs text-slate-500 pt-4 border-t border-slate-100">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-teal-600 hover:text-teal-700">
          Log in here
        </Link>
      </div>
    </div>
  );
};
