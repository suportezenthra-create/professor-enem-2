import React, { ButtonHTMLAttributes } from 'react';
import { Spinner } from './Spinner';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  isLoading?: boolean;
}

export const Button = ({
  children,
  className = '',
  variant = 'primary',
  isLoading = false,
  ...props
}: ButtonProps) => {
  const baseClasses = 'px-6 py-3 font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-primary transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100';
  
  const variantClasses = {
    primary: 'bg-brand-accent text-white hover:bg-pink-600 focus:ring-brand-accent hover:shadow-[0_0_15px_var(--tw-shadow-color)] hover:shadow-brand-accent/50',
    secondary: 'bg-brand-gray text-brand-light hover:bg-brand-gray/70 focus:ring-brand-light',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? <Spinner size="sm" /> : children}
    </button>
  );
};