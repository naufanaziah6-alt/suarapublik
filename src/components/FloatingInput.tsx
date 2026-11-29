import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle, ChevronDown } from 'lucide-react';

interface FloatingInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  icon: React.ReactNode;
  error?: string;
  id: string;
}

export const FloatingInput: React.FC<FloatingInputProps> = ({
  label,
  icon,
  error,
  id,
  type = 'text',
  value,
  className = '',
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const hasValue = value !== undefined && String(value).length > 0;
  const isFloated = focused || hasValue;

  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <div
          className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
            error
              ? 'text-red-500'
              : focused
                ? 'text-[#2563EB]'
                : 'text-slate-400'
          }`}
        >
          {icon}
        </div>

        <input
          id={id}
          type={isPassword && showPassword ? 'text' : type}
          value={value}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          placeholder=" "
          className={`peer w-full rounded-2xl border bg-white/95 pl-12 ${
            isPassword ? 'pr-12' : 'pr-4'
          } pt-6 pb-2.5 text-sm font-medium text-[#1E2A4A] transition-all duration-200 outline-none ${
            error
              ? 'border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-4 focus:ring-red-500/15'
              : 'border-slate-200 hover:border-slate-300 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15'
          }`}
          {...props}
        />

        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-12 transition-all duration-200 select-none ${
            isFloated
              ? 'top-2 text-[11px] font-semibold tracking-wide'
              : 'top-1/2 -translate-y-1/2 text-sm font-normal'
          } ${
            error
              ? 'text-red-500'
              : focused
                ? 'text-[#2563EB]'
                : 'text-slate-500'
          }`}
        >
          {label}
        </label>

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-[#1E2A4A] transition-colors"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

interface FloatingSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  icon: React.ReactNode;
  error?: string;
  id: string;
  options: string[];
}

export const FloatingSelect: React.FC<FloatingSelectProps> = ({
  label,
  icon,
  error,
  id,
  options,
  value,
  className = '',
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const hasValue = value !== undefined && String(value).length > 0;
  const isFloated = focused || hasValue;

  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <div
          className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
            error
              ? 'text-red-500'
              : focused
                ? 'text-[#2563EB]'
                : 'text-slate-400'
          }`}
        >
          {icon}
        </div>

        <select
          id={id}
          value={value}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          className={`w-full appearance-none rounded-2xl border bg-white/95 pl-12 pr-11 pt-6 pb-2.5 text-sm font-medium transition-all duration-200 outline-none ${
            hasValue ? 'text-[#1E2A4A]' : 'text-transparent'
          } ${
            error
              ? 'border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-4 focus:ring-red-500/15'
              : 'border-slate-200 hover:border-slate-300 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15'
          }`}
          {...props}
        >
          <option value="" disabled className="text-slate-400">
            Pilih {label}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="text-[#1E2A4A]">
              {opt}
            </option>
          ))}
        </select>

        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-12 transition-all duration-200 select-none ${
            isFloated
              ? 'top-2 text-[11px] font-semibold tracking-wide'
              : 'top-1/2 -translate-y-1/2 text-sm font-normal'
          } ${
            error
              ? 'text-red-500'
              : focused
                ? 'text-[#2563EB]'
                : 'text-slate-500'
          }`}
        >
          {label}
        </label>

        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>

      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

interface FloatingTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  icon: React.ReactNode;
  error?: string;
  id: string;
}

export const FloatingTextarea: React.FC<FloatingTextareaProps> = ({
  label,
  icon,
  error,
  id,
  value,
  className = '',
  rows = 4,
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const hasValue = value !== undefined && String(value).length > 0;
  const isFloated = focused || hasValue;

  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <div
          className={`pointer-events-none absolute left-4 top-5 transition-colors duration-200 ${
            error
              ? 'text-red-500'
              : focused
                ? 'text-[#2563EB]'
                : 'text-slate-400'
          }`}
        >
          {icon}
        </div>

        <textarea
          id={id}
          rows={rows}
          value={value}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          placeholder=" "
          className={`w-full resize-y rounded-2xl border bg-white/95 pl-12 pr-4 pt-7 pb-3 text-sm font-medium text-[#1E2A4A] transition-all duration-200 outline-none ${
            error
              ? 'border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-4 focus:ring-red-500/15'
              : 'border-slate-200 hover:border-slate-300 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15'
          }`}
          {...props}
        />

        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-12 transition-all duration-200 select-none ${
            isFloated
              ? 'top-2.5 text-[11px] font-semibold tracking-wide'
              : 'top-5 text-sm font-normal'
          } ${
            error
              ? 'text-red-500'
              : focused
                ? 'text-[#2563EB]'
                : 'text-slate-500'
          }`}
        >
          {label}
        </label>
      </div>

      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
