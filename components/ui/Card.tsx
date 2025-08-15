import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`bg-brand-secondary rounded-xl shadow-lg p-6 border border-brand-gray animate-fade-in ${className}`}>
      {children}
    </div>
  );
};