import React from 'react';

const VARIANTS = {
  // Statuses
  ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  PAUSED: 'bg-amber-50 text-amber-700 border-amber-200/80',
  CLOSED: 'bg-slate-100 text-slate-700 border-slate-200',
  DRAFT: 'bg-blue-50 text-blue-700 border-blue-200',
  COMPLETED: 'bg-teal-50 text-teal-800 border-teal-200',
  PENDING: 'bg-yellow-50 text-yellow-800 border-yellow-200',
  FAILED: 'bg-rose-50 text-rose-700 border-rose-200',

  // Roles
  CREATOR: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  BACKER: 'bg-teal-50 text-teal-700 border-teal-200',

  // Categories & generic
  teal: 'bg-teal-50 text-teal-700 border-teal-200',
  navy: 'bg-slate-900 text-slate-100 border-slate-800',
  slate: 'bg-slate-100 text-slate-800 border-slate-200',
};

export const Badge = ({ children, variant = 'slate', size = 'md', className = '' }) => {
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-medium';
  const colorClass = VARIANTS[variant] || VARIANTS.slate;

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border transition-colors ${sizeClass} ${colorClass} ${className}`}
    >
      {children}
    </span>
  );
};
