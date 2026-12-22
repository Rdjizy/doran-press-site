import React from 'react';
import type { Product } from '../data/catalog';

interface EditorialBookCoverProps {
  variant: Product['coverVariant'];
  seriesCode: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
  className?: string;
}

const VARIANT_STYLES: Record<
  Product['coverVariant'],
  {
    bg: string;
    border: string;
    accent: string;
    kicker: string;
    title: string;
    sub: string;
    footer: string;
  }
> = {
  'forest-field-guide': {
    bg: 'bg-gradient-to-br from-[#175440] via-[#0F3D2E] to-[#09261C]',
    border: 'border-[#E0641A]/55',
    accent: 'bg-[#E0641A]',
    kicker: 'text-[#FFB37A]',
    title: 'text-[#FAF8F3]',
    sub: 'text-[#D4E4DD]',
    footer: 'text-[#B2C9BF]',
  },
  'amber-script-pack': {
    bg: 'bg-[#FFFDF9]',
    border: 'border-[#F4B88A]',
    accent: 'bg-[#E0641A]',
    kicker: 'text-[#B54708]',
    title: 'text-[#0F3D2E]',
    sub: 'text-[#4F5955]',
    footer: 'text-[#4F5955]',
  },
  'study-planner': {
    bg: 'bg-[#F4F8F6]',
    border: 'border-[#0F3D2E]/22',
    accent: 'bg-[#E0641A]',
    kicker: 'text-[#0F3D2E]',
    title: 'text-[#0F3D2E]',
    sub: 'text-[#4F5955]',
    footer: 'text-[#4F5955]',
  },
  'study-starter': {
    bg: 'bg-[#FFFFFF]',
    border: 'border-[#0F3D2E]/20',
    accent: 'bg-[#E0641A]',
    kicker: 'text-[#B54708]',
    title: 'text-[#0F3D2E]',
    sub: 'text-[#4F5955]',
    footer: 'text-[#4F5955]',
  },
  'coming-soon-guide': {
    bg: 'bg-gradient-to-br from-[#175440] via-[#0F3D2E] to-[#09261C]',
    border: 'border-[#FAF8F3]/22',
    accent: 'bg-[#E0641A]',
    kicker: 'text-[#FFB37A]',
    title: 'text-[#FAF8F3]',
    sub: 'text-[#CFE0D9]',
    footer: 'text-[#A2BEB3]',
  },
};

export const EditorialBookCover: React.FC<EditorialBookCoverProps> = ({
  variant,
  seriesCode,
  title,
  subtitle,
  compact = false,
  className = '',
}) => {
  const styles = VARIANT_STYLES[variant];

  return (
    <div
      className={`book-spine-crease book-3d-shadow relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[3px] ${styles.bg} ${compact ? 'p-3' : 'p-5 sm:p-6'} ${className}`}
      role="img"
      aria-label={`${title} — ${seriesCode}`}
    >
      <div
        className={`pointer-events-none absolute inset-2.5 border ${styles.border} ${compact ? 'inset-1.5' : ''}`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`font-mono uppercase tracking-[0.14em] ${compact ? 'text-[8px]' : 'text-[10px]'} ${styles.kicker}`}
        >
          {seriesCode}
        </span>
        <span className={`h-1.5 w-1.5 rounded-full ${styles.accent}`} aria-hidden="true" />
      </div>

      <div className="relative z-10 my-auto py-3">
        <div
          className={`mb-2.5 h-[2px] ${compact ? 'w-5' : 'w-8'} ${styles.accent}`}
          aria-hidden="true"
        />
        <div
          className={`font-serif font-bold leading-[1.12] tracking-tight ${compact ? 'text-[13px]' : 'text-[22px] sm:text-[26px]'} ${styles.title}`}
        >
          {title}
        </div>
        {subtitle && !compact && (
          <p className={`mt-2.5 line-clamp-3 font-sans text-xs leading-relaxed ${styles.sub}`}>
            {subtitle}
          </p>
        )}
      </div>

      <div
        className={`relative z-10 flex items-center justify-between border-t pt-2 font-mono uppercase tracking-[0.14em] ${variant === 'forest-field-guide' || variant === 'coming-soon-guide' ? 'border-[#FAF8F3]/18' : 'border-[#0F3D2E]/13'} ${compact ? 'text-[7px]' : 'text-[9.5px]'} ${styles.footer}`}
      >
        <span>Doran Press</span>
        {variant === 'coming-soon-guide' && <span>Q2 2026</span>}
      </div>
    </div>
  );
};
