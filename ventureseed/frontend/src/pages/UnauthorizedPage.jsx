import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, LogIn } from 'lucide-react';
import { Button } from '../components/common/Button';

export const UnauthorizedPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-card">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 border border-amber-200">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
          401 — Authentication Required
        </span>
        <h2 className="text-2xl font-bold text-slate-900 mt-1 mb-2">
          Sign In to Access this Area
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed mb-6">
          This dashboard requires an active VentureSeed account. You can log in using our demo accounts with one click.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="secondary"
            size="md"
            icon={ArrowLeft}
            onClick={() => navigate('/')}
            className="flex-1"
          >
            Home
          </Button>
          <Button
            variant="teal"
            size="md"
            icon={LogIn}
            onClick={() => navigate('/login')}
            className="flex-1"
          >
            Sign In Now
          </Button>
        </div>
      </div>
    </div>
  );
};
