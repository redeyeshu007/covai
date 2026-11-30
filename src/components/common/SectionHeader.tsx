import React from 'react';
import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'left',
  className,
}) => {
  return (
    <div
      className={cn(
        'max-w-3xl mb-10',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {badge && (
        <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-industrial-red-light text-industrial-red border border-industrial-red/20">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary-text">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-steel-grey leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
};
