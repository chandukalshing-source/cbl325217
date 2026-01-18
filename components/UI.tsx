
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'outline' | 'danger';
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  size = 'md',
  className = '',
  ...props 
}) => {
  const variants = {
    primary: 'bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800',
    secondary: 'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800',
    success: 'bg-green-600 text-white hover:bg-green-700 active:bg-green-800',
    danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
    outline: 'border-2 border-slate-200 text-slate-700 hover:bg-slate-100'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-3 text-base font-semibold',
    lg: 'px-6 py-4 text-lg font-bold',
    xl: 'px-8 py-5 text-xl font-bold uppercase tracking-wide'
  };

  return (
    <button 
      className={`
        ${variants[variant]} 
        ${sizes[size]} 
        ${fullWidth ? 'w-full' : ''} 
        rounded-2xl transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden ${className}`}>
    {children}
  </div>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string }> = ({ label, className = '', ...props }) => (
  <div className="flex flex-col gap-2 w-full">
    {label && <label className="text-sm font-bold text-slate-600 px-1">{label}</label>}
    <input 
      className={`
        w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl
        focus:outline-none focus:border-emerald-500 transition-colors
        text-lg font-medium
        ${className}
      `}
      {...props}
    />
  </div>
);

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string }> = ({ label, children, className = '', ...props }) => (
  <div className="flex flex-col gap-2 w-full">
    {label && <label className="text-sm font-bold text-slate-600 px-1">{label}</label>}
    <select 
      className={`
        w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl
        focus:outline-none focus:border-emerald-500 transition-colors
        text-lg font-medium appearance-none
        ${className}
      `}
      {...props}
    >
      {children}
    </select>
  </div>
);
