'use client';

import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-xl border-2 border-gray-200
            bg-white text-gray-900 placeholder-gray-400
            focus:outline-none focus:border-[#F8C8DC] focus:ring-2 focus:ring-[#F8C8DC]/20
            transition-all duration-200
            ${error ? 'border-[#F5A3A3] focus:border-[#F5A3A3] focus:ring-[#F5A3A3]/20' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-[#F5A3A3]">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
