import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Sparkles, Building, Heart } from 'lucide-react';
import { FormInput } from '../components/common/FormInput';
import { Button } from '../components/common/Button';
import { ErrorAlert } from '../components/common/ErrorAlert';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validatePassword } from '../utils/validators';

export const LoginPage = () => {
  const { login, switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');

  const redirectAfterLogin = (role) => {
    const from = location.state?.from?.pathname;
    if (from) {
      navigate(from, { replace: true });
    } else if (role === 'CREATOR') {
      navigate('/dashboard/creator');
    } else {
      navigate('/dashboard/backer');
    }
  };

  const handleQuickDemo = (role) => {
    const user = switchDemoRole(role);
    redirectAfterLogin(user.role);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    const emailErr = validateEmail(email);
    if (emailErr) newErrors.email = emailErr;

    const passErr = validatePassword(password);
    if (passErr) newErrors.password = passErr;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setGeneralError('');

    try {
      const user = await login(email, password);
      redirectAfterLogin(user.role);
    } catch (err) {
      setGeneralError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome back</h2>
        <p className="text-xs text-slate-500 mt-1">Sign in to your VentureSeed portfolio or creator dashboard</p>
      </div>

      {generalError && (
        <ErrorAlert message={generalError} onDismiss={() => setGeneralError('')} className="mb-5" />
      )}

      {/* 1-Click Fast Demo Login Buttons */}
      <div className="mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
        <div className="text-xs font-semibold text-slate-600 mb-2.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span>Quick 1-Click Demo Login:</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleQuickDemo('creator')}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-teal-500 hover:bg-teal-50/50 text-left transition-all group"
          >
            <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100">
              <Building className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 leading-tight">Creator</p>
              <p className="text-[10px] text-slate-400 truncate">Arjun Verma</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleQuickDemo('backer')}
            className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-teal-500 hover:bg-teal-50/50 text-left transition-all group"
          >
            <div className="p-1.5 rounded-lg bg-teal-50 text-teal-600 group-hover:bg-teal-100">
              <Heart className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 leading-tight">Backer</p>
              <p className="text-[10px] text-slate-400 truncate">Priya Sharma</p>
            </div>
          </button>
        </div>
      </div>

      <div className="relative my-4 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <span className="relative bg-white px-3 text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
          Or sign in with email
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <FormInput
          label="Email Address"
          type="email"
          name="email"
          icon={Mail}
          placeholder="e.g. creator@ventureseed.io"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
          }}
          error={errors.email}
          required
        />

        {/* Password */}
        <FormInput
          label="Password"
          type="password"
          name="password"
          icon={Lock}
          placeholder="••••••••"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
          }}
          error={errors.password}
          required
        />

        {/* Remember / Forgot */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="rounded text-teal-600 focus:ring-teal-500 cursor-pointer"
            />
            <span>Remember me</span>
          </label>
          <span className="text-slate-400 hover:text-teal-600 cursor-pointer">
            Forgot password?
          </span>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full mt-2"
          loading={loading}
          icon={ArrowRight}
        >
          Sign In
        </Button>
      </form>

      {/* Footer register link */}
      <div className="mt-6 text-center text-xs text-slate-500 pt-4 border-t border-slate-100">
        Don't have an account yet?{' '}
        <Link to="/register" className="font-semibold text-teal-600 hover:text-teal-700">
          Sign up for free
        </Link>
      </div>
    </div>
  );
};
