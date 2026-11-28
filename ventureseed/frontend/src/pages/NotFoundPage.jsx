import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-card">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mx-auto mb-4 border border-slate-200">
          <Compass className="w-8 h-8 text-teal-600" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          404 — Page Not Found
        </span>
        <h2 className="text-2xl font-bold text-slate-900 mt-1 mb-2">
          Lost in Capital Orbit?
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed mb-6">
          The page or campaign you requested doesn't exist or may have been archived.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="secondary"
            size="md"
            icon={ArrowLeft}
            onClick={() => navigate(-1)}
            className="flex-1"
          >
            Go Back
          </Button>
          <Button
            variant="teal"
            size="md"
            icon={Home}
            onClick={() => navigate('/')}
            className="flex-1"
          >
            Return Home
          </Button>
        </div>
      </div>
    </div>
  );
};
