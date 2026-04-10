"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { formatNumber, parseLocaleNumber } from '@/lib/i18n/currency';
import { Locale } from '@/lib/i18n/I18nContext';
import { AlertTriangle } from 'lucide-react';

interface NumericalInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: number;
  locale: Locale;
  onChange: (value: number) => void;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  icon?: React.ReactNode;
  min?: number;
  max?: number;
  isInteger?: boolean;
  warningThreshold?: number;
  warningMessage?: string;
  minMessage?: string;
  maxMessage?: string;
}

/**
 * A premium numerical input component that handles real-time comma formatting
 * based on the user's locale. It now supports strict validation for financial integrity.
 */
export default function NumericalInput({
  value,
  locale,
  onChange,
  decimals = 0,
  prefix,
  suffix,
  icon,
  min,
  max,
  isInteger = false,
  warningThreshold,
  warningMessage,
  minMessage,
  maxMessage,
  className = "",
  ...props
}: NumericalInputProps) {
  const [displayValue, setDisplayValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync display value when external value changes (unless focused)
  useEffect(() => {
    if (!isFocused) {
      setDisplayValue(formatNumber(value, locale, isInteger ? 0 : decimals));
      setError(null); // Clear error on external sync
    }
  }, [value, locale, decimals, isFocused, isInteger]);

  const validate = useCallback((num: number): string | null => {
    if (displayValue.endsWith('.') || displayValue.endsWith(',')) return null; 
    if (isNaN(num)) return "Invalid number";
    if (isInteger && !Number.isInteger(num)) return "Must be a whole number";
    if (min !== undefined && num < min) return minMessage || `Minimum value: ${formatNumber(min, locale, isInteger ? 0 : decimals)}`;
    if (max !== undefined && num > max) return maxMessage || `Maximum value: ${formatNumber(max, locale, isInteger ? 0 : decimals)}`;
    return null;
  }, [min, max, isInteger, locale, decimals, minMessage, maxMessage, displayValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    
    // Allow digits, decimal separators for locale, minus sign
    if (/[^0-9,.\-]/.test(raw) && raw !== "") return;

    setDisplayValue(raw);

    const parsed = parseLocaleNumber(raw, locale);
    const validationError = validate(parsed);
    setError(validationError);

    // Only notify parent if value is valid
    if (!validationError) {
      onChange(parsed);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    // On blur, force formatting to match the valid internal value
    setDisplayValue(formatNumber(value, locale, isInteger ? 0 : decimals));
    setError(null);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    e.target.select();
  };

  const hasWarning = warningThreshold !== undefined && value > warningThreshold;
  const hasError = !!error;

  return (
    <div className={`relative flex flex-col w-full group ${className}`}>
      <div className="relative flex items-center w-full">
        {icon && (
          <div className={`absolute left-4 transition-colors ${hasError ? 'text-red-500' : 'text-gray-500 group-focus-within:text-blue-500'}`}>
            {icon}
          </div>
        )}
        {prefix && !icon && (
          <div className={`absolute left-4 text-[10px] font-black uppercase tracking-widest pointer-events-none transition-colors ${hasError ? 'text-red-500/50' : 'text-gray-600 group-focus-within:text-blue-500/50'}`}>
            {prefix}
          </div>
        )}
        <input
          {...props}
          type="text"
          inputMode={isInteger ? "numeric" : "decimal"}
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={`
            w-full bg-white/5 border rounded-2xl py-3 px-4
            text-white text-mono-val text-sm tracking-tight
            focus:outline-none transition-all duration-300
            ${hasError 
              ? 'border-red-500/50 bg-red-500/5 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.2)]' 
              : 'border-white/10 focus:border-primary/60 focus:bg-primary/5 focus:shadow-[0_0_0_3px_hsla(var(--primary-h),var(--primary-s),var(--primary-l),0.15),0_0_20px_hsla(var(--primary-h),var(--primary-s),var(--primary-l),0.2)]'
            }
            ${icon ? 'pl-11' : prefix ? 'pl-10' : ''}
            ${suffix ? 'pr-12' : ''}
            placeholder:text-white/10
          `}
        />
        {suffix && (
          <span className={`absolute right-4 text-[10px] font-black uppercase tracking-widest pointer-events-none ${hasError ? 'text-red-500/50' : 'text-gray-600'}`}>
            {suffix}
          </span>
        )}
        {(hasWarning || hasError) && (
          <div className="absolute -top-1 -right-1 group cursor-help z-20">
            <AlertTriangle size={14} className={hasError ? "text-red-500" : "text-amber-500 animate-pulse"} />
            <div className={`absolute bottom-full right-0 mb-2 w-56 p-3 border rounded-xl text-[10px] font-black leading-tight hidden group-hover:block transition-all shadow-2xl backdrop-blur-xl ${hasError ? 'bg-red-950/95 border-red-500/40 text-red-100' : 'bg-amber-950/95 border-amber-500/40 text-amber-100'}`}>
              <div className="flex items-center gap-2 mb-1.5 opacity-50">
                <AlertTriangle size={12} />
                <span className="uppercase tracking-widest">{hasError ? 'Validation Error' : 'Intelligence Alert'}</span>
              </div>
              {error || warningMessage || `High value detected: ${formatNumber(value, locale, decimals)}${suffix || ''}`}
            </div>
          </div>
        )}
      </div>
      {hasError && (
        <span className="text-[9px] font-black text-red-500 uppercase tracking-tighter mt-1.5 ml-1 animate-fade-in">
          {error}
        </span>
      )}
    </div>
  );
}
