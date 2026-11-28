import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, ArrowLeft, RefreshCw, LayoutDashboard } from 'lucide-react';
import { Button } from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';

export const AccessDeniedPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isCreator, switchDemoRole } = useAuth();

  const requiredRole = location.state?.requiredRole || (isCreator ? 'BACKER' : 'CREATOR');

  const handleSwitchAndProceed = () => {
    const target = requiredRole.toLowerCase();
    switchDemoRole(target);
    if (target === 'creator') {
      navigate('/dashboard/creator');
    } else {
      navigate('/dashboard/backer');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-card">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4 border border-rose-200">
          <Lock className="w-8 h-8" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
          403 — Access Denied
        </span>
        <h2 className="text-2xl font-bold text-slate-900 mt-1 mb-2">
          Restricted to {requiredRole} Accounts
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed mb-6">
          You are currently signed in as a <strong className="text-slate-800">{user?.role}</strong> ({user?.name}). This section requires a <strong className="text-slate-800">{requiredRole}</strong> account.
        </p>

        <div className="space-y-3">
          <Button
            variant="teal"
            size="md"
            icon={RefreshCw}
            onClick={handleSwitchAndProceed}
            className="w-full"
          >
            Switch to {requiredRole} Mode (Demo)
          </Button>

          <Button
            variant="secondary"
            size="md"
            icon={LayoutDashboard}
            onClick={() => navigate(isCreator ? '/dashboard/creator' : '/dashboard/backer')}
            className="w-full"
          >
            Return to My Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};
