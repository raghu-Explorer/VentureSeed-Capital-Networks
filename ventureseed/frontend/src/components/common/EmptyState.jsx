import React from 'react';
import { FolderSearch } from 'lucide-react';
import { Button } from './Button';

export const EmptyState = ({
  icon: Icon = FolderSearch,
  title = 'No items found',
  description = 'There are no records matching your current criteria.',
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 ${className}`}
    >
      <div className="rounded-2xl bg-white p-3.5 shadow-subtle border border-slate-200/80 mb-4 text-slate-400">
        <Icon className="w-8 h-8 text-teal-600" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="max-w-sm text-sm text-slate-500 mb-5">{description}</p>
      {actionLabel && onAction && (
        <Button variant="teal" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
