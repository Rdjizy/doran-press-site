import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const AnnouncementRibbon: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-[#09261C] via-[#0F3D2E] to-[#09261C] text-[#FAF8F3]">
      <div className="editorial-container flex min-h-[38px] items-center justify-center gap-x-3 gap-y-1 py-1.5 text-center text-[12.5px] sm:text-[13px]">
        <span className="shrink-0 rounded-full bg-[#E0641A] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white shadow-xs">
          Launch Edition
        </span>
        <span className="truncate font-medium text-[#ECF3F0]">
          <span className="hidden sm:inline">The Quiet Advantage &mdash; Save $30 on the complete 2026 Operator Kit</span>
          <span className="sm:hidden">Save $30 Today</span>
        </span>
        <Link
          to="/books/the-quiet-advantage"
          className="group inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFAD70] transition-colors hover:text-white whitespace-nowrap"
        >
          <span>Explore</span>
          <ArrowRight
            className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
};
