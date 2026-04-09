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
  warningThreshold?: number;
  warningMessage?: string;
}

/**
 * A premium numerical input component that handles real-time comma formatting
 * based on the user's locale. It uses 'text' type to avoid browser spin buttons
 * and provides a refined financial tool experience.
 */
export default function NumericalInput({
  value,
  locale,
  onChange,
  decimals = 0,
  prefix,
  suffix,
  icon,
  warningThreshold,
  warningMessage,
  className = "",
  ...props
}: NumericalInputProps) {
  const [displayValue, setDisplayValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Sync display value when external value changes (unless focused)
  useEffect(() => {
    if (!isFocused) {
      setDisplayValue(formatNumber(value, locale, decimals));
    }
  }, [value, locale, decimals, isFocused]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    
    // Allow only numbers, commas, periods, and minus sign
    if (/[^0-9,.\-]/.test(raw) && raw !== "") return;

    // Update display immediately for better typing experience
    setDisplayValue(raw);

    // Parse and notify parent
    const parsed = parseLocaleNumber(raw, locale);
    if (!isNaN(parsed)) {
      onChange(parsed);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Format on blur to ensure clean state
    setDisplayValue(formatNumber(value, locale, decimals));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    // Select all text on focus for quick overwrite
    e.target.select();
  };

  return (
    <div className={`relative flex items-center w-full group ${className}`}>
      {icon && (
        <div className="absolute left-4 text-gray-500 group-focus-within:text-blue-500 transition-colors">
          {icon}
        </div>
      )}
      {prefix && !icon && (
        <div className="absolute left-4 text-[10px] font-black text-gray-600 uppercase tracking-widest pointer-events-none group-focus-within:text-blue-500/50 transition-colors">
          {prefix}
        </div>
      )}
      <input
        {...props}
        type="text"
        inputMode="decimal"
        value={displayValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`
          w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4
          text-white text-mono-val text-sm tracking-tight
          focus:outline-none focus:border-primary/60 focus:bg-primary/5
          focus:shadow-[0_0_0_3px_hsla(var(--primary-h),var(--primary-s),var(--primary-l),0.15),0_0_20px_hsla(var(--primary-h),var(--primary-s),var(--primary-l),0.2)]
          transition-all duration-300
          ${icon ? 'pl-11' : prefix ? 'pl-10' : ''}
          ${suffix ? 'pr-12' : ''}
          placeholder:text-white/10
        `}
      />
      {suffix && (
        <span className="absolute right-4 text-[10px] font-black uppercase tracking-widest text-gray-600 pointer-events-none">
          {suffix}
        </span>
      )}
      {warningThreshold !== undefined && value > warningThreshold && (
        <div className="absolute -top-1 -right-1 group cursor-help z-20">
          <AlertTriangle size={14} className="text-amber-500 animate-pulse" />
          <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-amber-900/95 border border-amber-500/30 rounded-lg text-[9px] font-bold text-amber-200 hidden group-hover:block transition-all shadow-2xl backdrop-blur-md">
            {warningMessage || `High value detected: ${value}${suffix || ''}`}
          </div>
        </div>
      )}
    </div>
  );
}
