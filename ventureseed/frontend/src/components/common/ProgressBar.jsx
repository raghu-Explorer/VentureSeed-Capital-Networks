import React from 'react';

export const ProgressBar = ({
  percentage = 0,
  size = 'md',
  showLabel = false,
  color = 'teal',
  className = '',
}) => {
  const clampedPercent = Math.min(Math.max(percentage, 0), 100);

  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  }[size] || 'h-2.5';

  const colorStyles = {
    teal: 'bg-gradient-to-r from-teal-500 to-emerald-500',
    blue: 'bg-gradient-to-r from-cyan-500 to-blue-600',
    amber: 'bg-gradient-to-r from-amber-400 to-orange-500',
  }[color] || 'bg-gradient-to-r from-teal-500 to-emerald-500';

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-1.5">
          <span>Progress</span>
          <span className="text-teal-700">{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${heightClass}`}>
        <div
          className={`${heightClass} ${colorStyles} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${clampedPercent}%` }}
        />
      </div>
    </div>
  );
};
