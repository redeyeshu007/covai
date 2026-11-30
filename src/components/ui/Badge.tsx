import React from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'red' | 'grey' | 'yellow' | 'neutral';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'red', children, className, ...props }) => {
  const variants = {
    red: 'bg-industrial-red-light text-industrial-red border-industrial-red/20',
    grey: 'bg-secondary-bg text-steel-grey-dark border-border-subtle',
    yellow: 'bg-accent-yellow/20 text-yellow-800 border-accent-yellow/40',
    neutral: 'bg-gray-100 text-gray-800 border-gray-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
