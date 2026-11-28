import React from 'react';

export const Card = ({
  children,
  className = '',
  hoverEffect = false,
  bordered = true,
  onClick,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl transition-all duration-200 ${
        bordered ? 'border border-slate-200/90' : ''
      } ${
        hoverEffect
          ? 'hover:shadow-card hover:-translate-y-0.5 hover:border-slate-300 cursor-pointer'
          : 'shadow-subtle'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
