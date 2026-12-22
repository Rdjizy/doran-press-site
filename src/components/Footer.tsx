import React from 'react';
import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../config/store';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-[#09261C] bg-gradient-to-b from-[#0F3D2E] to-[#09261C] text-[#FAF8F3]">
      <div className="editorial-container py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-serif text-[22px] font-bold tracking-[0.06em] text-[#FAF8F3] uppercase"
            >
              <span>Doran Press</span>
              <span className="mb-2.5 inline-block h-[7px] w-[7px] rounded-full bg-[#E0641A]" aria-hidden="true" />
            </Link>
            <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-[#CFE0D9]">
              {STORE_CONFIG.tagline}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#B7CCC3]">
              Support:{' '}
              <a
                href={`mailto:${STORE_CONFIG.supportEmail}`}
                className="text-[#FFAD70] underline decoration-[#E0641A]/70 underline-offset-4 hover:text-white"
              >
                {STORE_CONFIG.supportEmail}
              </a>
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFAD70]">
              Shelves
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#CFE0D9]">
              <li>
                <Link to="/#catalog" className="transition-colors hover:text-white">
                  All Editions
                </Link>
              </li>
              <li>
                <Link to="/?category=Business+%26+Ops#catalog" className="transition-colors hover:text-white">
                  Business &amp; Ops
                </Link>
              </li>
              <li>
                <Link to="/?category=Study+%26+Focus#catalog" className="transition-colors hover:text-white">
                  Study &amp; Focus
                </Link>
              </li>
              <li>
                <Link to="/free-guides" className="transition-colors hover:text-white">
                  Free Guides
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFAD70]">
              Press
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#CFE0D9]">
              <li>
                <Link to="/books/the-quiet-advantage" className="transition-colors hover:text-white">
                  The Quiet Advantage
                </Link>
              </li>
              <li>
                <Link to="/books/course-catch-up-sprint-planner" className="transition-colors hover:text-white">
                  Catch-Up Sprint Planner
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About &amp; Standards
                </Link>
              </li>
              <li>
                <Link to="/about#licensing" className="transition-colors hover:text-white">
                  Licensing Terms
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFAD70]">
              Plain-English Scope Note
            </h3>
            <p className="mt-4 text-[13px] leading-relaxed text-[#C2D6CD]">
              Doran Press publishes independent operational playbooks and study tools—not legal, tax, accounting, compliance, medical, or financial advice. Always verify local messaging and privacy rules (such as TCPA, CAN-SPAM, or GDPR) before enabling automated outreach.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#FAF8F3]/14 pt-6 text-[13px] text-[#B7CCC3] sm:flex-row sm:items-center">
          <p>&copy; {STORE_CONFIG.publisherYear} {STORE_CONFIG.brandName}. All rights reserved.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B7CCC3]">
            Instant Digital Delivery &middot; Single-Business &amp; Personal Licenses
          </p>
        </div>
      </div>
    </footer>
  );
};
