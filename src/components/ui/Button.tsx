'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
      primary: 'bg-[#F8C8DC] text-[#333] hover:bg-[#E8A8C0] hover:scale-[1.02] shadow-md hover:shadow-lg',
      secondary: 'bg-white border-2 border-[#F8C8DC] text-[#333] hover:bg-[#F8C8DC]/20',
      accent: 'bg-[#B8EAD9] text-[#333] hover:bg-[#9ED9C8] hover:scale-[1.02] shadow-md',
      outline: 'border-2 border-[#F8C8DC] text-[#F8C8DC] bg-transparent hover:bg-[#F8C8DC]/10',
      ghost: 'text-[#666] hover:text-[#333] hover:bg-gray-100',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-base',
      lg: 'px-8 py-3.5 text-lg',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
