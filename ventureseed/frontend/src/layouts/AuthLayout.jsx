import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sprout, ShieldCheck, ArrowLeft } from 'lucide-react';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-between relative overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar */}
      <header className="p-6 flex items-center justify-between relative z-10">
        <Link to="/" className="flex items-center gap-2.5 text-white group">
          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-slate-950 font-bold group-hover:scale-105 transition-transform">
            <Sprout className="w-5 h-5 text-slate-950" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Venture<span className="text-teal-400">Seed</span>
          </span>
        </Link>

        <Link
          to="/"
          className="text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Platform
        </Link>
      </header>

      {/* Auth Form Center Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 relative z-10">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>

      {/* Footer Disclaimer */}
      <footer className="p-6 text-center text-xs text-slate-400 relative z-10">
        <div className="flex items-center justify-center gap-2 mb-1">
          <ShieldCheck className="w-4 h-4 text-teal-400" />
          <span>Demo Interactive Authentication • No Real Banking Credentials Required</span>
        </div>
        <p className="text-[11px] text-slate-400">© {new Date().getFullYear()} VentureSeed Technologies India.</p>
      </footer>
    </div>
  );
};
